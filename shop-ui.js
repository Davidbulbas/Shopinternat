const ShopUI = (() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pulses = new WeakMap();
  const paths = {
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    bank: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20m-15 5h4"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    send: '<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
    phone: '<path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2c-3-1-6-4-7-7l2-2-2-5Z"/>',
    message: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H3l2-4a8.5 8.5 0 1 1 16-4.5Z"/><path d="M9 12h6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    success: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    error: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/>',
    warning: '<path d="m12 3 10 18H2L12 3Zm0 6v4m0 4h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    bag: '<rect x="4" y="7" width="16" height="14" rx="2"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>'
  };

  function icon(name) {
    const template = document.createElement("template");
    template.innerHTML = `<svg class="shop-icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;
    return template.content.firstElementChild;
  }

  function element(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    if (tag === "button") el.type = "button";
    return el;
  }

  function animate(target, keyframes, duration = "--motion-feedback") {
    if (reduced.matches || !target?.animate) return;
    pulses.get(target)?.cancel();
    const style = getComputedStyle(document.documentElement);
    const animation = target.animate(keyframes, {
      duration: parseFloat(style.getPropertyValue(duration)),
      easing: style.getPropertyValue("--motion-ease").trim()
    });
    pulses.set(target, animation);
  }

  function feedback(target) {
    animate(target, [{ opacity: .64, transform: "translateY(2px)" }, { opacity: 1, transform: "none" }]);
  }

  function afterExit(dialog, done) {
    const transitions = dialog.getAnimations().filter(animation => animation.transitionProperty);
    if (!transitions.length || reduced.matches) {
      done();
      return;
    }
    Promise.allSettled(transitions.map(animation => animation.finished)).then(done);
  }

  function closeDialog(dialog) {
    if (!dialog?.open) return;
    dialog.close();
    afterExit(dialog, () => { if (!dialog.open) dialog.remove(); });
  }

  function replaceDialog(id) {
    const existing = document.getElementById(id);
    if (!existing) return;
    existing.removeAttribute("id");
    closeDialog(existing);
  }

  function openDialog(dialog, panel, options = {}) {
    dialog.classList.add("shop-dialog");
    panel.classList.add("shop-dialog-panel");
    if (options.label) dialog.setAttribute("aria-label", options.label);
    const heading = panel.querySelector("h2,h3");
    if (heading && !options.label) {
      heading.id ||= `shop-dialog-title-${++dialogCount}`;
      dialog.setAttribute("aria-labelledby", heading.id);
    }
    dialog.append(panel);
    dialog.addEventListener("cancel", event => {
      event.preventDefault();
      if (options.dismissible !== false) (options.dismiss || (() => closeDialog(dialog)))();
    });
    if (options.backdrop) {
      dialog.addEventListener("click", event => {
        if (event.target === dialog) (options.dismiss || (() => closeDialog(dialog)))();
      });
    }
    document.body.append(dialog);
    dialog.showModal();
  }
  let dialogCount = 0;

  function tone(text) {
    if (/^(✅|✓)|a fost trimis|a fost salvat|a fost actualizat|a fost înregistrat|\bcopiat/i.test(text) &&
        !/^(nu|❌)|nu a fost/i.test(text)) return "success";
    if (/^(❌|nu |eroare)|invalid|greșit|eșuat|nu a putut/i.test(text)) return "error";
    if (/^⚠|până la|indisponibil|necesar/i.test(text)) return "warning";
    return "info";
  }

  function notice(text, kind, value = "") {
    return new Promise(resolve => {
      const dialog = element("dialog", "shop-notice-dialog");
      const panel = element("section");
      const message = element("p", "shop-notice-text", text);
      const type = kind === "alert" ? tone(text) : "info";
      message.id = `shop-notice-${++dialogCount}`;
      dialog.setAttribute("aria-describedby", message.id);
      if (kind !== "prompt") dialog.setAttribute("role", "alertdialog");
      panel.dataset.tone = type;
      panel.append(icon(type), message);
      const actions = element("div", "shop-dialog-actions");
      const form = element("form");
      const input = kind === "prompt" ? element("input", "field") : null;
      if (input) {
        input.value = value;
        input.setAttribute("aria-labelledby", message.id);
        input.autofocus = true;
        form.append(input);
      }
      function finish(result) {
        closeDialog(dialog);
        resolve(result);
      }
      const dismiss = () => finish(kind === "prompt" ? null : false);
      if (kind !== "alert") {
        const cancel = element("button", "shop-secondary", "Anulează");
        cancel.autofocus = !input;
        cancel.onclick = dismiss;
        actions.append(cancel);
      }
      const ok = element("button", "shop-primary", kind === "alert" ? "Am înțeles" : "Confirmă");
      ok.autofocus = kind === "alert";
      ok.type = "submit";
      form.onsubmit = event => {
        event.preventDefault();
        finish(input ? input.value : true);
      };
      actions.append(ok);
      form.append(actions);
      panel.append(form);
      openDialog(dialog, panel, { label: { alert: "Mesaj ShopInternat", confirm: "Confirmare", prompt: "ShopInternat" }[kind], dismiss });
    });
  }

  function message(target, text, type = tone(text)) {
    target.textContent = text;
    if (!text) {
      delete target.dataset.tone;
      return;
    }
    target.dataset.tone = type;
    feedback(target);
  }

  function scrollTo(target) {
    target?.scrollIntoView({ behavior: reduced.matches ? "instant" : "smooth", block: "center" });
  }

  async function busy(button, operation) {
    const disabled = button.disabled;
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    try {
      return await operation();
    } finally {
      button.removeAttribute("aria-busy");
      button.disabled = disabled;
    }
  }

  return {
    element, icon, animate, feedback, afterExit, openDialog, closeDialog, replaceDialog, message, scrollTo, busy,
    alert: text => notice(text, "alert"),
    confirm: text => notice(text, "confirm"),
    prompt: (text, value) => notice(text, "prompt", value)
  };
})();
