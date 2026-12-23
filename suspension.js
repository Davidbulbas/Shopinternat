const ShopPause = (() => {
  const el = id => document.getElementById(id);
  const dayMs = 86400000;
  const dateOf = iso => new Date(iso + "T00:00:00Z");
  const isoOf = date => date.toISOString().slice(0, 10);
  const shift = (iso, days) => isoOf(new Date(+dateOf(iso) + days * dayMs));
  const weekday = iso => dateOf(iso).getUTCDay() || 7;
  const format = new Intl.DateTimeFormat("ro-RO", {dateStyle:"long", timeZone:"UTC"});
  const pretty = day => format.format(dateOf(day));
  const contains = (ranges, day) => ranges.find(([a,b]) => a <= day && (!b || day <= b));
  const caption = ([a,b]) => !b ? "Din " + pretty(a) + ", pe termen nelimitat"
    : a === b ? pretty(a) : pretty(a) + " – " + pretty(b);

  let status, saved, month, timer, lastSeen, saving = false;
  let ranges = [];
  let requestId = 0;
  let editorRequest = 0;
  const feedback = (text, tone="error") => ShopUI.message(el("pauseFeedback"), text, tone);

  function show(info = status, preview = false) {
    if (!info?.active) return;
    const dialog = ShopUI.element("dialog","pause-dialog");
    if (!preview) {
      ShopUI.replaceDialog("pauseNotice");
      dialog.id = "pauseNotice";
    }
    const panel = ShopUI.element("section","pause-notice");
    const badge = ShopUI.element("div","pause-icon");
    badge.innerHTML = '<svg class="shop-icon" aria-hidden="true" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/></svg>';
    const period = ShopUI.element("div","pause-period");
    const label = ShopUI.element("strong","","Perioada suspendării");
    label.prepend(ShopUI.icon("calendar"));
    period.append(label,ShopUI.element("div","",caption([info.start,info.end])));
    const reopen = info.next ? "Comenzile se redeschid pe " + pretty(info.next) + ", dacă programul obișnuit permite."
      : !info.end ? "Data redeschiderii va fi anunțată." : "Redeschiderea depinde de programul magazinului.";
    const close = ShopUI.element("button","shop-primary","Am înțeles");
    close.onclick = () => ShopUI.closeDialog(dialog);
    if (preview) panel.append(ShopUI.element("small","","Previzualizare"));
    panel.append(badge,ShopUI.element("h2","",info.title),ShopUI.element("p","pause-body",info.message),
      period,ShopUI.element("p","pause-next",reopen),close);
    ShopUI.openDialog(dialog,panel);
  }

  function remember(key) {
    lastSeen = key;
    try { sessionStorage.setItem("shop.pause",key); } catch {}
  }

  function apply(info, force = false) {
    const changed = status?.revision !== info.revision || status?.start !== info.start;
    const nextChanged = status?.next !== info.next;
    status = info;
    const banner = el("pauseBanner");
    banner.hidden = !info.active;
    const control = el("checkoutControl");
    if (info.active) {
      if (changed) banner.replaceChildren(ShopUI.icon("clock"),ShopUI.element("span","",info.title),
        ShopUI.element("strong","","Detalii ›"));
      control.setAttribute("role","button");
      control.tabIndex = 0;
      control.setAttribute("aria-label","Comenzi suspendate. Vezi detaliile");
      const key = info.revision + "/" + info.start;
      if (lastSeen === undefined) {
        try { lastSeen = sessionStorage.getItem("shop.pause"); } catch {}
      }
      if (force || lastSeen !== key) {
        show();
        remember(key);
      } else if (nextChanged && el("pauseNotice")?.open) show();
    } else {
      control.removeAttribute("role");
      control.removeAttribute("aria-label");
      control.removeAttribute("tabindex");
      ShopUI.closeDialog(el("pauseNotice"));
    }
    updateCartCheckout();
    if (saved && !el("pauseView").classList.contains("hidden") && admin && !saving) {
      if (saved.revision !== info.revision) feedback("Configurarea s-a schimbat pe alt dispozitiv. Reîncarcă datele.");
      else if (saved.today !== info.today) {
        saved.today = info.today;
        saved.active = info.active;
        updateEditorState();
        draw();
      }
    }
  }

  async function refresh(force = false) {
    clearTimeout(timer);
    const id = ++requestId;
    let delay = 15000;
    try {
      let request = supabaseClient.rpc("shop_suspension_status",{p_manage:false});
      if (AbortSignal.timeout) request = request.abortSignal(AbortSignal.timeout(10000));
      const {data,error} = await request;
      if (id !== requestId) return;
      if (error) throw error;
      delay = Math.max(250,Math.min(delay,data.midnight_ms + 50));
      apply(data,force);
      if (force && !data.active) ShopUI.message(el("checkoutMessage"),"Comenzi suspendate","error");
    } catch {
      delay = 5000;
      if (force) ShopUI.message(el("checkoutMessage"),"Comenzi suspendate","error");
    } finally {
      if (id === requestId) timer = setTimeout(refresh,delay);
    }
  }

  // Keep inclusive intervals compact, including large or open-ended selections.
  function toggle(day) {
    const hit = contains(ranges,day);
    if (hit) {
      const [a,b] = hit;
      ranges = ranges.filter(range => range !== hit);
      if (a < day) ranges.push([a,shift(day,-1)]);
      if (!b || b > day) ranges.push([shift(day,1),b]);
    } else ranges.push([day,day]);
    ranges.sort(([a],[b]) => a.localeCompare(b));
    const result = [];
    for (const range of ranges) {
      const prior = result.at(-1);
      if (prior && shift(range[0],-1) === prior[1]) prior[1] = range[1];
      else result.push(range);
    }
    select(result,false);
    el("pauseCalendar").querySelector('[data-day="'+day+'"]')?.focus({preventScroll:true});
  }

  function select(next, jump = true) {
    ranges = next;
    const [start,end] = ranges.at(-1) || [];
    el("pauseFrom").setCustomValidity("");
    el("pauseTo").setCustomValidity("");
    el("pauseFrom").value = start || saved.today;
    el("pauseTo").value = end || "";
    el("pauseForever").checked = !!start && !end;
    el("pauseTo").disabled = el("pauseForever").checked;
    if (jump) month = el("pauseFrom").value.slice(0,7);
    feedback("");
    draw();
  }

  function datesChanged() {
    const a = el("pauseFrom").value;
    const forever = el("pauseForever").checked;
    el("pauseTo").disabled = forever;
    const b = forever ? null : el("pauseTo").value || a;
    const invalid = text => {
      el("pauseFrom").setCustomValidity(text);
      feedback(text);
    };
    if (a < saved.today && !saved.periods.some(([start])=>start === a)) {
      return invalid("Data de început trebuie să fie astăzi sau în viitor.");
    }
    if (!a || (b && b < a)) return invalid("Alege un sfârșit după data de început sau în aceeași zi.");
    // The date fields edit the last interval. Earlier individual selections remain.
    const previous = ranges.slice(0,-1);
    if (previous.length && a <= previous.at(-1)[1]) return invalid("Verifică suprapunerea cu zilele deja selectate.");
    select([...previous,[a,b]]);
  }

  function draw() {
    const [year,num] = month.split("-").map(Number);
    el("pauseMonth").value = num;
    el("pauseYear").value = year;
    el("pausePrev").disabled = month <= saved.today.slice(0,7);
    el("pauseNext").disabled = month === "9999-12";
    const count = ranges.reduce((sum,[a,b]) => sum + (b ? 1 + (dateOf(b)-dateOf(a))/dayMs : Infinity),0);
    el("pauseCount").textContent = Number.isFinite(count) ? count + (count===1?" zi selectată":" zile selectate") : "Durată nelimitată";
    el("pauseRanges").replaceChildren(...ranges.map(range => ShopUI.element("span","",caption(range))));
    const grid = el("pauseCalendar");
    grid.replaceChildren();
    const days = new Date(Date.UTC(year,num,0)).getUTCDate();
    for (let i=1;i<=days;i++) {
      const day = month + "-" + String(i).padStart(2,"0");
      const button = ShopUI.element("button","",String(i));
      button.dataset.day = day;
      if (i===1) button.style.gridColumnStart = weekday(day);
      const chosen = !!contains(ranges,day);
      const blocked = saved.enabled && !!contains(saved.periods,day);
      const closed = !saved.weekdays.includes(weekday(day));
      button.disabled = day < saved.today;
      let state = closed ? "off" : "free";
      if (chosen) state = "edit";
      if (blocked) state = "saved";
      if (button.disabled) state = "off";
      button.dataset.state = state;
      button.setAttribute("aria-pressed",chosen);
      button.setAttribute("aria-label",pretty(day) + (blocked?", suspendată":closed?", în afara programului":""));
      if (day === saved.today) button.setAttribute("aria-current","date");
      button.onclick = () => toggle(day);
      grid.append(button);
    }
  }

  function changeMonth(year,num) {
    const next = new Date(Date.UTC(year,num-1,1));
    if (next.getUTCFullYear() > 9999 || next.getUTCFullYear() < 1000) return draw();
    month = isoOf(next).slice(0,7);
    draw();
    ShopUI.animate(el("pauseCalendar"),[{opacity:.35,transform:"translateY(5px)"},{opacity:1,transform:"none"}]);
  }

  function load(data) {
    saved = data;
    el("pauseOn").checked = saved.enabled;
    el("pauseTitle").value = saved.title;
    el("pauseText").value = saved.message;
    updateEditorState();
    const first = saved.periods.find(([,end])=>!end || end >= saved.today);
    month = (first && first[0] > saved.today ? first[0] : saved.today).slice(0,7);
    select(saved.periods.map(pair=>pair.slice()),false);
    el("pauseFields").disabled = false;
  }

  function updateEditorState() {
    el("pauseResume").disabled = !saved.enabled;
    const next = saved.periods.find(([,b])=>!b || b >= saved.today);
    el("pauseState").textContent = !saved.enabled ? "Suspendarea este oprită" : saved.active ?
      "Comenzi suspendate" : next ? "Programată din " + pretty(next[0]) : "Perioada a expirat";
  }

  async function openEditor() {
    if (!admin || saving) return;
    el("pauseFields").disabled = true;
    const id = ++editorRequest;
    const {data,error} = await supabaseClient.rpc("shop_suspension_status",{p_manage:true});
    if (id !== editorRequest) return;
    if (error) {
      el("pauseState").textContent = "Configurarea nu a putut fi încărcată. Reîncearcă.";
      return;
    }
    if (admin) load(data);
  }

  function preview() {
    if (!el("pauseForm").reportValidity()) return;
    const range = ranges.find(([,b])=>!b || b >= saved.today);
    if (!range) return feedback("Selectează cel puțin o zi de azi înainte.");
    const [start,end] = range;
    let next = end && saved.weekdays.length ? shift(end,1) : null;
    while (next) {
      const other = contains(ranges,next);
      if (other) next = other[1] && shift(other[1],1);
      else if (saved.weekdays.includes(weekday(next))) break;
      else next = shift(next,1);
    }
    show({active:true,title:el("pauseTitle").value,message:el("pauseText").value,start,end,next},true);
  }

  async function save(resume) {
    if (!admin || saving) return;
    const payload = {
      p_revision:saved.revision, p_enabled:!resume && el("pauseOn").checked,
      p_periods:resume ? saved.periods : ranges,
      p_title:resume ? saved.title : el("pauseTitle").value.trim(),
      p_message:resume ? saved.message : el("pauseText").value.trim()
    };
    if (!payload.p_title || !payload.p_message) return feedback("Completează titlul și mesajul.");
    if (payload.p_enabled && !ranges.some(([,end])=>!end || end>=saved.today)) return feedback("Selectează cel puțin o zi de azi înainte.");
    saving = true;
    el("pauseFields").disabled = true;
    el("pauseReload").disabled = true;
    try {
      const {data,error} = await supabaseClient.rpc("save_shop_suspension",payload);
      if (error) throw error;
      load(data);
      feedback(resume ? "Suspendarea a fost anulată." : "Modificările au fost salvate.","success");
      if (data.active) remember(data.revision + "/" + data.start);
      apply(data);
      refresh();
    } catch (error) {
      feedback(error.message || "Salvarea a eșuat. Reîncearcă.");
    } finally {
      el("pauseFields").disabled = false;
      el("pauseReload").disabled = false;
      saving = false;
    }
  }

  function start() {
    el("pauseTab").onclick = () => tab("pause");
    el("pauseBanner").onclick = () => show();
    el("checkoutControl").onclick = () => { if (status?.active) show(); };
    el("checkoutControl").onkeydown = event => {
      if (status?.active && ["Enter"," "].includes(event.key)) {
        event.preventDefault();
        show();
      }
    };
    el("pauseReload").onclick = openEditor;
    for (const n of [1,3,7,14,30]) {
      const shortcut = ShopUI.element("button","",n + (n===1?" zi":" zile"));
      shortcut.onclick = () => select([[saved.today,shift(saved.today,n-1)]]);
      el("pausePresets").append(shortcut);
    }
    const names = new Intl.DateTimeFormat("ro-RO",{month:"long",timeZone:"UTC"});
    for (let i=0;i<12;i++) el("pauseMonth").add(new Option(names.format(Date.UTC(2026,i,1)),i+1));
    const move = delta => changeMonth(+el("pauseYear").value,+el("pauseMonth").value+delta);
    el("pausePrev").onclick = () => move(-1);
    el("pauseNext").onclick = () => move(1);
    el("pauseMonth").onchange = el("pauseYear").onchange = () => move(0);
    el("pauseFrom").onchange = () => {
      if (el("pauseTo").value < el("pauseFrom").value) el("pauseTo").value = "";
      datesChanged();
    };
    el("pauseTo").onchange = el("pauseForever").onchange = datesChanged;
    el("pauseClear").onclick = () => select([]);
    el("pausePreview").onclick = preview;
    el("pauseForm").onsubmit = event => {
      event.preventDefault();
      save(false);
    };
    el("pauseResume").onclick = () => save(true);
    document.addEventListener("visibilitychange",()=>{ if (!document.hidden) refresh(); });
    window.addEventListener("pageshow",event=>{ if (event.persisted) refresh(); });
    window.addEventListener("online",()=>refresh());
    refresh();
  }
  return {start,openEditor,show,refresh,get active(){return !!status?.active;}};
})();
