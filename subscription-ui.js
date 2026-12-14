const SubscriptionUI = (() => {
  const { element, icon, openDialog, closeDialog, replaceDialog, message } = ShopUI;
  const dateFormat = new Intl.DateTimeFormat("ro-MD", {
    timeZone: "Europe/Chisinau", day: "numeric", month: "long", year: "numeric"
  });
  const timeFormat = new Intl.DateTimeFormat("ro-MD", {
    timeZone: "Europe/Chisinau", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  });

  function dateTime(value) {
    if (!value || !Number.isFinite(Date.parse(value))) return element("span", "", "—");
    const time = element("time");
    time.dateTime = value;
    time.append(
      element("strong", "", dateFormat.format(new Date(value))),
      element("span", "", timeFormat.format(new Date(value)))
    );
    return time;
  }

  function detail(label, value, symbol) {
    const item = element("div", "subscription-detail");
    const term = element("dt", "", label);
    term.prepend(icon(symbol));
    const definition = element("dd");
    definition.append(dateTime(value));
    item.append(term, definition);
    return item;
  }

  function getStatus(list) {
    const now = Date.now();
    const active = list.find(entry => entry.status === "approved" && Date.parse(entry.expires_at) > now);
    if (active) return { state: "active", subscription: active };
    const pending = list.find(entry => entry.status === "pending");
    if (pending) return { state: "pending", subscription: pending };
    const latest = list[0];
    if (!latest) return { state: "none" };
    if (latest.status === "rejected") return { state: "rejected", subscription: latest };
    const expired = latest.status === "expired" ||
      (latest.status === "approved" && Date.parse(latest.expires_at) <= now);
    return { state: expired ? "expired" : "other", subscription: latest };
  }

  function renderStatus(info, { state, subscription }, showLastRequest) {
    const [label, symbol] = {
      active: ["Abonament activ", "success"], expired: ["Expirat", "clock"], pending: ["În așteptare", "clock"],
      rejected: ["Respins", "error"], none: ["Fără abonament", "info"], other: ["Stare indisponibilă", "info"]
    }[state];
    const badge = element("span", "subscription-badge", label);
    badge.prepend(icon(symbol));
    badge.dataset.state = state;
    const header = element("div", "subscription-status-heading");
    if (state !== "active") header.append(element("h3", "", "Starea abonamentului"));
    header.append(badge);

    const amount = element("div", "subscription-amount");
    amount.append(element("span", "", "Valoare"), element("strong", "",
      subscription?.amount != null ? `${subscription.amount} MDL` : "—"));
    const dates = element("dl", "subscription-dates");
    dates.append(
      detail("Activare", subscription?.starts_at, "calendar"),
      detail("Expirare", subscription?.expires_at, "clock")
    );
    const content = [header, amount, dates];
    if (state === "pending") {
      const request = element("dl", "subscription-dates");
      request.append(detail("Cerere trimisă", subscription.requested_at, "send"));
      content.push(element("p", "subscription-note", "Directorul verifică plata."), request);
    }
    if (state === "rejected") {
      content.push(element("p", "subscription-note", "Poți solicita un abonament nou, dacă este permis."));
    }
    if (state !== "active" && subscription?.flex_dates?.length) {
      const days = subscription.flex_dates.map(day => day.split("-").reverse().join("."));
      content.push(element("p", "subscription-note", "Zile Flex · " + days.join(", ")));
    }
    if (showLastRequest && (state === "expired" || state === "rejected")) {
      const latest = subscription;
      const review = { approved: "aprobată", rejected: "respinsă", expired: "expirată" }[latest.status] || "în așteptare";
      const last = element("p", "subscription-note",
        `Ultima cerere · ${latest.amount} MDL · ${review}${Number.isFinite(Date.parse(latest.requested_at)) ? " · " + dateFormat.format(new Date(latest.requested_at)) : ""}`);
      content.push(last);
    }
    info.removeAttribute("aria-busy");
    info.replaceChildren(...content);
    ShopUI.feedback(info);
  }

  async function copyNumber(button, number, output) {
    let copied = false;
    try {
      await navigator.clipboard.writeText(button.dataset.phone);
      copied = true;
    } catch {
      const input = element("textarea", "shop-copy-fallback");
      input.value = button.dataset.phone;
      input.readOnly = true;
      button.after(input);
      input.select();
      try { copied = document.execCommand("copy"); } catch { /* The number can still be selected manually. */ }
      input.remove();
      button.focus({ preventScroll: true });
    }
    if (!copied) window.getSelection()?.selectAllChildren(number);
    message(output, copied ? "Număr copiat." : "Numărul este selectat. Îl poți copia manual.", copied ? "success" : "info");
  }

  function payment({ menu = false, clipboardPhone = "060965556" } = {}) {
    const mia = element("section", "subscription-card");
    const heading = element("h3", "subscription-card-heading", "Transfer MIA");
    heading.prepend(icon("bank"));
    const contact = element("div", "subscription-contact");
    const number = element("strong", "subscription-phone", "060 965 556");
    const copy = element("button", "shop-secondary", "Copiază");
    copy.prepend(icon("copy"));
    copy.dataset.phone = clipboardPhone;
    const steps = element("ol", "subscription-steps");
    for (const [symbol, title, description] of [
      ["copy", "Copiază numărul de telefon."],
      ["bank", "Deschide aplicația băncii.", "Accesează MIA și transferă suma abonamentului."],
      ["send", "Revino și trimite cererea.", "Alege abonamentul dorit și trimite cererea."]
    ]) {
      const li = element("li");
      const text = element("div");
      text.append(element("strong", "", title));
      if (description) text.append(element("p", "", description));
      li.append(icon(symbol), text);
      steps.append(li);
    }
    const feedback = element("p", "shop-message subscription-copy-status");
    feedback.setAttribute("role", "status");
    copy.onclick = () => copyNumber(copy, number, feedback);
    contact.append(number, copy);
    mia.append(heading, contact, feedback, steps,
      element("p", "subscription-note", menu
        ? "Directorul verifică încasarea în maibank. Produsele se achită separat."
        : "Directorul verifică plata. Cererile pentru 1 și 7 zile se primesc până la 20:40, ora Moldovei."));
    const cash = element("section", "subscription-card");
    const cashHeading = element("h3", "subscription-card-heading", "Plată în numerar");
    cashHeading.prepend(icon("cash"));
    const actions = element("div", "subscription-cash-actions");
    const call = element("a", "shop-action shop-primary", "Sună");
    call.prepend(icon("phone"));
    call.href = "tel:+37360965556";
    const write = element("a", "shop-action shop-secondary", "Scrie");
    write.prepend(icon("message"));
    write.href = "https://wa.me/37360965556";
    write.target = "_blank";
    write.rel = "noopener noreferrer";
    actions.append(call, write);
    cash.append(cashHeading, element("p", "", "Contactează directorul pentru a stabili plata."), actions);
    return [mia, cash];
  }

  function open({ userId, limit, renderPlans, renderHistory }) {
    replaceDialog("subscriptionQuickInfo");
    const dialog = element("dialog", "subscription-window");
    dialog.id = "subscriptionQuickInfo";
    const panel = element("section", "subscription-panel");
    const header = element("div", "subscription-header");
    const title = element("h2", "", "Abonamentul meu");
    const close = element("button", "shop-icon-button");
    close.append(icon("close"));
    close.setAttribute("aria-label", "Închide");
    close.autofocus = true;
    close.onclick = () => closeDialog(dialog);
    header.append(title, close);

    const information = element("section", "subscription-card subscription-status");
    information.setAttribute("aria-live", "polite");
    const purchase = element("div", "subscription-plans subscription-purchase");
    const history = element("div", "subscription-plans");
    const menu = !!renderHistory;
    panel.append(header, information, purchase, history);

    let request = 0;
    let checking = false;
    let expiryTimer;
    let expiresAt;
    let renderedStatus;
    let renderedHistory;

    function showMessage(text, style) {
      if (purchase.contains(document.activeElement)) close.focus({ preventScroll: true });
      purchase.replaceChildren();
      history.replaceChildren();
      renderedStatus = undefined;
      renderedHistory = undefined;
      information.setAttribute("aria-busy", String(style === "loading"));
      const notice = element("p", style === "loading" ? "shop-loading" : "shop-message", text);
      if (style === "error") notice.dataset.tone = "error";
      information.replaceChildren(notice);
    }

    function updateContents(list) {
      const status = getStatus(list);
      const statusKey = JSON.stringify(status);
      if (statusKey !== renderedStatus) {
        renderedStatus = statusKey;
        renderStatus(information, status, !menu);
      }

      const canPurchase = ["none", "expired", "rejected"].includes(status.state);
      if (canPurchase && !purchase.childElementCount) {
        const plans = element("div", "subscription-plans");
        purchase.append(...payment({ menu, clipboardPhone: menu ? "+37360965556" : "060965556" }), plans);
        renderPlans(plans, () => readStatus(true));
      } else if (!canPurchase && purchase.childElementCount) {
        if (purchase.contains(document.activeElement)) close.focus({ preventScroll: true });
        purchase.replaceChildren();
      }

      if (renderHistory) {
        const entries = status.state === "active" ? [] : list;
        const historyKey = JSON.stringify(entries);
        if (historyKey !== renderedHistory) {
          renderedHistory = historyKey;
          history.replaceChildren();
          renderHistory(history, entries);
        }
      }

      clearTimeout(expiryTimer);
      expiresAt = status.state === "active" ? Date.parse(status.subscription.expires_at) : undefined;
      if (expiresAt) {
        const remaining = Math.max(0, expiresAt - Date.now());
        expiryTimer = setTimeout(refreshVisible, Math.min(remaining, 2_147_483_647));
      }
    }

    async function readStatus(showLoading = false) {
      if (!dialog.open || (checking && !showLoading)) return;
      const currentRequest = ++request;
      checking = true;
      if (showLoading) {
        clearTimeout(expiryTimer);
        expiresAt = undefined;
        showMessage("Se verifică abonamentul...", "loading");
      }
      try {
        const id = await userId;
        if (!dialog.open || currentRequest !== request) return;
        if (!id) {
          showMessage("Conectează-te pentru a vedea abonamentul.", "info");
          return;
        }
        const { data, error } = await supabaseClient.from("shop_subscriptions")
          .select("id,status,amount,requested_at,starts_at,expires_at,flex_dates")
          .eq("user_id", id).order("requested_at", { ascending: false }).limit(limit);
        if (error) throw error;
        if (dialog.open && currentRequest === request) updateContents(data || []);
      } catch (error) {
        if (!dialog.open || currentRequest !== request) return;
        clearTimeout(expiryTimer);
        expiresAt = undefined;
        showMessage(menu ? error.message : "Nu am putut încărca abonamentul: " + error.message, "error");
      } finally {
        if (currentRequest === request) checking = false;
      }
    }

    function refreshVisible() {
      if (document.visibilityState === "visible") readStatus(expiresAt !== undefined && Date.now() >= expiresAt);
    }

    openDialog(dialog, panel, { backdrop: true });
    readStatus(true);
    const poll = setInterval(refreshVisible, 15000);
    document.addEventListener("visibilitychange", refreshVisible);
    window.addEventListener("focus", refreshVisible);
    dialog.addEventListener("close", () => {
      clearInterval(poll);
      clearTimeout(expiryTimer);
      document.removeEventListener("visibilitychange", refreshVisible);
      window.removeEventListener("focus", refreshVisible);
    }, { once: true });
  }

  function plan(container, name, price, detailText, badge, featured = false) {
    const card = element("section", "subscription-card subscription-plan");
    if (featured) card.classList.add("subscription-featured");
    const header = element("div", "subscription-status-heading");
    header.append(element("h3", "", name));
    if (badge) header.append(element("span", "subscription-badge", badge));
    card.append(header, element("strong", "subscription-plan-price", price),
      element("p", "subscription-note", detailText));
    container.append(card);
    return card;
  }

  return { open, plan };
})();
