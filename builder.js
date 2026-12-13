/* ==========================================================================
   CAREER DOCS STUDIO — builder.js
   Home gallery · template previews · drag-and-drop resume editor · letter
   designer · offline smart writer · local dashboard · PDF / Word export.
   Everything runs client-side; nothing is uploaded.
   ========================================================================== */
(function () {
  "use strict";
  const D = window.RB_DATA;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uid = p => (p || "id") + "-" + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  const clone = o => JSON.parse(JSON.stringify(o));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ================= storage ================= */
  const DB_KEY = "apb:rbdocs_v1";
  let DB = { accounts: [], active: null, docs: [] };
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) { const p = JSON.parse(raw); if (p && Array.isArray(p.docs)) DB = Object.assign(DB, p); }
  } catch (e) {}
  let saveT = null;
  function saveDB(now) {
    clearTimeout(saveT);
    const write = () => { try { localStorage.setItem(DB_KEY, JSON.stringify(DB)); } catch (e) { toast("Storage full", "Could not save — browser storage is full. Export your document and delete old ones.", "err"); } };
    if (now) write(); else saveT = setTimeout(write, 500);
  }

  /* ================= ui helpers ================= */
  function toast(title, msg, type) {
    const box = $("#rb-toasts"); if (!box) return;
    const el = document.createElement("div");
    el.className = "rb-toast " + (type || "info");
    el.innerHTML = `<div><b>${esc(title)}</b>${msg ? `<span>${esc(msg)}</span>` : ""}</div>`;
    box.appendChild(el);
    setTimeout(() => { el.classList.add("is-out"); setTimeout(() => el.remove(), 400); }, 3600);
  }
  let confirmCb = null;
  function ask(title, msg, yesLabel) {
    return new Promise(res => {
      $("#rb-confirm-title").textContent = title;
      $("#rb-confirm-msg").textContent = msg;
      $("#rb-confirm-yes").textContent = yesLabel || "Yes, continue";
      confirmCb = res;
      openModal("#rb-confirm");
    });
  }
  function openModal(sel) { const m = $(sel); if (!m) return; m.hidden = false; document.body.classList.add("rb-lock"); }
  function closeModal(sel) { const m = $(sel); if (!m) return; m.hidden = true; if (!$("#rb-tpl-modal").hidden || !$("#rb-new-modal").hidden || !$("#rb-sec-modal").hidden || !$("#rb-confirm").hidden) return; document.body.classList.remove("rb-lock"); }
  function anyModalOpen() { return ["#rb-tpl-modal", "#rb-new-modal", "#rb-sec-modal", "#rb-confirm"].some(s => !$(s).hidden); }

  /* ================= view routing ================= */
  let view = "home";
  function setView(v) {
    view = v;
    document.body.dataset.view = v;
    $("#view-home").hidden = v !== "home";
    $("#view-editor").hidden = v !== "editor";
    $("#view-letter").hidden = v !== "letter";
    $("#view-dashboard").hidden = v !== "dashboard";
    $$("#rb-menu a").forEach(a => a.classList.toggle("is-on", a.dataset.nav === v || (v === "home" && a.dataset.nav === "home")));
    $("#rb-menu").classList.remove("is-open");
    $("#rb-burger").setAttribute("aria-expanded", "false");
    if (v === "dashboard") renderDash();
    if (v === "home") { tplCtx = "new"; window.scrollTo({ top: 0, behavior: "smooth" }); }
    else window.scrollTo({ top: 0 });
  }

  /* ================= document factories ================= */
  const MODE = {}; // kind name -> 'resume' | 'letter'
  D.CATEGORIES.forEach(c => c.kinds.forEach(k => {
    MODE[k] = (c.kind === "letter" || c.kind === "application") ? "letter" : "resume";
  }));
  ["Personal Portfolio", "Scholarship CV", "Student Portfolio"].forEach(k => MODE[k] = "resume");
  ["Statement of Purpose (SOP)", "Motivation Letter", "Reference Letter", "Experience Letter", "Resignation Letter",
    "Thank You Letter", "Professional Bio", "LinkedIn Profile Summary", "Student Profile", "Internship Profile",
    "Industrial Training Report Cover Page", "Academic Achievement Profile"].forEach(k => MODE[k] = "letter");

  function tpl(id) { return D.TEMPLATES.find(t => t.id === id) || D.TEMPLATES[0]; }
  function themeFrom(tplId) { return clone(tpl(tplId).theme); }

  function sampleDoc(kind, family, tplId) {
    const s = clone(D.SAMPLE);
    return {
      id: uid("doc"), family, kind, name: kind || "Untitled",
      template: tplId || "modern-edge", theme: themeFrom(tplId || "modern-edge"),
      data: { personal: s.personal, sections: s.sections },
      created: Date.now(), updated: Date.now(), owner: DB.active || "guest", history: []
    };
  }
  function letterDoc(kind, family, designId) {
    const def = D.LETTER_KINDS.find(k => k.name === kind);
    const sample = (def && D.LETTER_SAMPLES[def.id]) || D.LETTER_SAMPLES.general;
    return {
      id: uid("doc"), family: family || "letter", kind: kind || "General Job Application Letter",
      kindId: def ? def.id : "general",
      name: kind || "Cover letter",
      letter: {
        design: designId || "modern-business",
        sender: "", senderContact: "", date: new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }),
        recipient: "", subject: sample.subject, greeting: "Dear Sir/Madam,",
        body: sample.body, close: "Yours sincerely,", sign: "", signTitle: ""
      },
      created: Date.now(), updated: Date.now(), owner: DB.active || "guest", history: []
    };
  }
  function createDoc(family, kind, tplId) {
    let d;
    if (MODE[kind] === "letter") d = letterDoc(kind, family);
    else d = sampleDoc(kind, family, tplId);
    if (family === "cv" && d.data) d.name = kind;
    DB.docs.unshift(d); saveDB(true);
    return d;
  }

  /* ================= path helpers ================= */
  function getP(o, p) { return p.split(".").reduce((a, k) => (a == null ? a : a[k]), o); }
  function setP(o, p, v) {
    const ks = p.split("."); const last = ks.pop();
    let cur = o; for (const k of ks) { if (cur[k] == null) cur[k] = /^\d+$/.test(k) ? [] : {}; cur = cur[k]; }
    cur[last] = v;
  }
  // paths like "personal.*" / "sections.*" live under doc.data; "theme.*" lives on doc itself
  function droot(p) { return /^(personal|sections)\./.test(String(p)) ? doc.data : doc; }
  function dget(p) { return getP(droot(p), p); }
  function dset(p, v) { setP(droot(p), p, v); }

  /* ================================================================
     RESUME RENDERING
     ================================================================ */
  function fontStack(key) { const f = D.FONTS.find(x => x[0] === key) || D.FONTS[0]; return f[2]; }
  function initials(name) {
    return String(name || "").trim().split(/\s+/).slice(0, 2).map(w => w[0] || "").join("").toUpperCase() || "CV";
  }
  const bind = (path, val, inter, ph) => inter
    ? ` data-p="${esc(path)}" contenteditable="true" spellcheck="true"${ph ? ` data-ph="${esc(ph)}"` : ""}`
    : "";
  const empty = (inter, path, txt, ph) => inter
    ? `<span class="rv-empty" data-p="${esc(path)}" contenteditable="true" data-ph="${esc(ph || "click to type")}">${esc(txt || "")}</span>`
    : `<span class="rv-empty">${esc(txt || ph || "")}</span>`;

  function sectionTools(i, sec, inter) {
    if (!inter) return "";
    return `<span class="rv-sec-tools">
      <button type="button" data-sec-up="${i}" title="Move up">▲</button>
      <button type="button" data-sec-down="${i}" title="Move down">▼</button>
      <button type="button" data-sec-hide="${sec.id}" title="Hide section">👁</button>
      <button type="button" data-sec-del="${sec.id}" title="Delete section">✕</button>
    </span>`;
  }
  function hClass(style) { return "rv-h h-" + style; }

  function renderSection(sec, i, style, inter) {
    const p = "sections." + i;
    let body = "";
    if (sec.type === "summary" || sec.type === "objective" || sec.type === "custom" || sec.type === "references") {
      body = sec.text
        ? `<p class="rv-p"${bind(p + ".text", sec.text, inter)}>${esc(sec.text)}</p>`
        : empty(inter, p + ".text", "", "Type here…");
    } else if (sec.type === "experience" || sec.type === "education") {
      body = (sec.items || []).map((it, j) => {
        const ip = `${p}.items.${j}`;
        const sub = [it.org, it.location].filter(Boolean);
        const dash = (it.start || it.end) ? " – " : "";
        return `<div class="rv-item">
          <div class="rv-item-top">
            <b${bind(ip + ".title", it.title, inter, "Job title / degree")}>${esc(it.title || "")}</b>
            <span class="rv-dates"><span${bind(ip + ".start", it.start || "", inter, "Start")}>${esc(it.start || "")}</span>${dash}<span${bind(ip + ".end", it.end || "", inter, "End")}>${esc(it.end || "")}</span></span>
          </div>
          ${sub.length || inter ? `<div class="rv-item-sub">${(sub.length ? sub : ["Organisation"]).map((s, k) => `<i${bind(ip + (k === 0 ? ".org" : ".location"), s, inter, k === 0 ? "Organisation" : "Location")}>${esc(s)}</i>`).join("")}</div>` : ""}
          ${sec.type === "experience"
            ? `<ul class="rv-bullets">${(it.bullets || []).map((b, k) => `<li${bind(`${ip}.bullets.${k}`, b, inter, "Achievement")}>${esc(b)}</li>`).join("")}
                ${inter ? `<li contenteditable="true" data-add-bullet="${ip}" data-ph="+ add a bullet">+</li>` : ""}</ul>`
            : it.detail ? `<p class="rv-detail"${bind(ip + ".detail", it.detail, inter)}>${esc(it.detail)}</p>`
              : (inter ? `<p class="rv-detail"${bind(ip + ".detail", "", inter, "+ detail (grades, courses…)")}></p>` : "")}
        </div>`;
      }).join("") || (inter
        ? `<button type="button" class="rv-addhint" data-empty-add="${i}">＋ Add your first entry</button>`
        : `<p class="rv-empty">No entries yet.</p>`);
    } else if (sec.type === "skills") {
      const groups = sec.groups || [];
      body = groups.map((g, j) => {
        const gp = `${p}.groups.${j}`;
        return `<div class="rv-skillgrp">
          <b${bind(gp + ".label", g.label, inter, "Group")}>${esc(g.label)}</b>
          <span${bind(gp + ".items", String(g.items || ""), inter, "Skill, skill, skill")}>${esc(g.items || "")}</span>
        </div>`;
      }).join("") || (inter
        ? `<button type="button" class="rv-addhint" data-empty-addgroup="${i}">＋ Add a skill group</button>`
        : `<p class="rv-empty">No skills listed.</p>`);
    } else if (sec.type === "languages") {
      body = `<div class="rv-chips">${(sec.items || []).map((l, j) => {
        const ip = `${p}.items.${j}`;
        const lvl = ["Native", "Fluent", "Professional"].indexOf(l.level) > -1 ? 3 : l.level === "Conversational" ? 2 : 1;
        return `<span class="rv-langchip"><span${bind(ip + ".title", l.title, inter, "Language")}>${esc(l.title)}</span><em>${l.level ? "· " + esc(l.level) : ""}</em><i class="rv-lvl">${[1, 2, 3].map(n => `<i class="${n <= lvl ? "on" : ""}"></i>`).join("")}</i></span>`;
      }).join("")}</div>`;
    } else { // certifications / achievements / projects
      body = (sec.items || []).map((it, j) => {
        const ip = `${p}.items.${j}`;
        const right = it.date || it.link || "";
        return `<div class="rv-item">
          <div class="rv-item-top">
            <b${bind(ip + ".title", it.title, inter, "Title")}>${esc(it.title || "")}</b>
            <span class="rv-dates"${bind(ip + (it.link ? ".link" : ".date"), right, inter, "")}>${esc(right)}</span>
          </div>
          ${it.org ? `<div class="rv-item-sub"><i${bind(ip + ".org", it.org, inter)}>${esc(it.org)}</i></div>` : (inter ? `<div class="rv-item-sub"><i${bind(ip + ".org", "", inter, "Issuer / place")}></i></div>` : "")}
          ${it.desc ? `<p class="rv-detail"${bind(ip + ".desc", it.desc, inter)}>${esc(it.desc)}</p>` : (inter ? `<p class="rv-detail"${bind(ip + ".desc", "", inter, "+ description")}></p>` : "")}
        </div>`;
      }).join("") || (inter
        ? `<button type="button" class="rv-addhint" data-empty-add="${i}">＋ Add your first entry</button>`
        : `<p class="rv-empty">No entries yet.</p>`);
    }
    return `<section class="rv-sec" data-secid="${esc(sec.id)}">
      <h2 class="${hClass(style)}"><span class="rv-h-txt"${bind(p + ".title", sec.title, inter, "Section heading")}>${esc(sec.title)}</span>${sectionTools(i, sec, inter)}</h2>
      ${body}
    </section>`;
  }

  function resumeInner(d, inter) {
    const th = d.theme, per = d.data.personal || {};
    const secs = (d.data.sections || []);
    const cols = th.cols === 2 ? 2 : 1;
    const visible = secs.map((s, i) => ({ s, i })).filter(x => x.s.visible !== false);
    const main = cols === 1 ? visible : visible.filter(x => !x.s.side);
    const side = cols === 2 ? visible.filter(x => x.s.side) : [];
    const showPhoto = !!th.photo && !!per.photo;
    const showMono = th.header === "initials" || (!!th.photo && !per.photo);
    const headExtra = showPhoto ? `<img class="rv-photo ${th.photoShape || "circ"}" src="${esc(per.photo)}" alt="">`
      : showMono ? `<div class="rv-mono">${esc(initials(per.name))}</div>` : "";
    const contact = [["email", per.email], ["phone", per.phone], ["location", per.location], ["website", per.website], ["linkedin", per.linkedin]]
      .filter(x => x[1] || inter);
    return `<div class="rv tpl-${esc(d.template)} ${cols === 2 ? "colsx" : ""}">
      <header class="rv-head hd-${esc(th.header)}">
        ${headExtra}
        <div class="rv-id">
          <h1 class="rv-name"${bind("personal.name", per.name, inter, "Your full name")}>${esc(per.name || "")}</h1>
          <p class="rv-role"${bind("personal.role", per.role, inter, "Target job title")}>${esc(per.role || "")}</p>
          <div class="rv-contact">${contact.map(([k, v], n) =>
            `<span${bind("personal." + k, v || "", inter, k === "email" ? "email" : k)}>${esc(v || (inter ? k : ""))}</span>`).join("")}</div>
        </div>
      </header>
      <div class="rv-body cols-${cols}">
        <main class="rv-main">${main.map(x => renderSection(x.s, x.i, th.heading, inter)).join("") || (inter ? `<p class="rv-empty">Add sections from the panel on the left.</p>` : "")}</main>
        ${cols === 2 ? `<aside class="rv-side">${side.map(x => renderSection(x.s, x.i, th.heading, inter)).join("")}</aside>` : ""}
      </div>
    </div>`;
  }
  function pageHTML(d, inter) {
    const th = d.theme;
    return `<div class="rb-page bg-${esc(th.bg)} d-${esc(th.density)}"${inter ? "" : ' aria-hidden="true"'}
      style="--acc:${esc(th.accent)};--rvfont:${fontStack(th.font)};--fs:${th.size || 10.5}pt;--marg:${th.margin || 14}mm;--gap:${th.gap || 8}px">
      ${resumeInner(d, inter)}</div>`;
  }

  /* ================================================================
     LETTER RENDERING
     ================================================================ */
  function letterDesign(id) { return D.LETTER_DESIGNS.find(x => x.id === id) || D.LETTER_DESIGNS[0]; }
  function letterInner(doc, inter) {
    const L = doc.letter, ds = letterDesign(L.design);
    const b = path => inter
      ? ` data-lp="${esc(path)}" contenteditable="true" spellcheck="true"`
      : "";
    const paras = String(L.body || "").split(/\n{2,}/);
    return `<div class="lt lt-${esc(ds.layout)}">
      <header class="lt-head lt-${esc(ds.header)}">
        <h1${b("sender")}>${esc(L.sender || "Your Name")}</h1>
        <p${b("senderContact")}>${esc(L.senderContact || "address · phone · email")}</p>
      </header>
      <div class="lt-body">
        <p class="lt-date"${b("date")}>${esc(L.date || "")}</p>
        <p class="lt-addr lt-recv"${b("recipient")}>${esc(L.recipient || "Recipient name\nOrganisation\nAddress")}</p>
        <p class="lt-subj"${b("subject")}>${esc(L.subject || "")}</p>
        <p class="lt-greet"${b("greeting")}>${esc(L.greeting || "")}</p>
        <div class="lt-text">${paras.map(p => `<p${b("body")}>${esc(p)}</p>`).join("") || `<p${b("body")}></p>`}</div>
        <p class="lt-close"${b("close")}>${esc(L.close || "")}</p>
        <p class="lt-sign"${b("sign")}>${esc(L.sign || "")}</p>
        <p class="lt-sign-title"${b("signTitle")}>${esc(L.signTitle || "")}</p>
      </div>
    </div>`;
  }
  function letterPageHTML(doc, inter) {
    const ds = letterDesign(doc.letter.design);
    return `<div class="rb-page rb-letter-page"${inter === false ? ' aria-hidden="true"' : ""} style="--acc:${esc(ds.accent)};--marg:16mm;--ltfont:${fontStack(ds.font)};font-family:${fontStack(ds.font)}">${letterInner(doc, inter !== false)}</div>`;
  }

  /* ================================================================
     HOME: categories, filters, gallery
     ================================================================ */
  const WHY = [
    ["🧩", "Easy to Use", "Click, type, done — no manuals and no hidden menus."],
    ["🎨", "30+ Professional Templates", D.TEMPLATES.length + " real designs you can see before choosing."],
    ["✨", "AI Writing Assistance", "Smart, offline suggestions that never invent facts."],
    ["✏️", "Fully Editable Designs", "No locked text, no watermarks, no premium tiers."],
    ["👁️", "Live Preview", "The A4 preview updates on every single keystroke."],
    ["⬇️", "PDF and Word Downloads", "Print-ready PDF plus an editable Word file."],
    ["📱", "Mobile Friendly", "Works on phone, tablet and desktop browsers."]
  ];
  function renderHome() {
    // categories
    $("#rb-cats").innerHTML = D.CATEGORIES.map((c, i) => `
      <article class="rb-cat" style="--i:${i}">
        <div class="rb-cat-top"><span class="rb-cat-ic">${c.icon}</span>
          <div><h3>${esc(c.title)}</h3></div></div>
        <p>${esc(c.blurb)}</p>
        <ul class="rb-kinds">${c.kinds.slice(0, 5).map(k => `<li><button data-kind="${esc(k)}" data-fam="${c.kind}">${esc(k)}</button></li>`).join("")}</ul>
        ${c.kinds.length > 5 ? `<button class="rb-cat-more" data-fam-open="${c.id}">View all ${c.kinds.length} types →</button>` : ""}
      </article>`).join("");
    // why
    $("#rb-why-grid").innerHTML = WHY.map((w, i) => `
      <div class="rb-why-i" style="--i:${i}"><span>${w[0]}</span><h4>${esc(w[1])}</h4><p>${esc(w[2])}</p></div>`).join("");
    // filters
    $("#rb-tpl-filters").innerHTML = D.FILTERS.map(([id, label], i) =>
      `<button class="rb-chip${i === 0 ? " is-on" : ""}" data-filter="${id}">${esc(label)}</button>`).join("");
    // hero counters (exact numbers, not guesses)
    const totalKinds = D.CATEGORIES.reduce((a, c) => a + c.kinds.length, 0);
    const facts = [D.TEMPLATES.length, D.CATEGORIES.length, totalKinds, 100];
    $$("[data-rb-count]").forEach((el, i) => { if (facts[i] != null) el.dataset.rbCount = facts[i]; });
    renderTemplates();
  }
  let tplFilter = "all", tplQuery = "";
  function renderTemplates() {
    const grid = $("#rb-tpl-grid");
    const list = D.TEMPLATES.filter(t => {
      const okF = tplFilter === "all" || t.tags.indexOf(tplFilter) > -1;
      const q = tplQuery.trim().toLowerCase();
      const okQ = !q || (t.name + " " + t.style + " " + t.desc + " " + t.tags.join(" ")).toLowerCase().indexOf(q) > -1;
      return okF && okQ;
    });
    $("#rb-tpl-count").textContent = list.length === D.TEMPLATES.length
      ? `Showing all ${list.length} designs`
      : `Showing ${list.length} of ${D.TEMPLATES.length} designs`;
    $("#rb-tpl-empty").hidden = list.length > 0;
    grid.innerHTML = list.map((t, i) => {
      const sample = sampleDoc("Resume", "resume", t.id);
      sample.name = "Aarav Sharma";
      return `<article class="rb-tpl" style="--i:${i}">
        <div class="rb-tpl-prev">
          <span class="rb-tpl-badge">${esc(t.style.replace(/ Resume Design| CV Design| Design/g, ""))}</span>
          ${t.tags.indexOf("popular") > -1 ? `<span class="rb-tpl-pop">★ Popular</span>` : ""}
          ${pageHTML(sample, false)}
          <div class="rb-tpl-veil">
            <button class="rb-btn rb-btn-ghost rb-sm" data-tpl-preview="${t.id}">👁 Preview</button>
            <button class="rb-btn rb-btn-primary rb-sm" data-tpl-use="${t.id}">Use This Template</button>
          </div>
        </div>
        <div class="rb-tpl-info">
          <span class="rb-tpl-style">${esc(t.style)}</span>
          <h4>${esc(t.name)}</h4>
          <p>${esc(t.desc)}</p>
          <div class="rb-tpl-acts">
            <button class="rb-btn rb-btn-ghost rb-sm" data-tpl-preview="${t.id}">Preview</button>
            <button class="rb-btn rb-btn-primary rb-sm" data-tpl-use="${t.id}">Use</button>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  /* ---- template preview modal ---- */
  let tplCtx = "new";
  function openTplModal(id, ctx) {
    const t = tpl(id); tplCtx = ctx || "new"; currentTplId = id;
    $("#rb-tpl-modal-style").textContent = t.style;
    $("#rb-tpl-modal-title").textContent = t.name;
    $("#rb-tpl-modal-desc").textContent = t.desc;
    const sample = sampleDoc("Resume", "resume", t.id);
    $("#rb-tpl-modal-preview").innerHTML = pageHTML(sample, false);
    const meta = [
      ["Layout", t.theme.cols === 2 ? "Two column" : "Single column"],
      ["Header style", (D.HEADER_STYLES.find(h => h[0] === t.theme.header) || [])[1] || t.theme.header],
      ["Section headings", (D.HEADING_STYLES.find(h => h[0] === t.theme.heading) || [])[1] || t.theme.heading],
      ["Typeface", (D.FONTS.find(f => f[0] === t.theme.font) || [])[1] || t.theme.font],
      ["Photo", t.theme.photo ? "Optional photo slot" : "No photo (ATS safe)"],
      ["Page", "A4 · portrait"],
      ["Fully editable", "Yes — nothing locked"]
    ];
    $("#rb-tpl-modal-meta").innerHTML = meta.map(m => `<li><span>${esc(m[0])}</span><b>${esc(m[1])}</b></li>`).join("");
    $("#rb-tpl-use").textContent = tplCtx === "apply" ? "Apply to my document" : "Use This Template";
    openModal("#rb-tpl-modal");
  }

  /* ---- new document modal ---- */
  let newFam = "resume";
  function openNewModal(fam) {
    newFam = fam || "resume";
    renderNewModal();
    openModal("#rb-new-modal");
  }
  function renderNewModal() {
    $("#rb-new-fam").innerHTML = D.CATEGORIES.map(c =>
      `<button class="${c.kind === newFam || c.id === newFam ? "is-on" : ""}" data-fam="${c.kind}" data-famid="${c.id}">${c.icon} ${esc(c.title.replace(" Builder", "").replace(" Documents", ""))}</button>`).join("");
    const cat = D.CATEGORIES.find(c => c.kind === newFam || c.id === newFam) || D.CATEGORIES[0];
    $("#rb-new-kinds").innerHTML = cat.kinds.map((k, i) =>
      `<button data-kind="${esc(k)}" data-fam="${cat.kind}" style="animation-delay:${i * 35}ms">${esc(k)}</button>`).join("");
  }

  /* ================================================================
     EDITOR
     ================================================================ */
  let doc = null, zoom = 1, openAcc = new Set(["design", "personal"]);
  let saveT2 = null;
  function markSaving() {
    const el = $("#rb-save-status"); if (!el) return;
    el.textContent = "Saving…"; el.classList.add("is-saving");
    clearTimeout(saveT2);
    saveT2 = setTimeout(() => { el.textContent = "Saved"; el.classList.remove("is-saving"); saveDB(); }, 650);
  }
  const schedulePreview = (() => { let raf = null; return fn => { if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { raf = null; fn(); }); }; })();

  function openEditor(d) {
    doc = d;
    $("#rb-doc-name").value = d.name;
    $("#rb-doc-type").textContent = d.kind || (d.family === "cv" ? "CV" : "Resume");
    setView("editor");
    renderAccordion(); renderSecList(); renderPreview(); fitZoom();
  }
  function renderPreview() {
    const wrap = $("#rb-page-wrap"); if (!wrap || !doc) return;
    wrap.innerHTML = pageHTML(doc, true);
    applyZoom();
  }
  function applyZoom() { const w = $("#rb-page-wrap"); if (w) w.style.transform = "scale(" + zoom + ")"; }
  function fitZoom() {
    const stage = $("#rb-stage"); if (!stage) return;
    const avail = stage.clientWidth - 34;
    zoom = clamp(avail / 794, .3, 1);
    $("#rb-zoom-val").textContent = Math.round(zoom * 100) + "%";
    applyZoom();
  }

  /* ---- accordion ---- */
  function accItem(id, icon, title, hint, inner) {
    const open = openAcc.has(id);
    return `<div class="rb-acc-item${open ? " is-open" : ""}" data-acc="${esc(id)}">
      <button class="rb-acc-h" type="button"><span><i>${icon}</i>${esc(title)} ${hint ? `<em>${esc(hint)}</em>` : ""}</span></button>
      <div class="rb-acc-c"><div><div class="rb-acc-in">${inner}</div></div></div>
    </div>`;
  }
  const fld = (label, path, val, attrs) => `<div class="rb-field"><label>${esc(label)}</label>
    <input type="text" data-p="${esc(path)}" value="${esc(val == null ? "" : val)}" ${attrs || ""}></div>`;
  const txt = (label, path, val, ph) => `<div class="rb-field"><label>${esc(label)}</label>
    <textarea data-p="${esc(path)}" placeholder="${esc(ph || "")}">${esc(val == null ? "" : val)}</textarea></div>`;
  const seg = (label, path, val, opts) => `<div class="rb-field"><label>${esc(label)}</label><div class="rb-seg">
    ${opts.map(o => `<button type="button" data-set="${esc(path)}" data-val="${esc(o[0])}" class="${String(val) === String(o[0]) ? "is-on" : ""}">${esc(o[1])}</button>`).join("")}</div></div>`;
  const aiBar = targets => `<div class="rb-ai">${targets.map(t => `<button type="button" data-ai="${t[0]}"${t[1] ? ` data-target="${esc(t[1])}"` : ""}>✨ ${esc(t[2])}</button>`).join("")}</div>
    <p class="rb-ai-note">Smart Writer works offline and only recombines what you type — it never invents employers, dates, grades or achievements.</p>`;

  function designPanel() {
    const th = doc.theme;
    return `
      <div class="rb-field"><label>Template</label>
        <button type="button" class="rb-btn rb-btn-ghost rb-sm rb-full" id="rb-change-tpl">🎨 Change design (${esc(tpl(doc.template).name)})</button></div>
      ${seg("Layout", "theme.cols", th.cols, [["1", "One column"], ["2", "Two column"]])}
      ${seg("Header style", "theme.header", th.header, D.HEADER_STYLES.map(h => [h[0], h[1]]))}
      ${seg("Section headings", "theme.heading", th.heading, D.HEADING_STYLES.map(h => [h[0], h[1]]))}
      ${seg("Page background", "theme.bg", th.bg, D.BACKGROUNDS.map(h => [h[0], h[1]]))}
      ${seg("Density", "theme.density", th.density, [["tight", "Compact"], ["normal", "Normal"], ["airy", "Airy"]])}
      <div class="rb-field"><label>Colour (${esc((D.COLORS.find(c => c[0] === th.accent) || ["custom"])[1])})</label>
        <div class="rb-swatches">${D.COLORS.map(c => `<button type="button" class="rb-sw${c[0] === th.accent ? " is-on" : ""}" data-set="theme.accent" data-val="${c[0]}" style="background:${c[0]}" title="${esc(c[1])}" aria-label="${esc(c[1])}"></button>`).join("")}</div></div>
      <div class="rb-field"><label>Typeface</label><select data-p="theme.font">
        ${D.FONTS.map(f => `<option value="${f[0]}"${th.font === f[0] ? " selected" : ""}>${esc(f[1])}</option>`).join("")}</select></div>
      <div class="rb-field"><label>Font size</label><div class="rb-range">
        <input type="range" data-p="theme.size" min="8.5" max="13" step="0.5" value="${th.size || 10.5}">
        <b data-range-out="theme.size">${th.size || 10.5}pt</b></div></div>
      <div class="rb-field"><label>Page margins</label><div class="rb-range">
        <input type="range" data-p="theme.margin" min="8" max="25" step="1" value="${th.margin || 14}">
        <b data-range-out="theme.margin">${th.margin || 14}mm</b></div></div>
      <div class="rb-field"><label>Section spacing</label><div class="rb-range">
        <input type="range" data-p="theme.gap" min="4" max="18" step="1" value="${th.gap || 8}">
        <b data-range-out="theme.gap">${th.gap || 8}px</b></div></div>
      ${seg("Profile photo", "theme.photo", th.photo ? "1" : "0", [["1", "Show"], ["0", "Hide"]])}
      ${th.photo ? seg("Photo shape", "theme.photoShape", th.photoShape || "circ", [["circ", "Circle"], ["sq", "Square"], ["rct", "Rounded"]]) : ""}
      <div class="rb-field"><label>Photo file (kept in this browser)</label>
        <input type="file" accept="image/*" id="rb-photo-file"></div>
      <div class="rb-ai"><button type="button" data-act="save-tpl">💾 Save this design as my template</button></div>`;
  }
  function personalPanel() {
    const p = doc.data.personal;
    return `
      ${fld("Full name", "personal.name", p.name, 'placeholder="Your name"')}
      ${fld("Target role / headline", "personal.role", p.role, 'placeholder="e.g. Frontend Developer"')}
      ${fld("Email", "personal.email", p.email, 'type="email" placeholder="you@example.com"')}
      ${fld("Phone", "personal.phone", p.phone, 'placeholder="+977 …"')}
      ${fld("Location", "personal.location", p.location, 'placeholder="City, Country"')}
      <div class="rb-row2">${fld("Website", "personal.website", p.website)}${fld("LinkedIn", "personal.linkedin", p.linkedin)}</div>
      ${fld("Photo URL (optional)", "personal.photo", p.photo, 'placeholder="https://…"')}`;
  }
  function summaryPanel() {
    const idx = doc.data.sections.findIndex(s => s.type === "summary" || s.type === "objective");
    if (idx < 0) return "";
    const sec = doc.data.sections[idx];
    return txt(sec.type === "objective" ? "Career objective" : "Professional summary",
      `sections.${idx}.text`, sec.text, "Write 2–3 sentences about yourself…") +
      aiBar([["objective", `sections.${idx}.text`, "Generate"], ["improve", `sections.${idx}.text`, "Improve"], ["grammar", `sections.${idx}.text`, "Fix grammar"]]);
  }
  function itemFields(sec, idx, kind) {
    const items = sec.items || [];
    const p = "sections." + idx;
    let html = items.map((it, j) => {
      const ip = `${p}.items.${j}`;
      const head = `<div class="rb-item-h"><b>${kind} ${j + 1}</b><button type="button" class="rb-mini" data-del-item="${ip}" title="Remove">✕</button></div>`;
      if (kind === "Experience") return `<div class="rb-item">${head}
        ${fld("Job title", ip + ".title", it.title)}${fld("Organisation", ip + ".org", it.org)}
        <div class="rb-row3">${fld("Start", ip + ".start", it.start, 'placeholder="Mar 2022"')}${fld("End", ip + ".end", it.end, 'placeholder="Present"')}${fld("Location", ip + ".location", it.location)}</div>
        ${txt("Achievements (one per line)", ip + ".bulletsText", (it.bullets || []).join("\n"), "Reduced load time by 40%…")}</div>`;
      if (kind === "Education") return `<div class="rb-item">${head}
        ${fld("Degree / qualification", ip + ".title", it.title)}${fld("Institution", ip + ".org", it.org)}
        <div class="rb-row3">${fld("Start", ip + ".start", it.start)}${fld("End", ip + ".end", it.end)}${fld("Location", ip + ".location", it.location)}</div>
        ${txt("Detail (grades, courses…)", ip + ".detail", it.detail)}</div>`;
      if (kind === "Project") return `<div class="rb-item">${head}
        ${fld("Project name", ip + ".title", it.title)}${fld("Link", ip + ".link", it.link)}
        ${txt("Description", ip + ".desc", it.desc)}</div>`;
      if (kind === "Language") return `<div class="rb-item">${head}
        <div class="rb-row2">${fld("Language", ip + ".title", it.title)}
        <div class="rb-field"><label>Level</label><select data-p="${ip}.level">
          ${["Native", "Fluent", "Professional", "Conversational", "Basic"].map(l => `<option${it.level === l ? " selected" : ""}>${l}</option>`).join("")}</select></div></div></div>`;
      if (kind === "Certification") return `<div class="rb-item">${head}
        ${fld("Title", ip + ".title", it.title)}${fld("Issuer", ip + ".org", it.org || "", 'placeholder="freeCodeCamp"')}
        <div class="rb-row2">${fld("Date", ip + ".date", it.date || "", 'placeholder="2022"')}${fld("Extra detail", ip + ".desc", it.desc || "")}</div></div>`;
      if (kind === "Achievement") return `<div class="rb-item">${head}
        ${fld("Title", ip + ".title", it.title)}
        <div class="rb-row2">${fld("Year / place", ip + ".date", it.date || "", 'placeholder="2022"')}${fld("Extra detail", ip + ".desc", it.desc || "")}</div></div>`;
      return `<div class="rb-item">${head}
        ${fld("Title", ip + ".title", it.title)}${fld("Note", ip + ".date", it.date || "")}
        ${fld("Extra detail", ip + ".desc", it.desc || "")}</div>`;
    }).join("");
    const label = { Experience: "experience", Education: "education", Project: "project", Certification: "certification", Achievement: "achievement", Language: "language" }[kind] || "entry";
    return html + `<button type="button" class="rb-btn rb-add rb-sm" data-add-item="${idx}">＋ Add ${label}</button>`;
  }
  function sectionEditor(sec, idx) {
    const p = "sections." + idx;
    if (sec.type === "summary" || sec.type === "objective" || sec.type === "custom" || sec.type === "references")
      return txt("Content", p + ".text", sec.text, "Write here…") +
        (sec.type === "summary" || sec.type === "objective"
          ? aiBar([["objective", p + ".text", "Generate"], ["improve", p + ".text", "Improve"], ["grammar", p + ".text", "Fix grammar"]]) : "");
    if (sec.type === "experience") return itemFields(sec, idx, "Experience");
    if (sec.type === "education") return itemFields(sec, idx, "Education");
    if (sec.type === "projects") return itemFields(sec, idx, "Project");
    if (sec.type === "certifications") return itemFields(sec, idx, "Certification");
    if (sec.type === "achievements") return itemFields(sec, idx, "Achievement");
    if (sec.type === "languages") return itemFields(sec, idx, "Language");
    if (sec.type === "skills") {
      const groups = sec.groups || [];
      return groups.map((g, j) => {
        const gp = `${p}.groups.${j}`;
        return `<div class="rb-item"><div class="rb-item-h"><b>Group ${j + 1}</b>
          <button type="button" class="rb-mini" data-del-group="${gp}" title="Remove">✕</button></div>
          ${fld("Label", gp + ".label", g.label, 'placeholder="Frontend"')}
          ${txt("Skills (comma separated)", gp + ".items", g.items, "HTML, CSS, JavaScript")}</div>`;
      }).join("") + `<button type="button" class="rb-btn rb-add rb-sm" data-add-group="${idx}">＋ Add skill group</button>
        <div class="rb-ai"><button type="button" data-ai="skills">✨ Suggest skills for my role</button></div>
        <p class="rb-ai-note">Suggestions are appended to the first group so you can delete anything that does not apply.</p>`;
    }
    return "";
  }
  function renderAccordion() {
    if (!doc) return;
    const box = $("#rb-acc"); const st = box.scrollTop;
    const secs = doc.data.sections;
    const others = secs.map((s, i) => ({ s, i })).filter(x => x.s.type !== "summary" && x.s.type !== "objective");
    box.innerHTML =
      accItem("design", "🎨", "Design & layout", tpl(doc.template).name, designPanel()) +
      accItem("personal", "👤", "Personal information", "", personalPanel()) +
      (secs.some(s => s.type === "summary" || s.type === "objective") ? accItem("summary", "📝", "Summary / objective", "", summaryPanel()) : "") +
      others.map(x => accItem("sec-" + x.s.id, SEC_ICON[x.s.type] || "📄", x.s.title, x.s.side ? "sidebar" : "", sectionEditor(x.s, x.i))).join("") +
      accItem("writer", "✨", "Smart Writer", "offline", writerPanel());
    box.scrollTop = st;
    fillSkillSugs();
  }
  function fillSkillSugs() {
    const box = $("#rb-skill-sug"); if (!box) return;
    const role = (doc.data.personal && doc.data.personal.role) || "";
    const sec = doc.data.sections.find(s => s.type === "skills");
    const have = sec ? String((sec.groups || []).map(g => g.items).join(",")).toLowerCase() : "";
    const list = D.AI.skills(role).filter(s => have.indexOf(s.toLowerCase()) === -1).slice(0, 14);
    box.innerHTML = list.length
      ? list.map(s => `<button type="button" class="rb-chip" data-sug="${esc(s)}">${esc(s)}</button>`).join("")
      : `<span class="rb-small">All suggestions already added — type your own below.</span>`;
  }
  function writerPanel() {
    const per = doc.data.personal;
    const skillsSec = doc.data.sections.find(s => s.type === "skills");
    const edu = doc.data.sections.find(s => s.type === "education");
    const exp = doc.data.sections.find(s => s.type === "experience");
    const ctx = { role: per.role, skills: skillsSec ? (skillsSec.groups || []).map(g => g.items).join(", ").slice(0, 160) : "", edu: edu && edu.items && edu.items[0] ? edu.items[0].title : "", exp: exp && exp.items && exp.items[0] ? exp.items[0].title : "" };
    return `<p class="rb-ai-note">Based on: <b>${esc(ctx.role || "no role yet")}</b>${ctx.edu ? ` · ${esc(ctx.edu)}` : ""}${ctx.exp ? ` · ${esc(ctx.exp)}` : ""}</p>
      <div class="rb-ai">
        <button type="button" data-ai="objective">✨ Career objective</button>
        <button type="button" data-ai="summary">✨ Professional summary</button>
        <button type="button" data-ai="skills">✨ Skill suggestions</button>
        <button type="button" data-ai="structure">🗂 Ideal structure</button>
      </div>
      <div class="rb-field"><label>Suggested skills (click to add)</label><div class="rb-chips" id="rb-skill-sug"></div></div>
      <div class="rb-small" id="rb-ai-out"></div>`;
  }
  const SEC_ICON = { summary: "📝", objective: "🎯", experience: "💼", education: "🎓", skills: "🧩", projects: "🛠️",
    certifications: "📜", achievements: "🏆", languages: "🌍", references: "👥", custom: "📄" };

  /* ---- section manager ---- */
  function renderSecList() {
    const ul = $("#rb-sec-list"); if (!ul || !doc) return;
    ul.innerHTML = doc.data.sections.map((s, i) => `
      <li class="rb-sec-li${s.visible === false ? " is-off" : ""}" draggable="true" data-i="${i}">
        <span class="grip" aria-hidden="true">⣿</span>
        <span title="${esc(s.type)}">${SEC_ICON[s.type] || "📄"}</span>
        <input type="text" value="${esc(s.title)}" data-rename="${i}" aria-label="Section heading">
        <button type="button" class="rb-tiny eye" data-toggle="${i}" title="Show / hide">${s.visible === false ? "🚫" : "👁"}</button>
        <button type="button" class="rb-tiny" data-side="${i}" title="Move to sidebar / main">${s.side ? "◧" : "□"}</button>
        <button type="button" class="rb-tiny danger" data-delsec="${i}" title="Delete">✕</button>
      </li>`).join("");
  }

  /* ---- editor events ---- */
  function bindEditor() {
    const left = $("#rb-acc");
    left.addEventListener("click", e => {
      const head = e.target.closest(".rb-acc-h");
      if (head) {
        const item = head.parentElement, id = item.dataset.acc;
        item.classList.toggle("is-open");
        item.classList.contains("is-open") ? openAcc.add(id) : openAcc.delete(id);
        return;
      }
      const setBtn = e.target.closest("[data-set]");
      if (setBtn) {
        const path = setBtn.dataset.set, val = setBtn.dataset.val;
        if (path === "theme.cols") doc.theme.cols = val === "2" ? 2 : 1;
        else if (path === "theme.photo") { doc.theme.photo = val === "1"; renderAccordion(); }
        else dset(path, val);
        const group = setBtn.parentElement;
        if (group && group.classList.contains("rb-seg")) $$("button", group).forEach(b => b.classList.toggle("is-on", b === setBtn));
        if (group && group.classList.contains("rb-swatches")) $$(".rb-sw", group).forEach(b => b.classList.toggle("is-on", b === setBtn));
        markSaving(); renderPreview();
        if (path === "theme.photo") { /* re-rendered above */ }
        return;
      }
      const addItem = e.target.closest("[data-add-item]");
      if (addItem) { addItemAt(+addItem.dataset.addItem); return; }
      const delItem = e.target.closest("[data-del-item]");
      if (delItem) {
        const ks = delItem.dataset.delItem.split("."); const i = +ks.pop();
        const arr = dget(delItem.dataset.delItem.split(".").slice(0, -1).join(".")); if (Array.isArray(arr)) { arr.splice(i, 1); markSaving(); renderAccordion(); renderPreview(); }
        return;
      }
      const addGroup = e.target.closest("[data-add-group]");
      if (addGroup) {
        const sec = doc.data.sections[+addGroup.dataset.addGroup];
        sec.groups = sec.groups || []; sec.groups.push({ label: "New group", items: "Skill one, Skill two" });
        markSaving(); renderAccordion(); renderPreview(); return;
      }
      const delGroup = e.target.closest("[data-del-group]");
      if (delGroup) {
        const ks = delGroup.dataset.delGroup.split("."); const i = +ks.pop();
        const arr = dget(delGroup.dataset.delGroup.split(".").slice(0, -1).join(".")); if (Array.isArray(arr) && arr.length > 1) { arr.splice(i, 1); markSaving(); renderAccordion(); renderPreview(); }
        else toast("Keep one group", "A skills section needs at least one group.", "err");
        return;
      }
      if (e.target.closest("#rb-change-tpl")) { tplCtx = "apply"; renderTemplates(); showTplPicker(); return; }
      const ai = e.target.closest("[data-ai]");
      if (ai) { runAI(ai.dataset.ai, ai.dataset.target); return; }
      const sug = e.target.closest("[data-sug]");
      if (sug) {
        let sec = doc.data.sections.find(s => s.type === "skills");
        if (!sec) { doc.data.sections.push(newSection("skills")); sec = doc.data.sections[doc.data.sections.length - 1]; renderSecList(); }
        sec.groups = sec.groups && sec.groups.length ? sec.groups : [{ label: "Core", items: "" }];
        const g = sec.groups[0];
        const have = String(g.items || "").split(",").map(x => x.trim().toLowerCase());
        if (have.indexOf(sug.dataset.sug.toLowerCase()) > -1) { toast("Already listed", `"${sug.dataset.sug}" is already in your skills.`, "info"); return; }
        g.items = [String(g.items || "").trim(), sug.dataset.sug].filter(Boolean).join(", ");
        markSaving(); renderAccordion(); renderPreview();
        toast("Skill added", `"${sug.dataset.sug}" was added to "${sec.title}".`, "ok");
        return;
      }
      const act = e.target.closest("[data-act]");
      if (act && act.dataset.act === "save-tpl") { saveAsTemplate(); return; }
    });

    const onField = e => {
      const el = e.target.closest("[data-p]"); if (!el || !left.contains(el)) return;
      const path = el.dataset.p;
      let v = el.value;
      if (path.endsWith(".bulletsText")) {
        const ks = path.split("."); ks.pop();
        dset(ks.join("."), v.split("\n").map(x => x.trim()).filter(Boolean));
      } else if (el.type === "range") {
        v = parseFloat(v); dset(path, v);
        const out = left.querySelector(`[data-range-out="${path}"]`);
        if (out) out.textContent = v + (path === "theme.size" ? "pt" : path === "theme.margin" ? "mm" : "px");
      } else dset(path, v);
      markSaving(); schedulePreview(renderPreview);
    };
    left.addEventListener("input", onField);
    left.addEventListener("change", onField);

    left.addEventListener("change", e => {
      if (e.target.id === "rb-photo-file" && e.target.files && e.target.files[0]) {
        const f = e.target.files[0];
        if (f.size > 400 * 1024) { toast("Image too large", "Please use a photo under 400 KB.", "err"); e.target.value = ""; return; }
        const r = new FileReader();
        r.onload = () => { doc.data.personal.photo = r.result; markSaving(); renderPreview(); toast("Photo added", "It appears in designs that use a photo.", "ok"); };
        r.readAsDataURL(f);
      }
    });

    // section manager
    const list = $("#rb-sec-list");
    list.addEventListener("input", e => {
      const i = e.target.dataset.rename; if (i == null) return;
      doc.data.sections[+i].title = e.target.value.slice(0, 60);
      markSaving(); schedulePreview(renderPreview);
    });
    list.addEventListener("click", e => {
      const t = e.target.closest("[data-toggle],[data-side],[data-delsec]"); if (!t) return;
      if (t.dataset.toggle != null) { const s = doc.data.sections[+t.dataset.toggle]; s.visible = s.visible === false; }
      else if (t.dataset.side != null) { const s = doc.data.sections[+t.dataset.side]; s.side = !s.side; if (doc.theme.cols !== 2) { doc.theme.cols = 2; renderAccordion(); } }
      else if (t.dataset.delsec != null) {
        const i = +t.dataset.delsec;
        ask("Delete section?", `"${doc.data.sections[i].title}" and its content will be removed. You can add it back from "＋ Add section".`, "Delete").then(ok => {
          if (!ok) return;
          doc.data.sections.splice(i, 1); markSaving(); renderAccordion(); renderSecList(); renderPreview();
        });
        return;
      }
      markSaving(); renderSecList(); renderPreview();
    });
    // drag & drop reorder
    let dragI = null;
    list.addEventListener("dragstart", e => {
      const li = e.target.closest(".rb-sec-li"); if (!li) return;
      dragI = +li.dataset.i; li.classList.add("is-drag");
      e.dataTransfer.effectAllowed = "move";
      try { e.dataTransfer.setData("text/plain", String(dragI)); } catch (err) {}
    });
    list.addEventListener("dragover", e => {
      const li = e.target.closest(".rb-sec-li"); if (!li || dragI == null) return;
      e.preventDefault();
      $$(".rb-sec-li", list).forEach(x => x.classList.remove("is-over"));
      li.classList.add("is-over");
    });
    list.addEventListener("drop", e => {
      const li = e.target.closest(".rb-sec-li"); if (!li || dragI == null) return;
      e.preventDefault();
      const to = +li.dataset.i;
      if (to !== dragI) {
        const arr = doc.data.sections;
        const [m] = arr.splice(dragI, 1); arr.splice(to, 0, m);
        markSaving(); renderAccordion(); renderPreview();
      }
      dragI = null; renderSecList();
    });
    list.addEventListener("dragend", () => { dragI = null; renderSecList(); });

    $("#rb-add-section").addEventListener("click", () => { renderSecPicker(); openModal("#rb-sec-modal"); });

    // preview direct editing
    const stage = $("#rb-stage");
    stage.addEventListener("input", e => {
      const el = e.target.closest("[data-p]"); if (!el) return;
      const path = el.dataset.p;
      if (el.dataset.addBullet != null) return;
      setP(droot(path), path, el.textContent.replace(/\n/g, " ").trim());
      markSaving();
      const lp = left.querySelector(`[data-p="${path}"]`);
      if (lp && lp !== el && "value" in lp) lp.value = el.textContent;
    });
    stage.addEventListener("keydown", e => {
      if (e.key === "Enter" && e.target.closest("h1,h2,b,span,p") && !e.target.closest(".rv-bullets")) { e.preventDefault(); }
      if (e.key === "Enter" && e.target.dataset && e.target.dataset.addBullet != null) {
        e.preventDefault();
        const arr = dget(e.target.dataset.addBullet); if (Array.isArray(arr)) { arr.push(""); markSaving(); renderPreview();
          const items = $$("#rb-stage .rv-bullets li"); const last = items[items.length - 1]; if (last) last.focus(); }
      }
    });
    stage.addEventListener("click", e => {
      const ea = e.target.closest("[data-empty-add]"), eg = e.target.closest("[data-empty-addgroup]");
      if (ea) { addItemAt(+ea.dataset.emptyAdd); return; }
      if (eg) {
        const sec = doc.data.sections[+eg.dataset.emptyAddgroup];
        sec.groups = [{ label: "Core", items: "Skill one, Skill two" }];
        markSaving(); renderAccordion(); renderPreview(); return;
      }
      const up = e.target.closest("[data-sec-up]"), dn = e.target.closest("[data-sec-down]"),
        hd = e.target.closest("[data-sec-hide]"), dl = e.target.closest("[data-sec-del]");
      if (!up && !dn && !hd && !dl) return;
      e.preventDefault();
      const arr = doc.data.sections;
      if (up) { const i = +up.dataset.secUp; if (i > 0) { const [m] = arr.splice(i, 1); arr.splice(i - 1, 0, m); } }
      if (dn) { const i = +dn.dataset.secDown; if (i < arr.length - 1) { const [m] = arr.splice(i, 1); arr.splice(i + 1, 0, m); } }
      if (hd) { const s = arr.find(x => x.id === hd.dataset.secHide); if (s) s.visible = s.visible === false; }
      if (dl) {
        const i = arr.findIndex(x => x.id === dl.dataset.secDel);
        ask("Delete section?", `"${arr[i].title}" will be removed from this document.`, "Delete").then(ok => {
          if (!ok) return; arr.splice(i, 1); markSaving(); renderAccordion(); renderSecList(); renderPreview();
        });
        return;
      }
      markSaving(); renderAccordion(); renderSecList(); renderPreview();
    });

    // toolbar
    $("#rb-doc-name").addEventListener("input", e => { doc.name = e.target.value.slice(0, 70) || "Untitled"; markSaving(); });
    $("#rb-btn-templates").addEventListener("click", () => { tplCtx = "apply"; renderTemplates(); showTplPicker(); });
    $("#rb-btn-dashboard").addEventListener("click", () => setView("dashboard"));
    $("#rb-btn-pdf").addEventListener("click", () => exportPDF(doc));
    $("#rb-btn-print").addEventListener("click", () => exportPDF(doc));
    $("#rb-btn-word").addEventListener("click", () => exportWord(doc));
    $("#rb-btn-copy").addEventListener("click", () => copyDoc($(".rb-page", $("#rb-stage"))));
    $("#rb-zoom-in").addEventListener("click", () => { zoom = clamp(zoom + .1, .3, 1.4); $("#rb-zoom-val").textContent = Math.round(zoom * 100) + "%"; applyZoom(); });
    $("#rb-zoom-out").addEventListener("click", () => { zoom = clamp(zoom - .1, .3, 1.4); $("#rb-zoom-val").textContent = Math.round(zoom * 100) + "%"; applyZoom(); });
    $("#rb-zoom-fit").addEventListener("click", fitZoom);
    window.addEventListener("resize", () => { if (view === "editor") fitZoom(); }, { passive: true });
  }
  function addItemAt(idx) {
    const sec = doc.data.sections[idx];
    sec.items = sec.items || [];
    const blank = sec.type === "experience" ? { title: "", org: "", location: "", start: "", end: "", bullets: [""] }
      : sec.type === "education" ? { title: "", org: "", location: "", start: "", end: "", detail: "" }
        : sec.type === "projects" ? { title: "", link: "", desc: "" }
          : sec.type === "languages" ? { title: "", level: "Conversational" }
            : { title: "", date: "", desc: "" };
    sec.items.push(blank);
    markSaving(); renderAccordion(); renderPreview();
  }
  function showTplPicker() {
    setView("home");
    tplCtx = "apply";
    const el = document.getElementById("rb-templates");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    toast("Pick a design", "Press Use on any template — your content stays exactly as it is.", "info");
  }

  /* ---- add section picker ---- */
  const SEC_TYPES = [
    ["summary", "📝", "Professional Summary"], ["objective", "🎯", "Career Objective"], ["experience", "💼", "Experience"],
    ["education", "🎓", "Education"], ["skills", "🧩", "Skills"], ["projects", "🛠️", "Projects"],
    ["certifications", "📜", "Certifications"], ["achievements", "🏆", "Achievements"], ["languages", "🌍", "Languages"],
    ["references", "👥", "References"], ["custom", "📄", "Custom section"]
  ];
  function renderSecPicker() {
    $("#rb-sec-picker").innerHTML = SEC_TYPES.map(([type, ic, label]) =>
      `<button type="button" data-newsec="${type}"><span>${ic}</span>${esc(label)}</button>`).join("");
  }
  function newSection(type) {
    const base = { id: uid("sec"), type, visible: true, side: ["skills", "certifications", "achievements", "languages", "references"].indexOf(type) > -1 };
    const map = {
      summary: { title: "Professional Summary", text: "" }, objective: { title: "Career Objective", text: "" },
      experience: { title: "Experience", items: [{ title: "", org: "", location: "", start: "", end: "", bullets: [""] }] },
      education: { title: "Education", items: [{ title: "", org: "", location: "", start: "", end: "", detail: "" }] },
      skills: { title: "Skills", groups: [{ label: "Core", items: "" }] },
      projects: { title: "Projects", items: [{ title: "", link: "", desc: "" }] },
      certifications: { title: "Certifications", items: [{ title: "", date: "", desc: "" }] },
      achievements: { title: "Achievements", items: [{ title: "", date: "", desc: "" }] },
      languages: { title: "Languages", items: [{ title: "", level: "Conversational" }] },
      references: { title: "References", text: "Available on request." },
      custom: { title: "Custom Section", text: "" }
    };
    return Object.assign(base, map[type] || map.custom);
  }

  /* ================================================================
     SMART WRITER
     ================================================================ */
  function targetTextArea(path) { return $("#rb-acc [data-p='" + path + "']"); }
  function writeTo(path, text) {
    dset(path, text);
    const el = targetTextArea(path); if (el) el.value = text;
    markSaving(); renderPreview();
  }
  function runAI(kind, path) {
    const per = doc.data.personal || {};
    const skillsSec = doc.data.sections.find(s => s.type === "skills");
    const eduSec = doc.data.sections.find(s => s.type === "education");
    const expSec = doc.data.sections.find(s => s.type === "experience");
    const ctx = {
      role: per.role, skills: skillsSec ? (skillsSec.groups || []).map(g => g.items).filter(Boolean).join(", ") : "",
      edu: eduSec && eduSec.items && eduSec.items[0] ? eduSec.items[0].title : "",
      exp: expSec && expSec.items && expSec.items[0] ? `${expSec.items[0].title} at ${expSec.items[0].org}` : ""
    };
    if (kind === "skills") {
      const sug = D.AI.skills(ctx.role || "");
      const sec = skillsSec || (doc.data.sections.push(newSection("skills")), doc.data.sections[doc.data.sections.length - 1]);
      const first = (sec.groups && sec.groups[0]) || { label: "Core", items: "" };
      const have = String(first.items || "").split(",").map(x => x.trim().toLowerCase());
      const add = sug.filter(s => have.indexOf(s.toLowerCase()) === -1);
      first.items = [String(first.items || "").trim(), add.join(", ")].filter(Boolean).join(", ");
      sec.groups = sec.groups && sec.groups.length ? sec.groups : [first];
      markSaving(); renderAccordion(); renderSecList(); renderPreview();
      toast("Suggestions added", `${add.length} skills were added to "${sec.title}" — delete anything that does not apply.`, "ok");
      return;
    }
    if (kind === "structure") {
      const out = $("#rb-ai-out");
      const list = D.AI.structure(doc.family === "cv" ? "cv" : "resume");
      if (out) out.innerHTML = `<b>Suggested order for this document:</b><ol style="margin:8px 0 0;padding-left:18px;line-height:1.8">
        ${list.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
      return;
    }
    let text = "";
    if (kind === "objective") text = D.AI.objective(ctx);
    else if (kind === "summary") text = D.AI.summary(ctx);
    else if (kind === "improve") {
      const el = path ? targetTextArea(path) : null;
      const cur = el ? el.value : "";
      if (!cur.trim()) { toast("Nothing to improve yet", "Write a draft first, then press Improve.", "err"); return; }
      text = D.AI.improve(cur); toast("Polished", "Sentence tightened — check it still says what you meant.", "ok");
    } else if (kind === "grammar") {
      const el = path ? targetTextArea(path) : null;
      const cur = el ? el.value : "";
      if (!cur.trim()) { toast("Nothing to check", "Write something first.", "err"); return; }
      text = D.AI.grammar(cur); toast("Checked", "Capitalisation, spacing and common typos cleaned up.", "ok");
    }
    if (!text) return;
    if (!path) {
      const sec = doc.data.sections.find(s => s.type === "summary" || s.type === "objective")
        || (doc.data.sections.unshift(newSection(kind === "objective" ? "objective" : "summary")), doc.data.sections[0]);
      path = "sections." + doc.data.sections.indexOf(sec) + ".text";
      renderAccordion(); renderSecList();
    }
    writeTo(path, text);
    if (kind === "objective" || kind === "summary") toast("Draft written", "Edit freely — it is your document, not ours.", "ok");
  }
  function saveAsTemplate() {
    const t = {
      id: uid("tpl"), family: "template", kind: "Saved design", name: "My design — " + tpl(doc.template).name,
      template: doc.template, theme: clone(doc.theme), created: Date.now(), updated: Date.now(),
      owner: DB.active || "guest", history: [], isTemplate: true
    };
    DB.docs.unshift(t); saveDB(true);
    toast("Design saved", "Find it under Dashboard → My templates.", "ok");
  }

  /* ================================================================
     LETTER BUILDER
     ================================================================ */
  let ldoc = null, lsaveT = null;
  function openLetter(d) {
    ldoc = d;
    $("#rb-let-name").value = d.name;
    $("#rb-let-type").textContent = d.kind || "Letter";
    setView("letter");
    renderLetterLeft(); renderLetterPreview();
  }
  function markLSaving() {
    const el = $("#rb-let-save"); if (!el) return;
    el.textContent = "Saving…"; el.classList.add("is-saving");
    clearTimeout(lsaveT);
    lsaveT = setTimeout(() => { el.textContent = "Saved"; el.classList.remove("is-saving"); saveDB(); }, 650);
  }
  function renderLetterPreview() { const w = $("#rb-let-stage .rb-page-wrap"); if (w && ldoc) w.innerHTML = letterPageHTML(ldoc); }
  function renderLetterLeft() {
    const L = ldoc.letter;
    const groups = {};
    D.LETTER_KINDS.forEach(k => { (groups[k.group] = groups[k.group] || []).push(k); });
    $("#rb-let-left").innerHTML = `
      <div class="rb-acc">
        ${accItemL("kind", "🗂", "Document type", ldoc.kind, `
          <div class="lt-kind-grid">${D.LETTER_KINDS.map(k => `<button type="button" data-lkind="${k.id}" class="${k.id === ldoc.kindId ? "is-on" : ""}">${esc(k.name)}</button>`).join("")}</div>`)}
        ${accItemL("design", "🎨", "Letter design", letterDesign(L.design).name, `
          <div class="rb-let-designs">${D.LETTER_DESIGNS.map(ds => `<button type="button" class="rb-let-d${ds.id === L.design ? " is-on" : ""}" data-ldesign="${ds.id}">
            <i style="background:linear-gradient(120deg,${ds.accent},color-mix(in srgb,${ds.accent} 45%,#fff))"></i><span>${esc(ds.name)}</span></button>`).join("")}</div>`)}
        ${accItemL("who", "👤", "Sender & recipient", "", `
          ${lfld("Your name", "sender", L.sender, "e.g. Aarav Sharma")}
          ${lfld("Your address / phone / email", "senderContact", L.senderContact, "Kathmandu · 98… · you@email.com")}
          ${lfld("Date", "date", L.date)}
          ${lfld("Recipient (name, organisation, address)", "recipient", L.recipient, "Hiring Manager\nCompany\nAddress")}`)}
        ${accItemL("body", "✍️", "Letter body", "", `
          ${lfld("Subject line", "subject", L.subject)}
          ${lfld("Greeting", "greeting", L.greeting)}
          <div class="rb-field"><label>Body paragraphs</label><textarea data-lp="body" rows="12" placeholder="One paragraph per blank line">${esc(L.body)}</textarea></div>
          <div class="rb-ai">
            <button type="button" data-lai="generate">✨ Generate draft</button>
            <button type="button" data-lai="improve">✨ Improve</button>
            <button type="button" data-lai="grammar">✨ Fix grammar</button>
          </div>
          <p class="rb-ai-note">The Smart Writer only uses the facts you enter here — it will never invent an employer, a qualification or an achievement.</p>`)}
        ${accItemL("close", "✍️", "Closing & signature", "", `
          ${lfld("Closing statement", "close", L.close)}
          ${lfld("Signature", "sign", L.sign)}
          ${lfld("Title / role under signature", "signTitle", L.signTitle)}`)}
      </div>`;
  }
  function accItemL(id, icon, title, hint, inner) {
    return `<div class="rb-acc-item is-open" data-acc="l-${id}">
      <button class="rb-acc-h" type="button"><span><i>${icon}</i>${esc(title)} ${hint ? `<em>${esc(hint)}</em>` : ""}</span></button>
      <div class="rb-acc-c"><div><div class="rb-acc-in">${inner}</div></div></div>
    </div>`;
  }
  const lfld = (label, key, val, ph) => `<div class="rb-field"><label>${esc(label)}</label>
    <input type="text" data-lp="${key}" value="${esc(val || "")}" placeholder="${esc(ph || "")}"></div>`;

  function bindLetter() {
    const left = $("#rb-let-left");
    left.addEventListener("click", e => {
      const h = e.target.closest(".rb-acc-h");
      if (h) { const it = h.parentElement; it.classList.toggle("is-open"); return; }
      const k = e.target.closest("[data-lkind]");
      if (k) {
        const kindDef = D.LETTER_KINDS.find(x => x.id === k.dataset.lkind);
        const sample = D.LETTER_SAMPLES[k.dataset.lkind] || D.LETTER_SAMPLES.general;
        ldoc.kind = kindDef.name; ldoc.kindId = kindDef.id;
        ldoc.letter.subject = sample.subject; ldoc.letter.body = sample.body;
        $("#rb-let-type").textContent = kindDef.name;
        $("#rb-let-name").value = kindDef.name;
        markLSaving(); renderLetterLeft(); renderLetterPreview();
        toast("Type switched", "Sample content loaded — replace it with your own details.", "ok");
        return;
      }
      const d = e.target.closest("[data-ldesign]");
      if (d) { ldoc.letter.design = d.dataset.ldesign; markLSaving(); renderLetterLeft(); renderLetterPreview(); return; }
      const ai = e.target.closest("[data-lai]");
      if (ai) { runLetterAI(ai.dataset.lai); return; }
    });
    const onF = e => {
      const el = e.target.closest("[data-lp]"); if (!el || !left.contains(el)) return;
      ldoc.letter[el.dataset.lp] = el.value;
      markLSaving(); schedulePreview(renderLetterPreview);
    };
    left.addEventListener("input", onF);
    left.addEventListener("change", onF);
    $("#rb-let-name").addEventListener("input", e => { ldoc.name = e.target.value.slice(0, 70) || "Untitled"; markLSaving(); });
    $("#rb-let-dashboard").addEventListener("click", () => setView("dashboard"));
    $("#rb-let-pdf").addEventListener("click", () => exportPDF(ldoc));
    $("#rb-let-print").addEventListener("click", () => exportPDF(ldoc));
    $("#rb-let-word").addEventListener("click", () => exportWord(ldoc));
    const stage = $("#rb-let-stage");
    stage.addEventListener("input", e => {
      const el = e.target.closest("[data-lp]"); if (!el) return;
      const key = el.dataset.lp;
      ldoc.letter[key] = key === "body" ? $$(".lt-text p", el.closest(".lt")).map(p => p.textContent).join("\n\n") : el.textContent;
      markLSaving();
      const lp = left.querySelector(`[data-lp="${key}"]`); if (lp && lp !== el) lp.value = ldoc.letter[key];
    });
  }
  function runLetterAI(kind) {
    const L = ldoc.letter;
    const facts = { role: L.subject, company: L.recipient.split("\n")[0] || "", skills: "", exp: "", achievement: "", why: "" };
    if (kind === "generate") {
      const sample = D.LETTER_SAMPLES[ldoc.kindId] || D.LETTER_SAMPLES.general;
      L.body = sample.body; markLSaving(); renderLetterLeft(); renderLetterPreview();
      toast("Draft generated", "Loaded a structure for this letter type — edit every line.", "ok");
    } else if (kind === "improve") {
      L.body = L.body.split(/\n{2,}/).map(p => D.AI.improve(p)).join("\n\n");
      markLSaving(); renderLetterLeft(); renderLetterPreview();
      toast("Polished", "Each paragraph tightened and capitalised.", "ok");
    } else if (kind === "grammar") {
      L.body = D.AI.grammar(L.body);
      markLSaving(); renderLetterLeft(); renderLetterPreview();
      toast("Checked", "Spacing, capitals and common typos cleaned up.", "ok");
    }
  }

  /* ================================================================
     EXPORTS
     ================================================================ */
  function pageFor(d) {
    if (d.letter) return letterPageHTML(d, false);
    return pageHTML(d, false);
  }
  function recordDownload(d, format) {
    d.history = d.history || [];
    d.history.unshift({ at: Date.now(), format });
    d.history = d.history.slice(0, 8);
    saveDB();
  }
  function exportPDF(d) {
    const box = $("#rb-print");
    box.innerHTML = pageFor(d);
    document.body.classList.add("rb-printing");
    recordDownload(d, "PDF / Print");
    const done = () => { box.innerHTML = ""; document.body.classList.remove("rb-printing"); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
    setTimeout(() => { try { window.print(); } catch (e) { toast("Print blocked", "Use your browser menu → Print → Save as PDF.", "err"); } setTimeout(done, 4000); }, 60);
    toast("Print dialog opened", "Choose “Save as PDF” as the destination to get your file.", "info");
  }
  const WORD_CSS = `
    @page{size:A4;margin:14mm}
    body{font-family:Calibri,Arial,sans-serif;color:#14181f;font-size:10.5pt;line-height:1.45}
    .rb-page{width:auto;padding:0;box-shadow:none}
    .rv-head{display:block;border-bottom:2px solid #ACC;color:#14181f;padding-bottom:10px;margin-bottom:12px}
    .rv-name{font-size:26pt;font-weight:bold;margin:0}
    .rv-role{font-size:12pt;color:#ACC;margin:4px 0}
    .rv-contact{font-size:9pt;color:#4a5468;margin-top:6px}
    .rv-body{display:block}
    .rv-main,.rv-side{display:block}
    .rv-sec{margin-bottom:12px}
    .rv-h{font-size:11.5pt;font-weight:bold;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #ddd;padding-bottom:3px;margin-bottom:6px;color:#14181f}
    .rv-item{margin-bottom:9px}
    .rv-item-top{margin-bottom:2px}
    .rv-item-top b{font-size:10.5pt}
    .rv-dates{float:right;font-size:9pt;color:#69748c}
    .rv-item-sub{font-size:9.5pt;color:#ACC;font-style:italic}
    .rv-bullets{margin:4px 0 0 16px;padding:0}
    .rv-bullets li{font-size:10pt;margin-bottom:2px}
    .rv-p,.rv-detail{font-size:10pt;color:#2c3446}
    .rv-skillgrp{margin-bottom:4px}
    .rv-skillgrp b{font-size:9.5pt}
    .rv-chips span{border:1px solid #ddd;padding:2px 6px;margin:0 4px 4px 0;display:inline-block;font-size:9pt}
    .rv-photo,.rv-mono,.rv-sec-tools{display:none}
    .lt{font-size:11pt;line-height:1.6}
    .lt-head{margin-bottom:14px;border-bottom:1px solid #ACC;padding-bottom:8px}
    .lt-head h1{font-size:18pt;margin:0}
    .lt-text p{margin-bottom:11px}
    .lt-sign{margin-top:26px;font-weight:bold;color:#ACC}
    .lt-band{background:#ACC;color:#fff;padding:12px}
    .lt-band h1,.lt-band p{color:#fff}`;
  function exportWord(d) {
    const inner = d.letter ? letterInner(d, false) : resumeInner(d, false);
    const css = WORD_CSS.replace(/#ACC/g, (d.letter ? letterDesign(d.letter.design).accent : d.theme.accent).replace("#", ""));
    const html = `<!DOCTYPE html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8"><title>${esc(d.name)}</title><style>${css}</style></head>
<body>${inner}</body></html>`;
    const blob = new Blob(["\ufeff", html], { type: "application/msword" });
    downloadBlob(blob, safeName(d.name) + ".doc");
    recordDownload(d, "Word (.doc)");
    toast("Word file downloaded", "Opens in Microsoft Word, Google Docs and LibreOffice — edit it freely.", "ok");
  }
  function copyDoc(pageEl) {
    const txt = pageEl ? pageEl.innerText : "";
    if (!txt) { toast("Nothing to copy", "Open a document first.", "err"); return; }
    const finish = () => toast("Copied", "Plain text is on your clipboard — paste it into online forms.", "ok");
    let done = false;
    const guard = setTimeout(() => { if (!done) { done = true; fallback(); } }, 1200);
    const ok = () => { if (done) return; done = true; clearTimeout(guard); finish(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok).catch(() => { if (!done) { done = true; clearTimeout(guard); fallback(); } });
    else { done = true; clearTimeout(guard); fallback(); }
    function fallback() {
      const ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); finish(); } catch (e) { toast("Copy failed", "Select the text and copy manually.", "err"); }
      ta.remove();
    }
  }
  function safeName(n) { return String(n || "document").replace(/[\\/:*?"<>|]+/g, "-").slice(0, 60); }
  function downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1500);
  }

  /* ================================================================
     DASHBOARD
     ================================================================ */
  const DASH_TABS = [
    ["all", "All documents"], ["resume", "My Resumes"], ["cv", "My CVs"], ["letter", "Cover Letters"],
    ["application", "Application Letters"], ["career", "Career Docs"], ["student", "Student Docs"],
    ["template", "Saved Templates"], ["recent", "Recently Edited"], ["downloads", "Download History"]
  ];
  let dashTab = "all";
  async function hashPass(pw, salt) {
    try {
      if (window.crypto && crypto.subtle && crypto.subtle.digest) {
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + "::" + pw));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
      }
    } catch (e) {}
    let h = 5381; const s = salt + "::" + pw;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return "f" + h.toString(16);
  }
  function famOf(d) {
    if (d.family === "template") return "template";
    if (d.family === "cv") return "cv";
    if (d.family === "resume") return "resume";
    if (d.family === "letter" || d.family === "application") {
      const def = D.LETTER_KINDS.find(k => k.name === d.kind);
      return def && def.group === "Application Letters" ? "application" : "letter";
    }
    if (d.family === "career") return "career";
    if (d.family === "student") return "student";
    return "letter";
  }
  function myDocs() { return DB.docs.filter(d => d.owner === (DB.active || "guest")); }
  function renderDash() {
    const signedIn = !!DB.active;
    $("#rb-gate").hidden = signedIn;
    $("#rb-dash-body").hidden = !signedIn;
    if (!signedIn) { $("#rb-dash-sub").textContent = "Create a free local account — documents stay on this device."; return; }
    const acct = DB.accounts.find(a => a.id === DB.active);
    $("#rb-user-name").textContent = acct ? acct.name : "Guest";
    $("#rb-user-avatar").textContent = (acct ? acct.name : "G").charAt(0).toUpperCase();
    const mine = myDocs();
    $("#rb-user-meta").textContent = `${mine.length} document${mine.length === 1 ? "" : "s"} · created ${new Date(acct ? acct.created : Date.now()).toLocaleDateString()}`;
    $("#rb-dash-sub").textContent = "Stored only in this browser. Export to PDF or Word to keep a copy elsewhere.";
    const resumes = mine.filter(d => famOf(d) === "resume").length;
    const cvs = mine.filter(d => famOf(d) === "cv").length;
    const letters = mine.filter(d => ["letter", "application"].indexOf(famOf(d)) > -1).length;
    const dl = mine.reduce((a, d) => a + ((d.history || []).length), 0);
    $("#rb-dash-stats").innerHTML = [
      [resumes, "Resumes"], [cvs, "CVs"], [letters, "Letters"], [mine.filter(d => d.family === "template").length, "Saved templates"], [dl, "Downloads"]
    ].map((s, i) => `<div class="rb-stat" style="--i:${i}"><b>${s[0]}</b><span>${esc(s[1])}</span></div>`).join("");
    $("#rb-dash-tabs").innerHTML = DASH_TABS.map(([id, label]) =>
      `<button class="rb-chip${dashTab === id ? " is-on" : ""}" data-dtab="${id}">${esc(label)}</button>`).join("");
    let list = mine;
    if (dashTab === "recent") list = mine.slice().sort((a, b) => b.updated - a.updated).slice(0, 8);
    else if (dashTab === "downloads") list = mine.filter(d => (d.history || []).length);
    else if (dashTab !== "all") list = mine.filter(d => famOf(d) === dashTab);
    $("#rb-dash-empty").hidden = list.length > 0;
    $("#rb-dash-grid").innerHTML = list.map((d, i) => docCard(d, i)).join("");
  }
  function docCard(d, i) {
    const isTpl = d.family === "template";
    const icon = isTpl ? "🎨" : d.letter ? "✉️" : d.family === "cv" ? "🗂️" : "📄";
    const hist = (d.history || []).slice(0, 3).map(h =>
      `<li>${esc(h.format)} · ${new Date(h.at).toLocaleString()}</li>`).join("");
    return `<article class="rb-doc" style="--i:${i}" data-doc="${d.id}">
      <div class="rb-doc-top"><span class="rb-doc-ic">${icon}</span>
        <div><h4 data-title="${d.id}">${esc(d.name)}</h4>
          <div class="rb-doc-meta">${esc(d.kind || "Document")} · edited ${new Date(d.updated).toLocaleDateString()}</div></div></div>
      <div class="rb-doc-tags"><span>${isTpl ? "Design" : famOf(d).toUpperCase()}</span>
        <span>${isTpl ? esc(tpl(d.template).name) : d.letter ? esc(letterDesign(d.letter.design).name) : esc(tpl(d.template).name)}</span></div>
      <div class="rb-doc-acts">
        <button class="rb-btn rb-btn-primary rb-sm" data-dopen="${d.id}">${isTpl ? "Use design" : "Open"}</button>
        ${isTpl ? "" : `<button class="rb-btn rb-btn-ghost rb-sm" data-ddup="${d.id}">Duplicate</button>`}
        <button class="rb-btn rb-btn-ghost rb-sm" data-dren="${d.id}">Rename</button>
        <button class="rb-btn rb-btn-ghost rb-sm" data-ddel="${d.id}">Delete</button>
      </div>
      ${hist ? `<ul class="rb-hist"><li><b>Downloads</b></li>${hist}</ul>` : ""}
    </article>`;
  }
  function bindDash() {
    $("#rb-gate-form").addEventListener("submit", async e => {
      e.preventDefault();
      const name = $("#rb-acct-name").value.trim(), pass = $("#rb-acct-pass").value;
      const err = $("#rb-gate-err");
      const mode = $("#rb-gate-submit").dataset.mode || "create";
      err.hidden = true;
      if (name.length < 2) { err.textContent = "Please enter your name (at least 2 characters)."; err.hidden = false; return; }
      if (pass.length < 4) { err.textContent = "Password must be at least 4 characters."; err.hidden = false; return; }
      if (mode === "create") {
        if (DB.accounts.some(a => a.name.toLowerCase() === name.toLowerCase())) {
          err.textContent = "That name already has an account here — press Sign in instead."; err.hidden = false; return;
        }
        const salt = uid("s");
        const acct = { id: uid("acct"), name, salt, hash: await hashPass(pass, salt), created: Date.now() };
        DB.accounts.push(acct); DB.active = acct.id;
        DB.docs.forEach(d => { if (d.owner === "guest") d.owner = acct.id; });
        saveDB(true);
        toast("Account created", "Your documents are now linked to this local profile.", "ok");
      } else {
        const acct = DB.accounts.find(a => a.name.toLowerCase() === name.toLowerCase());
        if (!acct) { err.textContent = "No local account with that name on this device."; err.hidden = false; return; }
        const h = await hashPass(pass, acct.salt);
        if (h !== acct.hash) { err.textContent = "Incorrect password."; err.hidden = false; return; }
        DB.active = acct.id; saveDB(true);
        toast("Welcome back", `Signed in as ${acct.name}.`, "ok");
      }
      $("#rb-acct-pass").value = "";
      renderDash();
    });
    $("#rb-gate-login").addEventListener("click", () => {
      const btn = $("#rb-gate-submit");
      const login = btn.dataset.mode !== "login";
      btn.dataset.mode = login ? "login" : "create";
      btn.textContent = login ? "Sign in" : "Create local account";
      $("#rb-gate-login").textContent = login ? "Create an account" : "Sign in";
      $(".rb-gate-card h3").textContent = login ? "Sign in to your documents" : "Keep your documents private";
    });
    $("#rb-logout").addEventListener("click", () => { DB.active = null; saveDB(true); renderDash(); toast("Signed out", "Your documents stay saved on this device.", "info"); });
    $("#rb-dash-tabs").addEventListener("click", e => {
      const b = e.target.closest("[data-dtab]"); if (!b) return;
      dashTab = b.dataset.dtab; renderDash();
    });
    $("#rb-dash-grid").addEventListener("click", async e => {
      const open = e.target.closest("[data-dopen]"), dup = e.target.closest("[data-ddup]"),
        ren = e.target.closest("[data-dren]"), del = e.target.closest("[data-ddel]");
      if (open) {
        const d = DB.docs.find(x => x.id === open.dataset.dopen); if (!d) return;
        if (d.family === "template") {
          if (doc) { doc.template = d.template; doc.theme = clone(d.theme); markSaving(); renderAccordion(); renderPreview(); setView("editor"); toast("Design applied", "Your content is untouched.", "ok"); }
          else { const nd = sampleDoc("Resume", "resume", d.template); nd.theme = clone(d.theme); DB.docs.unshift(nd); saveDB(true); openEditor(nd); }
          return;
        }
        if (d.letter) openLetter(d); else openEditor(d);
      }
      if (dup) {
        const d = DB.docs.find(x => x.id === dup.dataset.ddup); if (!d) return;
        const c = clone(d); c.id = uid("doc"); c.name = d.name + " (copy)"; c.created = c.updated = Date.now(); c.history = [];
        c.owner = DB.active || "guest";
        DB.docs.unshift(c); saveDB(true); renderDash(); toast("Duplicated", "A copy was added to your dashboard.", "ok");
      }
      if (ren) {
        const d = DB.docs.find(x => x.id === ren.dataset.dren); if (!d) return;
        const el = $(`[data-title="${d.id}"]`); if (!el) return;
        const input = document.createElement("input");
        input.type = "text"; input.value = d.name; input.maxLength = 70;
        input.style.cssText = "width:100%;background:var(--surface);border:1px solid var(--accent);border-radius:8px;padding:6px 8px;color:var(--text);font-weight:700";
        el.replaceWith(input); input.focus(); input.select();
        const commit = () => { d.name = input.value.trim().slice(0, 70) || d.name; d.updated = Date.now(); saveDB(true); renderDash(); };
        input.addEventListener("blur", commit);
        input.addEventListener("keydown", ev => { if (ev.key === "Enter") commit(); if (ev.key === "Escape") renderDash(); });
      }
      if (del) {
        const d = DB.docs.find(x => x.id === del.dataset.ddel); if (!d) return;
        const ok = await ask("Delete document?", `"${d.name}" will be permanently removed from this browser. Export it first if you still need a copy.`, "Delete");
        if (!ok) return;
        DB.docs = DB.docs.filter(x => x.id !== d.id); saveDB(true); renderDash();
        toast("Deleted", "The document was removed.", "ok");
      }
    });
    $("#rb-dash-new-resume").addEventListener("click", () => { const d = createDoc("resume", "Professional Resume"); openEditor(d); });
    $("#rb-dash-new-cv").addEventListener("click", () => { const d = createDoc("cv", "Professional CV"); openEditor(d); });
    $("#rb-dash-new-letter").addEventListener("click", () => { const d = createDoc("letter", "General Job Application Letter"); openLetter(d); });
    $("#rb-dash-new-any").addEventListener("click", () => openNewModal("resume"));
  }

  /* ================================================================
     GLOBAL EVENTS
     ================================================================ */
  function bindGlobal() {
    // nav
    document.addEventListener("click", e => {
      const nav = e.target.closest("[data-nav]");
      if (nav) {
        e.preventDefault();
        const v = nav.dataset.nav;
        if (v === "home") { setView("home"); const h = $("#rb-home"); if (h) h.scrollIntoView({ behavior: "smooth" }); }
        else setView(v);
        return;
      }
      const start = e.target.closest("[data-start]");
      if (start) { openNewModal(start.dataset.start === "letter" ? "letter" : "resume"); return; }
      const kind = e.target.closest("[data-kind]");
      if (kind && kind.dataset.fam) {
        const fam = kind.dataset.fam, k = kind.dataset.kind;
        closeModal("#rb-new-modal"); $("#rb-new-fam").hidden = false;
        const d = createDoc(fam, k);
        if (d.letter) openLetter(d); else openEditor(d);
        toast("Document created", `Sample content loaded for "${k}" — replace every word with your own.`, "ok");
        return;
      }
      const famOpen = e.target.closest("[data-fam-open]");
      if (famOpen) { const c = D.CATEGORIES.find(x => x.id === famOpen.dataset.famOpen); if (c) openNewModal(c.kind); return; }
      const prev = e.target.closest("[data-tpl-preview]");
      if (prev) { openTplModal(prev.dataset.tplPreview, tplCtx); return; }
      const use = e.target.closest("[data-tpl-use]");
      if (use) { currentTplId = use.dataset.tplUse; applyTpl(currentTplId); return; }
      const fam = e.target.closest("[data-fam]");
      if (fam && $("#rb-new-modal").contains(fam)) { newFam = fam.dataset.fam; $("#rb-new-fam").hidden = false; renderNewModal(); return; }
      const newsec = e.target.closest("[data-newsec]");
      if (newsec) {
        doc.data.sections.push(newSection(newsec.dataset.newsec));
        closeModal("#rb-sec-modal");
        markSaving(); renderAccordion(); renderSecList(); renderPreview();
        toast("Section added", "It is now in the list — drag it into position.", "ok");
        return;
      }
      // modal closers
      if (e.target.closest("#rb-tpl-modal-close")) closeModal("#rb-tpl-modal");
      if (e.target.closest("#rb-new-close")) { closeModal("#rb-new-modal"); $("#rb-new-fam").hidden = false; }
      if (e.target.closest("#rb-sec-close")) closeModal("#rb-sec-modal");
      if (e.target.closest("#rb-confirm-close") || e.target.closest("#rb-confirm-no")) { closeModal("#rb-confirm"); if (confirmCb) confirmCb(false); confirmCb = null; }
      if (e.target.closest("#rb-confirm-yes")) { closeModal("#rb-confirm"); if (confirmCb) confirmCb(true); confirmCb = null; }
      if (e.target.classList && e.target.classList.contains("rb-modal")) {
        const id = "#" + e.target.id;
        if (id === "#rb-confirm") { if (confirmCb) confirmCb(false); confirmCb = null; }
        closeModal(id);
      }
    });
    // search + filters
    $("#rb-tpl-search").addEventListener("input", e => { tplQuery = e.target.value; renderTemplates(); });
    $("#rb-tpl-filters").addEventListener("click", e => {
      const b = e.target.closest("[data-filter]"); if (!b) return;
      tplFilter = b.dataset.filter;
      $$("#rb-tpl-filters .rb-chip").forEach(x => x.classList.toggle("is-on", x === b));
      renderTemplates();
    });
    // header
    $("#rb-burger").addEventListener("click", () => {
      const m = $("#rb-menu"), open = m.classList.toggle("is-open");
      $("#rb-burger").setAttribute("aria-expanded", String(open));
    });
    $("#rb-new-doc").addEventListener("click", () => openNewModal("resume"));
    $("#rb-theme").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      $("#rb-theme").textContent = next === "light" ? "☀️" : "🌙";
      try { localStorage.setItem("apb:theme", next); } catch (e) {}
    });
    // keyboard
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        if ($("#rb-confirm").hidden && !$("#rb-tpl-modal").hidden) closeModal("#rb-tpl-modal");
        else if (!$("#rb-new-modal").hidden) { closeModal("#rb-new-modal"); $("#rb-new-fam").hidden = false; }
        else if (!$("#rb-sec-modal").hidden) closeModal("#rb-sec-modal");
        else if (!$("#rb-confirm").hidden) { closeModal("#rb-confirm"); if (confirmCb) confirmCb(false); confirmCb = null; }
      }
    });
    window.addEventListener("beforeprint", () => {
      const box = $("#rb-print");
      if (!box.innerHTML && (doc || ldoc)) box.innerHTML = pageFor(doc && view === "editor" ? doc : (ldoc || doc));
      if (box.innerHTML) document.body.classList.add("rb-printing");
    });
    window.addEventListener("afterprint", () => document.body.classList.remove("rb-printing"));
  }

  /* ---- fixed template-modal primary button ---- */
  function bindTplModal() {
    $("#rb-tpl-use").onclick = () => {
      const id = currentTplId;
      closeModal("#rb-tpl-modal");
      setTimeout(() => applyTpl(id), 60);
    };
    $("#rb-tpl-customize").onclick = () => {
      const id = currentTplId;
      closeModal("#rb-tpl-modal");
      setTimeout(() => { applyTpl(id); toast("Customize mode", "Edit anything on the left — the preview updates live.", "info"); }, 60);
    };
  }
  let currentTplId = null;
  function applyTpl(id) {
    if (tplCtx === "apply" && doc) {
      doc.template = id; doc.theme = themeFrom(id);
      tplCtx = "new";
      markSaving(); renderAccordion(); renderPreview(); setView("editor");
      toast("Design applied", `${tpl(id).name} — your content and section order are unchanged.`, "ok");
    } else {
      const d = sampleDoc("Resume", "resume", id);
      DB.docs.unshift(d); saveDB(true); openEditor(d);
      toast("Template loaded", "Every field is editable — nothing is locked.", "ok");
    }
    tplCtx = "new";
  }

  /* ================================================================
     INIT
     ================================================================ */
  function init() {
    try { const t = localStorage.getItem("apb:theme"); if (t) { document.documentElement.setAttribute("data-theme", t); $("#rb-theme").textContent = t === "light" ? "☀️" : "🌙"; } } catch (e) {}
    renderHome();
    bindGlobal(); bindEditor(); bindLetter(); bindDash(); bindTplModal();
    // counters animation
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target, to = +el.dataset.rbCount || 0, t0 = performance.now();
        const step = t => { const p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step); io.unobserve(el);
      });
    }, { threshold: .5 });
    $$("[data-rb-count]").forEach(el => io.observe(el));
    // first visit helper
    if (!localStorage.getItem("apb:rbseen")) {
      localStorage.setItem("apb:rbseen", "1");
      setTimeout(() => toast("Welcome!", "Pick a design or start a resume — everything saves in this browser.", "info"), 1400);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
