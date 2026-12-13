/* ============================================================================
   QUIZ · FLASHCARD & EXAM PREP PLATFORM — quiz-app.js
   UI layer: router, home, subject wizard, quiz runner, results, review,
   flashcards, mock exams, student dashboard, administrator panel.
   ========================================================================== */
(function () {
  "use strict";
  const QE = window.QE, Q = window.QZ;
  const $ = QE.$, $$ = QE.$$, esc = QE.esc, shuffle = QE.shuffle;

  /* ==========================================================================
     TOASTS + MODAL
     ======================================================================= */
  function toast(title, msg, kind) {
    const wrap = $("#qz-toasts");
    const el = document.createElement("div");
    el.className = "qz-toast " + (kind || "");
    el.innerHTML = "<b>" + esc(title) + "</b>" + (msg ? "<span>" + esc(msg) + "</span>" : "");
    wrap.appendChild(el);
    setTimeout(() => { el.classList.add("is-out"); setTimeout(() => el.remove(), 420); }, 3400);
  }
  let modalOnOk = null;
  function openModal(title, bodyHTML, footHTML, onOk) {
    $("#qz-modal-title").textContent = title;
    $("#qz-modal-body").innerHTML = bodyHTML;
    $("#qz-modal-foot").innerHTML = footHTML || "";
    $("#qz-modal").hidden = false;
    document.body.classList.add("qz-lock");
    modalOnOk = onOk || null;
    const first = $("#qz-modal-body input, #qz-modal-body select, #qz-modal-foot .qz-btn-primary");
    if (first) setTimeout(() => first.focus(), 60);
  }
  function closeModal() { $("#qz-modal").hidden = true; document.body.classList.remove("qz-lock"); modalOnOk = null; }
  $("#qz-modal-x").addEventListener("click", closeModal);
  $("#qz-modal").addEventListener("click", e => { if (e.target.id === "qz-modal") closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#qz-modal").hidden) closeModal(); });

  /* ==========================================================================
     ROUTER
     ======================================================================= */
  let current = "home";
  const views = { home: "view-home", subjects: "view-subjects", subject: "view-subject", quiz: "view-quiz", result: "view-result", review: "view-review", flash: "view-flash", mocks: "view-mocks", dash: "view-dash", admin: "view-admin" };
  function showView(name) {
    if (!views[name]) name = "home";
    if (current === "quiz" && name !== "quiz") clearInterval(timerId);
    current = name;
    Object.keys(views).forEach(k => { const el = document.getElementById(views[k]); if (el) el.hidden = (k !== name); });
    $$("#qz-menu a").forEach(a => a.classList.toggle("is-on", a.dataset.go === name || (name === "subject" && a.dataset.go === "subjects")));
    $("#qz-menu").classList.remove("is-open");
    $("#qz-burger").setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    setupReveal();
    if (name === "home") animateCounters();
    if (name === "dash") renderDash();
    if (name === "admin") renderAdmin();
  }
  document.addEventListener("click", e => {
    const go = e.target.closest("[data-go]");
    if (go) { e.preventDefault(); showView(go.dataset.go); return; }
    const sc = e.target.closest("[data-scroll]");
    if (sc) { e.preventDefault(); const t = document.getElementById(sc.dataset.scroll); if (t) t.scrollIntoView({ behavior: "smooth" }); return; }
    const quick = e.target.closest("[data-quick]");
    if (quick) { e.preventDefault(); if (quick.dataset.quick === "quiz") { showView("subjects"); toast("Pick a subject", "Choose any subject to start a practice quiz."); } return; }
  });
  $("#qz-burger").addEventListener("click", () => {
    const m = $("#qz-menu"), open = m.classList.toggle("is-open");
    $("#qz-burger").setAttribute("aria-expanded", String(open));
  });

  /* theme */
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    $("#qz-theme").textContent = t === "light" ? "☀️" : "🌙";
    QE.save(QE.K.theme, t);
  }
  $("#qz-theme").addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light"));

  /* ==========================================================================
     REVEAL ANIMATIONS + COUNTERS
     ======================================================================= */
  let io = null;
  function setupReveal() {
    if (!io) {
      io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add("in", "in-view"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    $$(".reveal:not(.in), .qz-cats .qz-cat:not(.in-view), .qz-subjects .qz-subject:not(.in-view), .qz-prep .qz-prep-card:not(.in-view), .qz-steps li:not(.in-view), .qz-mocks .qz-mock:not(.in-view), .qz-stat:not(.in-view), .qz-tile:not(.in-view), .qz-ach-i:not(.in-view)")
      .forEach((el, i) => { if (!el.style.getPropertyValue("--i")) el.style.setProperty("--i", i % 10); io.observe(el); });
  }
  function animateCounters() {
    const map = {
      subjects: Q.SUBJECTS.length,
      questions: (Q.QUESTIONS || []).length,
      cards: (Q.FLASHCARDS || []).length,
      categories: Q.CATEGORIES.length
    };
    $$("[data-count]").forEach(el => {
      const target = map[el.dataset.count] || 0;
      const dur = 1400; const t0 = performance.now();
      function step(t) {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString();
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ==========================================================================
     HOME
     ======================================================================= */
  function subjStats(subId) {
    return { q: QE.questionCount(subId), f: QE.flashCount(subId) };
  }
  function renderHome() {
    // categories
    $("#qz-cat-grid").innerHTML = Q.CATEGORIES.map(c => {
      const subs = Q.SUBJECTS.filter(s => s.cat === c.id);
      const withQ = subs.filter(s => QE.questionCount(s.id) > 0).length;
      const pct = subs.length ? Math.round((withQ / subs.length) * 100) : 0;
      return '<article class="qz-cat" data-cat="' + c.id + '" style="--cc:' + c.color + '" tabindex="0" role="button">' +
        '<span class="qz-cat-ic">' + c.icon + '</span>' +
        '<h3>' + esc(c.title) + '</h3><p>' + esc(c.blurb) + '</p>' +
        '<div class="qz-cat-meta"><span><b>' + subs.length + '</b> subjects</span><span><b>' + withQ + '</b> with questions</span></div>' +
        '<div class="qz-bar"><i style="width:0%" data-w="' + pct + '"></i></div></article>';
    }).join("");
    // popular subjects (by question count)
    const pop = Q.SUBJECTS.map(s => ({ s, n: QE.questionCount(s.id) })).sort((a, b) => b.n - a.n).slice(0, 9);
    $("#qz-popular").innerHTML = pop.map(({ s, n }) => subjectCard(s, n)).join("");
    // prep zones
    $("#qz-prep").innerHTML = Q.PREP.map(p =>
      '<article class="qz-prep-card" data-prep="' + p.id + '" style="--pc:' + p.color + '" tabindex="0" role="button">' +
      '<span class="ic">' + p.icon + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.focus) + '</p>' +
      '<div class="qz-go">Open preparation zone →</div></article>').join("");
    // animate bars
    setTimeout(() => $$("#qz-cat-grid .qz-bar i").forEach(i => i.style.width = i.dataset.w + "%"), 350);
  }
  function subjectCard(s, n) {
    const c = QE.catOf(s.cat);
    const st = subjStats(s.id);
    return '<article class="qz-subject" data-subject="' + s.id + '" style="--cc:' + c.color + '" tabindex="0" role="button">' +
      '<span class="qz-sub-ic">' + s.icon + '</span>' +
      '<div class="qz-sub-body"><h4>' + esc(s.name) + '</h4><p>' + esc(s.blurb) + '</p>' +
      '<div class="qz-sub-tags">' +
      '<span class="qz-tag qz-n">' + st.q + ' questions</span>' +
      (st.f ? '<span class="qz-tag">' + st.f + ' cards</span>' : '') +
      '<span class="qz-tag' + (st.q ? '' : ' qz-zero') + '">' + esc(c.title) + '</span>' +
      '</div></div></article>';
  }
  document.addEventListener("click", e => {
    const cat = e.target.closest("[data-cat]");
    if (cat) { activeCat = cat.dataset.cat; showView("subjects"); renderSubjects(); return; }
    const prep = e.target.closest("[data-prep]");
    if (prep) {
      const p = Q.PREP.find(x => x.id === prep.dataset.prep);
      if (p) { activeCat = "competitive"; showView("subjects"); renderSubjects(); toast(p.title, "Pick a subject below to open its practice zone."); }
      return;
    }
    const sub = e.target.closest("[data-subject]");
    if (sub) { openSubject(sub.dataset.subject); return; }
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const el = e.target.closest("[data-cat],[data-subject],[data-prep]");
    if (el) { e.preventDefault(); el.click(); }
  });

  /* ==========================================================================
     SUBJECTS GRID
     ======================================================================= */
  let activeCat = "all", searchQ = "";
  function renderSubjects() {
    // chips
    $("#qz-cat-chips").innerHTML = ['<button class="qz-chip' + (activeCat === "all" ? " is-on" : "") + '" data-chip="all">All subjects</button>']
      .concat(Q.CATEGORIES.map(c => '<button class="qz-chip' + (activeCat === c.id ? " is-on" : "") + '" data-chip="' + c.id + '">' + c.icon + " " + esc(c.title) + "</button>")).join("");
    const all = QE.subjects();
    const list = all.filter(s =>
      (activeCat === "all" || s.cat === activeCat) &&
      (!searchQ || (s.name + " " + s.blurb).toLowerCase().includes(searchQ)));
    $("#qz-subject-grid").innerHTML = list.map(s => subjectCard(s, QE.questionCount(s.id))).join("");
    $("#qz-subject-empty").hidden = list.length > 0;
    $("#qz-subj-title").textContent = activeCat === "all" ? "Choose a subject" : QE.catOf(activeCat).title + " subjects";
    $("#qz-subj-sub").textContent = list.length + " subject" + (list.length === 1 ? "" : "s") + " available · click any subject to open its dashboard.";
    setupReveal();
  }
  document.addEventListener("click", e => {
    const chip = e.target.closest("[data-chip]");
    if (chip) { activeCat = chip.dataset.chip; renderSubjects(); }
  });
  $("#qz-search").addEventListener("input", e => { searchQ = e.target.value.trim().toLowerCase(); renderSubjects(); });
  $("#qz-clear-search").addEventListener("click", () => { searchQ = ""; activeCat = "all"; $("#qz-search").value = ""; renderSubjects(); });

  /* ==========================================================================
     SUBJECT SETUP WIZARD
     ======================================================================= */
  let wiz = null;
  function openSubject(subId) {
    const s = QE.subject(subId);
    if (!s) return;
    const c = QE.catOf(s.cat);
    wiz = { sub: subId, level: null, ch: [], mode: null, count: 10, diff: "mixed" };
    const st = subjStats(subId);
    $("#qz-subj-head").style.setProperty("--cc", c.color);
    $("#qz-subj-head").innerHTML =
      '<span class="ic">' + s.icon + '</span>' +
      '<div><h1>' + esc(s.name) + '</h1><p>' + esc(s.blurb) + '</p></div>' +
      '<div class="qz-ctx"><b>' + st.q + '</b>questions<br>' + st.f + ' flashcards</div>';
    // wizard steps
    $$("#qz-wizard-steps li").forEach((li, i) => { li.classList.toggle("is-on", i === 0); li.classList.remove("is-done"); });
    $$(".qz-step").forEach((p, i) => p.hidden = i !== 0);
    // levels
    $("#qz-levels").innerHTML = Q.LEVELS.map(([id, name]) =>
      '<button class="qz-level" data-level="' + id + '">' + esc(name) +
      '<small>' + (id === "custom" ? "any chapter mix" : "syllabus level") + '</small></button>').join("");
    showView("subject");
  }
  function goStep(n) {
    $$(".qz-step").forEach((p, i) => p.hidden = (i + 1) !== n);
    $$("#qz-wizard-steps li").forEach((li, i) => {
      li.classList.toggle("is-on", i + 1 === n);
      li.classList.toggle("is-done", i + 1 < n);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  document.addEventListener("click", e => {
    const lv = e.target.closest("[data-level]");
    if (lv && wiz) {
      wiz.level = lv.dataset.level;
      $$("#qz-levels .qz-level").forEach(b => b.classList.toggle("is-on", b === lv));
      renderChapters();
      setTimeout(() => goStep(2), 260);
      return;
    }
    const ch = e.target.closest("[data-ch]");
    if (ch && wiz) {
      const id = ch.dataset.ch;
      const i = wiz.ch.indexOf(id);
      if (i >= 0) wiz.ch.splice(i, 1); else wiz.ch.push(id);
      ch.classList.toggle("is-on", i < 0);
      updateReady();
      return;
    }
    const md = e.target.closest("[data-mode]");
    if (md && wiz) {
      wiz.mode = md.dataset.mode;
      $$("#qz-modes .qz-mode").forEach(b => b.classList.toggle("is-on", b === md));
      updateReady();
      return;
    }
    const ct = e.target.closest("[data-count]");
    if (ct && wiz) {
      if (ct.dataset.count === "custom") {
        $("#qz-custom-wrap").hidden = false;
        wiz.count = clamp(parseInt($("#qz-custom").value, 10) || 12, 1, 200);
      } else {
        $("#qz-custom-wrap").hidden = true;
        wiz.count = parseInt(ct.dataset.count, 10);
      }
      $$("#qz-counts .qz-count").forEach(b => b.classList.toggle("is-on", b === ct));
      updateReady();
      return;
    }
    const df = e.target.closest("[data-diff]");
    if (df && wiz) {
      wiz.diff = df.dataset.diff;
      $$("#qz-diffs .qz-diff").forEach(b => b.classList.toggle("is-on", b === df));
      updateReady();
    }
  });
  function renderChapters() {
    const s = QE.subject(wiz.sub);
    const list = QE.chaptersFor(wiz.sub, wiz.level);
    const fallback = Q.usesDefaultChapters(s, wiz.level);
    $("#qz-level-note").textContent = fallback
      ? "Showing the full chapter list for " + Q.levelName(wiz.level) + " — this subject uses one common syllabus across levels."
      : list.length + " chapter" + (list.length === 1 ? "" : "s") + " available for " + Q.levelName(wiz.level) + ". Select one or many.";
    wiz.ch = [];
    $("#qz-chapters").innerHTML = list.map(c =>
      '<button class="qz-chapter" data-ch="' + c.id + '"><i>✓</i>' + esc(c.name) + '</button>').join("") ||
      '<p class="qz-hint">No chapters defined — all questions of this subject will be used.</p>';
    updateReady();
  }
  $("#qz-ch-all").addEventListener("click", () => { if (!wiz) return; wiz.ch = QE.chaptersFor(wiz.sub, wiz.level).map(c => c.id); $$("#qz-chapters .qz-chapter").forEach(b => b.classList.add("is-on")); updateReady(); });
  $("#qz-ch-none").addEventListener("click", () => { if (!wiz) return; wiz.ch = []; $$("#qz-chapters .qz-chapter").forEach(b => b.classList.remove("is-on")); updateReady(); });
  $("#qz-custom").addEventListener("input", e => { if (wiz) { wiz.count = QE.clamp(parseInt(e.target.value, 10) || 1, 1, 200); updateReady(); } });

  function renderModes() {
    const s = QE.subject(wiz.sub);
    const modes = Q.modesFor(s);
    $("#qz-modes").innerHTML = modes.map(id => {
      const m = Q.MODES[id];
      const label = id === "both" ? (m.short === "Both" && s.modes.includes("formula") ? "Formula + Theory (Mixed)" : m.label) : m.label;
      const blurb = id === "both"
        ? (s.modes.includes("formula") ? "A balanced mix of numerical/formula questions and conceptual theory questions." : "A balanced mix of concept and theory questions.")
        : m.blurb;
      return '<button class="qz-mode" data-mode="' + id + '"><span class="ic">' + m.icon + '</span>' +
        '<h4>' + esc(label) + '</h4><p>' + esc(blurb) + '</p></button>';
    }).join("");
    wiz.mode = modes[0];
    $$("#qz-modes .qz-mode")[0].classList.add("is-on");
  }
  function renderCounts() {
    $("#qz-counts").innerHTML = Q.COUNTS.map(n =>
      '<button class="qz-count' + (n === 10 ? " is-on" : "") + '" data-count="' + n + '">' + n + '<small>questions</small></button>').join("") +
      '<button class="qz-count" data-count="custom">Custom<small>1–200</small></button>';
    $("#qz-diffs").innerHTML = Q.DIFFS.map(([id, name, ic]) =>
      '<button class="qz-diff' + (id === "mixed" ? " is-on" : "") + '" data-diff="' + id + '"><span>' + ic + '</span>' + esc(name) + '</button>').join("");
    wiz.count = 10; wiz.diff = "mixed";
    $("#qz-custom-wrap").hidden = true;
    updateReady();
  }
  function updateReady() {
    if (!wiz) return;
    const pool = QE.pickQuestions({ sub: wiz.sub, level: wiz.level, mode: wiz.mode, count: 999, diff: wiz.diff, ch: wiz.ch });
    const avail = pool.list.length;
    const willGet = Math.min(wiz.count, avail);
    $("#qz-ready").innerHTML =
      '<b>' + esc(QE.subject(wiz.sub).name) + '</b> · ' + esc(Q.levelName(wiz.level || "custom")) +
      ' · <b>' + (wiz.ch.length ? wiz.ch.length + " chapter" + (wiz.ch.length === 1 ? "" : "s") : "all chapters") + '</b>' +
      ' · ' + esc((Q.MODES[wiz.mode] || {}).label || wiz.mode) +
      ' · <b>' + willGet + '</b> of ' + wiz.count + ' questions · ' + esc((Q.DIFFS.find(d => d[0] === wiz.diff) || [, "Mixed"])[1]) +
      (avail < wiz.count ? '<br><span style="color:var(--warn)">Only ' + avail + ' questions match this selection — the quiz will use all of them.</span>' : '');
    $("#qz-start").disabled = willGet === 0;
    $("#qz-start").style.opacity = willGet === 0 ? .55 : 1;
  }
  // step navigation buttons injected into ready area
  $("#qz-wizard-steps").addEventListener("click", e => {
    const li = e.target.closest("li"); if (!li || !wiz) return;
    const n = parseInt(li.dataset.step, 10);
    if (n === 2 && !wiz.level) { toast("Choose a class first", "Select your class / level to continue."); return; }
    if (n === 3 && !wiz.level) { toast("Choose a class first", "Select your class / level to continue."); return; }
    if (n === 4 && !wiz.mode) { toast("Choose a mode first", "Pick formula, theory or both."); return; }
    if (n === 2) renderChapters();
    if (n === 3) renderModes();
    if (n === 4) renderCounts();
    goStep(n);
  });
  // auto-advance from chapters -> modes via a Next button (created dynamically)
  const nextBtn = document.createElement("button");
  nextBtn.className = "qz-btn qz-btn-primary qz-lg";
  nextBtn.textContent = "Continue to learning mode →";
  nextBtn.style.marginTop = "22px";
  nextBtn.addEventListener("click", () => { if (!wiz) return; if (!wiz.ch.length) toast("No chapter selected", "Select at least one chapter, or use Clear/Select all.", "warn"); renderModes(); goStep(3); });
  $('[data-panel="2"]').appendChild(nextBtn);
  const nextBtn2 = document.createElement("button");
  nextBtn2.className = "qz-btn qz-btn-primary qz-lg";
  nextBtn2.textContent = "Continue to question setup →";
  nextBtn2.style.marginTop = "22px";
  nextBtn2.addEventListener("click", () => { renderCounts(); goStep(4); });
  $('[data-panel="3"]').appendChild(nextBtn2);

  $("#qz-start").addEventListener("click", () => {
    if (!wiz) return;
    const sess = QE.startQuiz({ sub: wiz.sub, level: wiz.level || "custom", mode: wiz.mode, count: wiz.count, diff: wiz.diff, ch: wiz.ch, title: QE.subject(wiz.sub).name + " · " + Q.levelName(wiz.level || "custom") });
    if (!sess) { toast("No questions", "No questions match this selection. Try another chapter or difficulty.", "err"); return; }
    if (sess.relaxed) toast("Adjusted selection", "Some filters were relaxed to fill the quiz.", "warn");
    startRunner();
  });

  /* ==========================================================================
     QUIZ RUNNER (also used for mock exams)
     ======================================================================= */
  let timerId = null;
  function startRunner() {
    const s = QE.getSession();
    if (!s) return;
    QE.markSeen();
    showView("quiz");
    $("#qz-qcount").textContent = "1 / " + s.list.length;
    $("#qz-flag").textContent = "⚑ Mark for review";
    renderPalette();
    renderQuestion(false);
    updateProgress();
    clearInterval(timerId);
    if (s.kind === "mock") {
      $("#qz-timer").textContent = "⏱ " + fmt(s.remaining);
      timerId = setInterval(() => {
        s.remaining--;
        $("#qz-timer").textContent = "⏱ " + fmt(s.remaining);
        $("#qz-timer").classList.toggle("is-low", s.remaining <= 30);
        if (s.remaining <= 0) { clearInterval(timerId); toast("Time over", "Your examination was submitted automatically.", "warn"); submitQuiz(true); }
      }, 1000);
    } else {
      const t0 = Date.now();
      timerId = setInterval(() => {
        const el = Math.floor((Date.now() - t0) / 1000);
        $("#qz-timer").textContent = "⏱ " + fmt(el);
      }, 1000);
    }
  }
  function fmt(sec) {
    sec = Math.max(0, sec);
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h ? String(h).padStart(2, "0") + ":" : "") + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }
  function updateProgress() {
    const s = QE.getSession(); if (!s) return;
    $("#qz-progress-bar").style.width = Math.round(((s.idx + 1) / s.list.length) * 100) + "%";
    $("#qz-qcount").textContent = (s.idx + 1) + " / " + s.list.length;
    const correct = s.list.filter((q, i) => s.checked[i] && QE.checkAnswer(q, s.answers[i])).length;
    $("#qz-score").textContent = correct + " ✓";
    $("#qz-prev").disabled = s.idx === 0;
    $("#qz-next").textContent = s.idx === s.list.length - 1 ? "Finish" : "Next ›";
    $("#qz-flag").textContent = s.flags[s.idx] ? "⚑ Unmark review" : "⚑ Mark for review";
  }
  function renderPalette() {
    const s = QE.getSession(); if (!s) return;
    $("#qz-palette").innerHTML = s.list.map((q, i) => {
      let cls = "";
      if (i === s.idx) cls = "cur";
      else if (s.checked[i]) cls = QE.checkAnswer(q, s.answers[i]) ? "ok" : "no";
      return '<button class="qz-pb ' + cls + (s.flags[i] ? " fl" : "") + '" data-pb="' + i + '">' + (i + 1) + "</button>";
    }).join("");
  }
  $("#qz-palette").addEventListener("click", e => {
    const b = e.target.closest("[data-pb]"); if (!b) return;
    const s = QE.getSession(); if (!s) return;
    const prev = s.idx; s.idx = parseInt(b.dataset.pb, 10);
    renderQuestion(s.idx < prev); updateProgress(); renderPalette();
  });

  function renderQuestion(back) {
    const s = QE.getSession(); if (!s) return;
    const q = s.list[s.idx];
    const i = s.idx;
    const locked = s.checked[i];
    const sub = QE.subject(q.sub);
    const card = $("#qz-qcard");
    card.classList.toggle("is-prev", !!back);
    card.style.animation = "none"; void card.offsetWidth; card.style.animation = "";

    let body = "";
    if (q.type === "mcq" || q.type === "tf") {
      body = '<div class="qz-opts">' + q.o.map((opt, k) => {
        let cls = "";
        if (locked) {
          if (k === q.a) cls = "is-correct";
          else if (Number(s.answers[i]) === k) cls = "is-wrong";
        }
        const mark = locked ? (k === q.a ? "✓" : (Number(s.answers[i]) === k ? "✗" : "")) : "";
        return '<button class="qz-opt ' + cls + '" data-opt="' + k + '"' + (locked ? " disabled" : "") + '>' +
          '<span class="key">' + "ABCD"[k] + '</span><span>' + esc(opt) + '</span><span class="mark">' + mark + '</span></button>';
      }).join("") + "</div>";
    } else if (q.type === "fill" || q.type === "num") {
      const val = s.answers[i] == null ? "" : s.answers[i];
      body = '<div class="qz-input-row">' +
        '<input class="qz-input' + (locked ? (QE.checkAnswer(q, val) ? " is-correct" : " is-wrong") : "") + '" id="qz-fill" type="text" ' +
        'placeholder="' + (q.type === "num" ? "Enter your answer" : "Type the answer") + '" value="' + esc(val) + '"' + (locked ? " disabled" : "") + '>' +
        (q.u ? '<span class="qz-unit">' + esc(q.u) + '</span>' : '') +
        (locked ? "" : '<button class="qz-btn qz-btn-primary" id="qz-fill-submit">Submit Answer</button>') +
        '</div>';
    } else if (q.type === "match") {
      const chosen = Array.isArray(s.answers[i]) ? s.answers[i] : q.pairs.map(() => "");
      body = '<div class="qz-match">' + q.pairs.map((p, r) =>
        '<div class="qz-match-row' + (locked ? (chosen[r] === p.r ? " is-ok" : " is-no") : "") + '">' +
        '<span>' + esc(p.l) + '</span><span>→</span>' +
        '<select data-match="' + r + '"' + (locked ? " disabled" : "") + '><option value="">Choose…</option>' +
        q.o.map(o => '<option' + (chosen[r] === o ? " selected" : "") + '>' + esc(o) + '</option>').join("") +
        '</select></div>').join("") + "</div>" +
        (locked ? "" : '<div style="margin-top:14px"><button class="qz-btn qz-btn-primary" id="qz-fill-submit">Submit Answer</button></div>');
    }

    let feedback = "";
    if (locked) {
      const ok = QE.checkAnswer(q, s.answers[i]);
      feedback = '<div class="qz-feedback ' + (ok ? "ok" : "no") + '">' +
        '<h4><span class="ico">' + (ok ? "✓" : "✗") + '</span>' + (ok ? "Correct Answer! Well Done!" : "Incorrect Answer!") + '</h4>' +
        (!ok ? '<p class="qz-correct-line">Correct answer: <b>' + esc(QE.correctText(q)) + '</b></p>' : '') +
        (q.e ? '<p>' + esc(q.e) + '</p>' : '') +
        '</div>';
    }

    card.innerHTML =
      '<div class="qz-qtop">' +
      '<span class="qz-badge">' + esc((Q.MODES[q.mode] || {}).short || q.mode) + '</span>' +
      '<span class="qz-badge b-diff-' + esc(q.diff) + '">' + esc(q.diff) + '</span>' +
      '<span class="qz-badge">' + esc(sub ? sub.name : q.sub) + '</span>' +
      '<span class="qz-qnum">Question ' + (i + 1) + ' of ' + s.list.length + '</span>' +
      '</div>' +
      '<div class="qz-qtext">' + esc(q.q) + '</div>' + body + feedback;
    if (q.type === "fill" || q.type === "num" || q.type === "match") {
      const btn = $("#qz-fill-submit");
      if (btn) btn.addEventListener("click", submitTyped);
      const inp = $("#qz-fill");
      if (inp) inp.addEventListener("keydown", ev => { if (ev.key === "Enter") submitTyped(); });
    }
  }
  function submitTyped() {
    const s = QE.getSession(); if (!s) return;
    const i = s.idx, q = s.list[i];
    if (s.checked[i]) return;
    let ans;
    if (q.type === "match") {
      ans = $$("[data-match]").map(sel => sel.value);
      if (ans.some(v => !v)) { toast("Complete all pairs", "Choose a match for every row.", "warn"); return; }
    } else {
      const inp = $("#qz-fill");
      ans = inp ? inp.value.trim() : "";
      if (!ans) { toast("Enter an answer", "Type your answer before submitting.", "warn"); return; }
    }
    s.answers[i] = ans; s.checked[i] = true;
    renderQuestion(false); renderPalette(); updateProgress();
    QE.saveResume();
  }
  $("#qz-qcard").addEventListener("click", e => {
    const opt = e.target.closest("[data-opt]");
    if (!opt) return;
    const s = QE.getSession(); if (!s) return;
    const i = s.idx;
    if (s.checked[i]) return;
    s.answers[i] = parseInt(opt.dataset.opt, 10);
    s.checked[i] = true;
    renderQuestion(false); renderPalette(); updateProgress();
    QE.saveResume();
  });
  $("#qz-prev").addEventListener("click", () => {
    const s = QE.getSession(); if (!s || s.idx === 0) return;
    s.idx--; renderQuestion(true); renderPalette(); updateProgress();
  });
  $("#qz-next").addEventListener("click", () => {
    const s = QE.getSession(); if (!s) return;
    if (s.idx < s.list.length - 1) { s.idx++; renderQuestion(false); renderPalette(); updateProgress(); }
    else submitQuiz(false);
  });
  $("#qz-flag").addEventListener("click", () => {
    const s = QE.getSession(); if (!s) return;
    s.flags[s.idx] = !s.flags[s.idx];
    renderPalette(); updateProgress();
    toast(s.flags[s.idx] ? "Marked for review" : "Unmarked", "", "ok");
  });
  $("#qz-quit").addEventListener("click", () => {
    const s = QE.getSession(); if (!s) return;
    if (s.kind === "quiz") QE.saveResume();
    clearInterval(timerId);
    QE.endSession();
    toast("Quiz paused", "Your progress was saved — continue any time from the dashboard.", "warn");
    showView("subjects");
  });
  function submitQuiz(auto) {
    const s = QE.getSession(); if (!s) return;
    if (auto) { doSubmit(); return; }
    const unanswered = s.answers.filter((a, i) => !s.checked[i]).length;
    openModal("Submit quiz?",
      "<p style='color:var(--muted)'>You answered <b style='color:var(--text)'>" + (s.list.length - unanswered) + "</b> of <b style='color:var(--text)'>" + s.list.length + "</b> questions." +
      (unanswered ? "<br><b style='color:var(--warn)'>" + unanswered + " question(s) are unanswered</b> and will be marked as skipped." : "") + "</p>",
      '<button class="qz-btn qz-btn-ghost" id="m-cancel">Keep working</button><button class="qz-btn qz-btn-primary" id="m-ok">Submit Quiz</button>');
    $("#m-cancel").addEventListener("click", closeModal);
    $("#m-ok").addEventListener("click", () => { closeModal(); doSubmit(); });
  }
  function doSubmit() {
    clearInterval(timerId);
    const attempt = QE.finishQuiz();
    if (!attempt) return;
    renderResult(attempt);
    showView("result");
  }
  $("#qz-submit").addEventListener("click", () => submitQuiz(false));

  /* ==========================================================================
     RESULT
     ======================================================================= */
  let lastAttempt = null;
  function renderResult(a) {
    lastAttempt = a;
    const donutC = 440;
    const byChapter = {};
    (a.detail || []).forEach(d => {
      const q = QE.questions().find(x => x.id === d.id); if (!q) return;
      byChapter[q.ch] = byChapter[q.ch] || { ok: 0, no: 0 };
      d.ok ? byChapter[q.ch].ok++ : byChapter[q.ch].no++;
    });
    const chapRows = Object.keys(byChapter).slice(0, 8).map(ch => {
      const v = byChapter[ch], t = v.ok + v.no, p = t ? Math.round((v.ok / t) * 100) : 0;
      const name = (QE.subject(a.sub) || {}).ch && QE.subject(a.sub).ch[ch] ? QE.subject(a.sub).ch[ch] : ch;
      return '<div class="qz-hb"><span>' + esc(name) + '</span><div class="tr"><i data-w="' + p + '" style="background:linear-gradient(90deg,#4f8cff,#22c55e)"></i></div><span class="pc">' + p + '%</span></div>';
    }).join("");
    $("#qz-result-in").innerHTML =
      '<div class="qz-result-hero">' +
      '<div><h1>' + esc(a.title) + '</h1>' +
      '<p>' + esc(Q.levelName(a.level)) + ' · ' + esc((Q.MODES[a.mode] || {}).label || "Mixed mode") + ' · ' +
      esc((Q.DIFFS.find(d => d[0] === a.diff) || [, "Mixed"])[1]) + ' · completed in ' + fmt(a.seconds) + '</p></div>' +
      '<div class="qz-donut"><svg viewBox="0 0 160 160" aria-hidden="true">' +
      '<circle class="track" cx="80" cy="80" r="70"></circle>' +
      '<circle class="val" cx="80" cy="80" r="70" stroke-dasharray="' + donutC + '" stroke-dashoffset="' + donutC + '" data-off="' + (donutC - donutC * a.pct / 100) + '"></circle>' +
      '</svg><div class="pct"><span>' + a.pct + '%<small>score</small></span></div></div></div>' +

      '<div class="qz-res-msg"><span class="em">' + a.levelIcon + '</span><span>' + esc(a.levelName) + '</span></div>' +

      '<div class="qz-stats">' +
      stat(a.total, "Total Questions") + stat(a.correct, "Correct", "qz-good") + stat(a.wrong, "Wrong", "qz-bad") +
      stat(a.skipped, "Unanswered") + stat(a.marks, "Total Marks") + stat(a.pct + "%", "Percentage") +
      stat(a.accuracy + "%", "Accuracy") + stat(fmt(a.seconds), "Time Taken") +
      stat(a.detail.filter(d => d.ok).length + "/" + a.total, "Performance") +
      '</div>' +

      '<div class="qz-chart"><h3>Performance chart</h3><div class="qz-hbars">' +
      bar("Correct answers", a.correct, a.total, "#22c55e") +
      bar("Wrong answers", a.wrong, a.total, "#ef4444") +
      bar("Unanswered", a.skipped, a.total, "#f59e0b") +
      chapRows + '</div></div>' +

      '<div class="qz-res-acts">' +
      '<button class="qz-btn qz-btn-primary" id="r-review">🔍 Review All Answers</button>' +
      '<button class="qz-btn qz-btn-ghost" id="r-retry">🔁 Retry Wrong Questions</button>' +
      '<button class="qz-btn qz-btn-ghost" id="r-retake">♻️ Retake Quiz</button>' +
      '<button class="qz-btn qz-btn-ghost" id="r-similar">🎯 Practice Similar Questions</button>' +
      '<button class="qz-btn qz-btn-ghost" id="r-download">⬇️ Download Result</button>' +
      '<button class="qz-btn qz-btn-ghost" id="r-dash">🏠 Back to Dashboard</button>' +
      '</div>';

    setTimeout(() => { const c = $("#qz-result-in .qz-donut .val"); if (c) c.style.strokeDashoffset = c.dataset.off; }, 120);
    setTimeout(() => $$("#qz-result-in .qz-hb .tr i").forEach(i => i.style.width = i.dataset.w + "%"), 200);

    $("#r-review").addEventListener("click", () => { renderReview(a); showView("review"); });
    $("#r-retry").addEventListener("click", () => {
      const wrongIds = (a.detail || []).filter(d => !d.ok && d.answered).map(d => d.id);
      if (!wrongIds.length) { toast("Nothing to retry", "You answered every question correctly!", "ok"); return; }
      const sess = QE.startQuiz({ ids: wrongIds, title: "Retry Wrong Questions", sub: a.sub, level: a.level, mode: a.mode, diff: a.diff });
      startRunner();
    });
    $("#r-retake").addEventListener("click", () => retake(a, false));
    $("#r-similar").addEventListener("click", () => retake(a, true));
    $("#r-download").addEventListener("click", () => downloadResult(a));
    $("#r-dash").addEventListener("click", () => showView("dash"));
    function retake(a, similar) {
      const sess = QE.startQuiz({ sub: a.sub, level: a.level, mode: a.mode, count: a.total, diff: a.diff, title: a.title });
      if (!sess) { toast("No questions", "The bank has no more questions for this selection.", "err"); return; }
      startRunner();
    }
  }
  function stat(v, label, cls) { return '<div class="qz-stat ' + (cls || "") + '"><b>' + esc(String(v)) + '</b><span>' + esc(label) + "</span></div>"; }
  function bar(label, v, total, color) {
    const p = total ? Math.round((v / total) * 100) : 0;
    return '<div class="qz-hb"><span>' + esc(label) + '</span><div class="tr"><i data-w="' + p + '" style="background:' + color + '"></i></div><span class="pc">' + p + "%</span></div>";
  }
  function downloadResult(a) {
    let area = document.getElementById("qz-printarea");
    if (!area) { area = document.createElement("div"); area.id = "qz-printarea"; document.body.appendChild(area); }
    area.innerHTML = "<h2>Quiz Result — " + esc(a.title) + "</h2>" +
      "<p><b>Score:</b> " + a.pct + "% (" + a.correct + "/" + a.total + ") · <b>Accuracy:</b> " + a.accuracy + "% · <b>Time:</b> " + fmt(a.seconds) + "</p>" +
      "<p><b>Correct:</b> " + a.correct + " · <b>Wrong:</b> " + a.wrong + " · <b>Unanswered:</b> " + a.skipped + " · <b>Marks:</b> " + a.marks + "</p>" +
      "<p><b>Performance:</b> " + esc(a.levelName) + "</p>" +
      "<p style='color:#666'>Generated by ExamPrep Studio · " + new Date(a.at).toLocaleString() + "</p>";
    document.body.classList.add("qz-printing");
    setTimeout(() => { window.print(); document.body.classList.remove("qz-printing"); }, 60);
    toast("Download ready", "Use “Save as PDF” in the print dialog.", "ok");
  }

  /* ==========================================================================
     REVIEW
     ======================================================================= */
  function renderReview(a) {
    const byId = {}; QE.questions().forEach(q => byId[q.id] = q);
    const detail = a.detail || [];
    $("#qz-review-in").innerHTML =
      '<button class="qz-back" id="rev-back">‹ Back to result</button>' +
      '<div class="qz-page-head"><div><span class="qz-eyebrow">🔍 Review</span>' +
      '<h1>Review all answers</h1><p>' + a.correct + ' correct · ' + a.wrong + ' wrong · ' + a.skipped + ' skipped</p></div></div>' +
      detail.map((d, i) => {
        const q = byId[d.id]; if (!q) return "";
        const cls = !d.answered ? "miss" : d.ok ? "right" : "wrong";
        const mark = !d.answered ? "—" : d.ok ? "✓" : "✗";
        let opts = "";
        if (q.type === "mcq" || q.type === "tf") {
          opts = '<ul class="qz-rev-list">' + q.o.map((o, k) => {
            let c = "";
            if (k === q.a) c = "right";
            else if (d.answered && Number(d.answer) === k) c = "wrong";
            return '<li class="' + c + '"><b>' + "ABCD"[k] + '.</b> ' + esc(o) +
              (k === q.a ? ' <span style="margin-left:auto">✓ correct</span>' : "") + '</li>';
          }).join("") + "</ul>";
        } else {
          opts = '<ul class="qz-rev-list"><li class="right"><b>Your answer:</b> ' + esc(d.answered ? QE.answerText(q, d.answer) : "Not answered") + '</li>' +
            '<li class="right"><b>Correct answer:</b> ' + esc(QE.correctText(q)) + '</li></ul>';
        }
        return '<article class="qz-rev" style="animation-delay:' + (i * 40) + 'ms">' +
          '<div class="qz-rev-head"><span class="qz-badge">' + (i + 1) + '</span>' +
          '<span class="qz-badge b-diff-' + esc(q.diff) + '">' + esc(q.diff) + '</span>' +
          '<span style="margin-left:auto;font-weight:800;color:var(--' + (cls === "right" ? "ok" : cls === "wrong" ? "no" : "warn") + ')">' + mark + '</span></div>' +
          '<div class="qz-rev-q">' + esc(q.q) + '</div>' + opts +
          (q.e ? '<div class="qz-rev-exp"><b>Explanation:</b> ' + esc(q.e) + '</div>' : "") +
          '</article>';
      }).join("");
    $("#rev-back").addEventListener("click", () => showView("result"));
  }

  /* ==========================================================================
     FLASHCARDS
     ======================================================================= */
  let deck = [], deckIdx = 0;
  function initFlashPickers() {
    const subs = QE.subjects().filter(s => QE.flashCount(s.id) > 0);
    $("#f-sub").innerHTML = subs.map(s => '<option value="' + s.id + '">' + s.icon + " " + esc(s.name) + "</option>").join("") ||
      '<option value="">No subjects with cards yet</option>';
    fillFlashLevels(); fillFlashChapters(); fillFlashTypes();
  }
  function fillFlashLevels() {
    $("#f-level").innerHTML = Q.LEVELS.map(([id, n]) => '<option value="' + id + '">' + esc(n) + "</option>").join("");
  }
  function fillFlashChapters() {
    const sub = $("#f-sub").value;
    const list = QE.chaptersFor(sub, $("#f-level").value);
    $("#f-chapter").innerHTML = '<option value="">All chapters</option>' + list.map(c => '<option value="' + c.id + '">' + esc(c.name) + "</option>").join("");
  }
  function fillFlashTypes() {
    const sub = $("#f-sub").value;
    const types = {};
    QE.flashcards().filter(c => c.sub === sub).forEach(c => types[c.type] = (types[c.type] || 0) + 1);
    $("#f-type").innerHTML = '<option value="all">All card types</option>' +
      Q.FLASH_TYPES.filter(t => types[t[0]]).map(t => '<option value="' + t[0] + '">' + t[2] + " " + esc(t[1]) + " (" + types[t[0]] + ")</option>").join("");
  }
  $("#f-sub").addEventListener("change", () => { fillFlashChapters(); fillFlashTypes(); });
  $("#f-level").addEventListener("change", fillFlashChapters);
  $("#f-start").addEventListener("click", () => {
    const sub = $("#f-sub").value;
    if (!sub) { toast("No cards yet", "Add flashcards in the Admin panel first.", "warn"); return; }
    deck = QE.pickCards({ sub, ch: [$("#f-chapter").value].filter(Boolean), type: $("#f-type").value });
    if (!deck.length) { $("#qz-flash-stage").hidden = true; $("#qz-flash-empty").hidden = false; return; }
    $("#qz-flash-empty").hidden = true;
    $("#qz-flash-stage").hidden = false;
    deckIdx = 0;
    $("#f-card").classList.remove("is-flipped");
    renderCard();
    $("#qz-flash-stage").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("#f-reset").addEventListener("click", () => { $("#qz-flash-empty").hidden = true; $("#qz-flash-stage").hidden = true; });
  function renderCard() {
    const c = deck[deckIdx]; if (!c) return;
    $("#f-front").textContent = c.front;
    $("#f-back").textContent = c.back;
    $("#f-exp").textContent = c.exp || "";
    $("#f-pos").textContent = (deckIdx + 1) + " / " + deck.length;
    $("#f-left").textContent = (deck.length - deckIdx - 1) + " left";
    $("#f-bar").style.width = Math.round(((deckIdx + 1) / deck.length) * 100) + "%";
    $("#f-learned").textContent = QE.prog.flash.learned.includes(c.id) ? "✅ Learned" : "✅ Mark learned";
    $("#f-hard").textContent = QE.prog.flash.hard.includes(c.id) ? "🔥 Difficult" : "🔥 Difficult";
    $("#f-book").textContent = QE.prog.flash.book.includes(c.id) ? "⭐ Bookmarked" : "⭐ Bookmark";
    const srs = QE.srsOf(c.id);
    $("#f-srs").style.display = srs.reps ? "" : "none";
    renderFlashStats();
  }
  function flip() { $("#f-card").classList.toggle("is-flipped"); }
  $("#f-card").addEventListener("click", flip);
  $("#f-card").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  $("#f-flip").addEventListener("click", flip);
  $("#f-next").addEventListener("click", () => { if (deckIdx < deck.length - 1) { deckIdx++; $("#f-card").classList.remove("is-flipped"); renderCard(); } else { toast("Deck finished", "Great session! Shuffle to go again.", "ok"); } });
  $("#f-prev").addEventListener("click", () => { if (deckIdx > 0) { deckIdx--; $("#f-card").classList.remove("is-flipped"); renderCard(); } });
  $("#f-shuffle").addEventListener("click", () => { deck = shuffle(deck); deckIdx = 0; $("#f-card").classList.remove("is-flipped"); renderCard(); toast("Shuffled", "Cards rearranged.", "ok"); });
  $("#f-learned").addEventListener("click", () => {
    const c = deck[deckIdx];
    const on = QE.toggleList("learned", c.id);
    if (on && QE.prog.flash.hard.includes(c.id)) QE.toggleList("hard", c.id);
    toast(on ? "Marked learned" : "Unmarked", on ? "Nice — this card counts toward your progress." : "", "ok");
    renderCard();
  });
  $("#f-hard").addEventListener("click", () => { const c = deck[deckIdx]; const on = QE.toggleList("hard", c.id); toast(on ? "Marked difficult" : "Unmarked", on ? "This card will reappear more often." : "", "warn"); renderCard(); });
  $("#f-book").addEventListener("click", () => { const c = deck[deckIdx]; const on = QE.toggleList("book", c.id); toast(on ? "Bookmarked" : "Bookmark removed", "", "ok"); renderCard(); });
  $("#f-srs").addEventListener("click", e => {
    const b = e.target.closest("[data-srs]"); if (!b) return;
    const c = deck[deckIdx]; if (!c) return;
    const s = QE.srsRate(c.id, b.dataset.srs);
    toast("Saved", b.dataset.srs === "again" ? "Card queued for a quick repeat." : "Next review in " + (s.iv || 1) + " day(s).", "ok");
    if (deckIdx < deck.length - 1) { deckIdx++; $("#f-card").classList.remove("is-flipped"); renderCard(); }
  });
  function renderFlashStats() {
    const p = QE.prog.flash;
    const due = Object.keys(p.srs).filter(k => p.srs[k].due <= Date.now()).length;
    $("#qz-flash-stats").innerHTML =
      fs(p.learned.length, "Learned") + fs(p.hard.length, "Difficult") + fs(p.book.length, "Bookmarks") + fs(due, "Due today");
  }
  function fs(v, l) { return '<div class="qz-fs"><b>' + v + "</b><span>" + l + "</span></div>"; }

  /* ==========================================================================
     MOCK EXAMS
     ======================================================================= */
  function renderMocks() {
    $("#qz-mock-list").innerHTML = QE.mocks().map(m =>
      '<article class="qz-mock" data-mock="' + m.id + '" tabindex="0" role="button">' +
      '<span class="ic">' + (m.icon || "📝") + '</span><h3>' + esc(m.title) + '</h3><p>' + esc(m.blurb || "") + '</p>' +
      '<div class="qz-mock-meta"><span>⏱ ' + m.minutes + ' min</span><span>💯 ' + m.marks + ' marks</span><span>❓ ' + m.count + ' questions</span></div>' +
      '<button class="qz-btn qz-btn-primary">Start Examination</button></article>').join("");
    // builder options
    const subs = QE.subjects().filter(s => QE.questionCount(s.id) > 0);
    $("#m-sub").innerHTML = subs.map(s => '<option value="' + s.id + '">' + s.icon + " " + esc(s.name) + "</option>").join("");
    fillMockLevels();
  }
  function fillMockLevels() {
    const sub = $("#m-sub").value;
    const s = QE.subject(sub);
    const ids = s && s.lv ? Object.keys(s.lv) : [];
    $("#m-level").innerHTML = Q.LEVELS.filter(([id]) => ids.includes(id) || id === "custom").map(([id, n]) => '<option value="' + id + '">' + esc(n) + "</option>").join("");
  }
  $("#m-sub").addEventListener("change", fillMockLevels);
  document.addEventListener("click", e => {
    const mk = e.target.closest("[data-mock]");
    if (!mk) return;
    const m = QE.mocks().find(x => x.id === mk.dataset.mock); if (!m) return;
    startMock(m);
  });
  function startMock(m) {
    const sess = QE.startQuiz({ sub: m.subject, level: m.level, mode: "both", count: m.count, diff: "mixed", kind: "mock", title: m.title, seconds: m.minutes * 60 });
    if (!sess) { toast("Not enough questions", "This mock needs " + m.count + " questions but the bank has fewer for that selection.", "err"); return; }
    startRunner();
    toast("Examination started", "Timer running — it submits automatically at zero.", "ok");
  }
  $("#qz-mock-build").addEventListener("submit", e => {
    e.preventDefault();
    const m = { id: "custom", title: "Custom Mock Test", subject: $("#m-sub").value, level: $("#m-level").value, minutes: parseInt($("#m-mins").value, 10), marks: parseInt($("#m-count").value, 10), count: parseInt($("#m-count").value, 10), blurb: "" };
    startMock(m);
  });

  /* ==========================================================================
     STUDENT DASHBOARD
     ======================================================================= */
  let dashTab = "overview";
  function renderDash() {
    const s = QE.stats();
    const st = QE.achievements();
    const initials = "L";
    $("#qz-dash-in").innerHTML =
      '<div class="qz-dash-hero">' +
      '<div style="display:flex;gap:18px;align-items:center;position:relative">' +
      '<div class="qz-avatar">' + initials + '</div>' +
      '<div><h1>My Learning Dashboard</h1><p>Your quizzes, flashcards, streak and achievements — saved automatically on this device.</p></div></div>' +
      '<div style="display:flex;gap:10px;position:relative;flex-wrap:wrap">' +
      '<button class="qz-btn qz-btn-ghost" id="d-export" style="border-color:rgba(255,255,255,.5);color:#fff">⬇ Export progress</button>' +
      '<button class="qz-btn qz-btn-ghost" id="d-reset" style="border-color:rgba(255,255,255,.5);color:#fff">🗑 Reset</button></div>' +
      '</div>' +

      (QE.prog.resume ? '<div class="qz-continue"><div><h4>▶ Continue where you stopped</h4><p>' +
        esc(QE.prog.resume.cfg.title || "Practice quiz") + ' · ' + (QE.prog.resume.idx + 1) + '/' + QE.prog.resume.ids.length + ' questions done</p></div>' +
        '<button class="qz-btn qz-btn-primary" id="d-resume">Resume quiz</button></div>' : "") +

      '<div class="qz-dash-grid">' +
      tile("📝", s.quizzes, "Quizzes completed", "Every practice + mock test") +
      tile("❓", s.questions, "Questions answered", "Across all subjects") +
      tile("🎯", s.avg + "%", "Average score", "Best: " + s.best + "%") +
      tile("🔥", s.streak, "Day streak", "Practise daily to keep it") +
      tile("✅", s.correct, "Correct answers", "Total lifetime") +
      tile("🔁", s.wrong, "Wrong answers saved", "Review them any time") +
      tile("🃏", s.learned, "Cards learned", s.bookmarks + " bookmarked") +
      tile("⏱", fmt(s.time), "Total practice time", "Time on questions") +
      '</div>' +

      '<div class="qz-tabs" id="d-tabs">' +
      ["overview:📊 Overview", "history:🕘 Quiz History", "wrong:❌ Wrong Answers", "cards:🃏 My Flashcards", "ach:🏆 Achievements", "recent:🕒 Recently Practiced"]
        .map(t => { const [id, label] = t.split(":"); return '<button class="qz-chip' + (dashTab === id ? " is-on" : "") + '" data-dtab="' + id + '">' + label + "</button>"; }).join("") +
      '</div><div id="d-body"></div>';
    renderDashBody();
    $("#d-export").addEventListener("click", exportProgress);
    $("#d-reset").addEventListener("click", resetProgress);
    const rz = $("#d-resume");
    if (rz) rz.addEventListener("click", resumeQuiz);
  }
  function tile(ic, v, label, sub) {
    return '<div class="qz-tile"><span class="ic">' + ic + '</span><b>' + esc(String(v)) + '</b><span>' + esc(label) + '</span><p>' + esc(sub) + '</p></div>';
  }
  function renderDashBody() {
    const p = QE.prog, s = QE.stats();
    const body = $("#d-body");
    if (dashTab === "overview") {
      const days = [];
      for (let i = 6; i >= 0; i--) { const d = QE.todayKey(new Date(Date.now() - i * 864e5)); days.push(d); }
      body.innerHTML =
        '<div class="qz-panel"><div class="qz-panel-head"><h3>🔥 Learning streak — last 7 days</h3></div>' +
        '<div class="qz-streak">' + days.map(d => {
          const on = (p.streak.days || []).includes(d);
          const label = new Date(d + "T00:00:00").toLocaleDateString(undefined, { weekday: "short" });
          return '<div class="qz-day' + (on ? " on" : "") + (d === QE.todayKey() ? " today" : "") + '"><i>' + (on ? "✓" : "·") + '</i>' + label + "</div>";
        }).join("") + "</div>" +
        '<p class="qz-hint" style="margin-top:12px">Current streak: <b>' + s.streak + " day" + (s.streak === 1 ? "" : "s") + "</b>. Practise at least one quiz every day to keep it growing.</p></div>" +
        '<div class="qz-panel"><div class="qz-panel-head"><h3>⭐ Achievements</h3></div><div class="qz-ach">' +
        QE.achievements().map(a => '<div class="qz-ach-i' + (a.on ? " on" : "") + '"><span class="em">' + a.icon + '</span><h4>' + esc(a.name) + '</h4><p>' + esc(a.desc) + "</p></div>").join("") +
        "</div></div>";
    } else if (dashTab === "history") {
      const a = p.attempts;
      body.innerHTML = '<div class="qz-panel"><div class="qz-panel-head"><h3>🕘 Quiz history</h3><span class="qz-hint">' + a.length + " attempts</span></div>" +
        (a.length ? '<div class="qz-hist">' + a.map((x, i) => {
          const cls = x.pct >= 75 ? "" : x.pct >= 45 ? "mid" : "low";
          return '<div class="qz-hist-i"><div class="sc ' + cls + '">' + x.pct + "%</div>" +
            '<div><h4>' + esc(x.title) + '</h4><p>' + esc(Q.levelName(x.level)) + " · " + x.correct + "/" + x.total + " correct · " + (x.kind === "mock" ? "Mock test" : "Practice") + '</p></div>' +
            '<div class="when">' + new Date(x.at).toLocaleDateString() + "<br>" + new Date(x.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + "</div></div>";
        }).join("") + "</div>" : empty("🕘", "No quizzes yet", "Finish your first quiz to see it here."));
    } else if (dashTab === "wrong") {
      const w = QE.wrongQuestions();
      body.innerHTML = '<div class="qz-panel"><div class="qz-panel-head"><h3>❌ Wrong answers to review</h3>' +
        (w.length ? '<button class="qz-btn qz-btn-primary qz-sm" id="d-practice-wrong">Practice all wrong questions</button>' : "") + "</div>" +
        (w.length ? '<div class="qz-hist">' + w.slice(0, 40).map(q =>
          '<div class="qz-hist-i"><div class="sc low">✗</div><div><h4>' + esc(q.q) + "</h4><p>Correct: <b>" + esc(QE.correctText(q)) + "</b></p></div>" +
          '<div class="when">' + esc((QE.subject(q.sub) || {}).name || q.sub) + "</div></div>").join("") + "</div>" +
          (w.length > 40 ? '<p class="qz-hint">Showing 40 of ' + w.length + ".</p>" : "")
          : empty("✅", "No wrong answers saved", "Mistakes you make in quizzes will appear here for review."));
      const bp = $("#d-practice-wrong");
      if (bp) bp.addEventListener("click", () => {
        const sess = QE.startQuiz({ ids: w.slice(0, 30).map(q => q.id), title: "Wrong Answers Practice" });
        startRunner();
      });
    } else if (dashTab === "cards") {
      const byId = {}; QE.flashcards().forEach(c => byId[c.id] = c);
      const ids = p.flash.book.concat(p.flash.hard, p.flash.learned).filter((v, i, arr) => arr.indexOf(v) === i);
      body.innerHTML = '<div class="qz-panel"><div class="qz-panel-head"><h3>🃏 Saved flashcards</h3></div>' +
        (ids.length ? '<div class="qz-hist">' + ids.slice(0, 40).map(id => {
          const c = byId[id]; if (!c) return "";
          const tags = [p.flash.learned.includes(id) ? "✅ learned" : "", p.flash.hard.includes(id) ? "🔥 difficult" : "", p.flash.book.includes(id) ? "⭐ bookmarked" : ""].filter(Boolean).join(" · ");
          return '<div class="qz-hist-i"><div class="sc">🃏</div><div><h4>' + esc(c.front) + "</h4><p>" + esc(c.back) + "</p></div>" +
            '<div class="when">' + esc(tags || "saved") + "</div></div>";
        }).join("") + "</div>" : empty("🃏", "No cards saved yet", "Mark cards learned, difficult or bookmarked while studying."));
    } else if (dashTab === "ach") {
      body.innerHTML = '<div class="qz-panel"><div class="qz-panel-head"><h3>🏆 Achievements</h3></div><div class="qz-ach">' +
        QE.achievements().map(a => '<div class="qz-ach-i' + (a.on ? " on" : "") + '"><span class="em">' + a.icon + '</span><h4>' + esc(a.name) + '</h4><p>' + esc(a.desc) + "</p></div>").join("") + "</div></div>";
    } else {
      const rec = p.recent || [];
      body.innerHTML = '<div class="qz-panel"><div class="qz-panel-head"><h3>🕒 Recently practised subjects</h3></div>' +
        (rec.length ? '<div class="qz-hist">' + rec.map(id => {
          const s2 = QE.subject(id); if (!s2) return "";
          return '<div class="qz-hist-i" data-subject="' + s2.id + '" style="cursor:pointer"><div class="sc">' + s2.icon + "</div>" +
            '<div><h4>' + esc(s2.name) + "</h4><p>" + QE.questionCount(s2.id) + " questions available</p></div>" +
            '<div class="when">Open →</div></div>';
        }).join("") + "</div>" : empty("🕒", "Nothing recent yet", "Subjects you practise will show up here."));
    }
  }
  function empty(ic, h, p) { return '<div class="qz-empty"><span>' + ic + "</span><h3>" + esc(h) + "</h3><p>" + esc(p) + "</p></div>"; }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-dtab]");
    if (t) { dashTab = t.dataset.dtab; $$("#d-tabs .qz-chip").forEach(b => b.classList.toggle("is-on", b === t)); renderDashBody(); }
  });
  function resumeQuiz() {
    const r = QE.loadResume();
    if (!r) { toast("Nothing to resume", "That quiz is no longer available.", "warn"); return; }
    const sess = QE.startQuiz({ ids: r.ids, title: r.cfg.title, sub: r.cfg.sub, level: r.cfg.level, mode: r.cfg.mode, diff: r.cfg.diff });
    if (!sess) return;
    sess.answers = r.answers.slice(0, sess.list.length);
    sess.checked = r.checked.slice(0, sess.list.length);
    sess.flags = r.flags.slice(0, sess.list.length);
    sess.idx = Math.min(r.idx, sess.list.length - 1);
    startRunner();
  }
  function exportProgress() {
    const blob = new Blob([JSON.stringify(QE.prog, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "examprep-progress-" + QE.todayKey() + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    toast("Exported", "Progress file downloaded.", "ok");
  }
  function resetProgress() {
    openModal("Reset all progress?",
      "<p style='color:var(--muted)'>This deletes your quiz history, flashcard marks, streak and wrong-answer list from this browser. It cannot be undone.</p>",
      '<button class="qz-btn qz-btn-ghost" id="m-cancel">Cancel</button><button class="qz-btn qz-btn-primary" id="m-ok" style="background:linear-gradient(120deg,#ef4444,#f97316)">Reset everything</button>');
    $("#m-cancel").addEventListener("click", closeModal);
    $("#m-ok").addEventListener("click", () => {
      QE.save(QE.K.prog, JSON.parse(JSON.stringify(QE.DEFAULT_PROG)));
      closeModal(); toast("Reset complete", "Your progress has been cleared.", "ok"); renderDash();
    });
  }

  /* ==========================================================================
     ADMINISTRATOR PANEL
     ======================================================================= */
  let adminOk = false, adminTab = "overview";
  async function renderAdmin() {
    const host = $("#qz-admin-in");
    if (!adminOk) {
      await QE.ensureAdminPass();
      host.innerHTML =
        '<div class="qz-gate"><span class="em">🔐</span><h2>Administrator Panel</h2>' +
        '<p>Add subjects, chapters, questions, flashcards and mock exams. Enter the admin password to continue.</p>' +
        '<div class="qz-field"><label for="a-pass">Password</label><input type="password" id="a-pass" placeholder="Enter admin password" autocomplete="current-password"></div>' +
        '<div class="qz-err" id="a-err"></div>' +
        '<button class="qz-btn qz-btn-primary qz-full" id="a-login">Unlock panel</button>' +
        '<p class="qz-hint" style="margin-top:14px">Default password: <b>admin123</b> — change it in Settings after unlocking.</p></div>';
      $("#a-login").addEventListener("click", doLogin);
      $("#a-pass").addEventListener("keydown", e => { if (e.key === "Enter") doLogin(); });
      async function doLogin() {
        const ok = await QE.adminLogin($("#a-pass").value);
        if (ok) { adminOk = true; toast("Welcome", "Administrator panel unlocked.", "ok"); renderAdmin(); }
        else $("#a-err").textContent = "Incorrect password. Try again.";
      }
      return;
    }
    const s = QE.stats();
    host.innerHTML =
      '<div class="qz-page-head"><div><span class="qz-eyebrow">🛠 Administrator</span><h1>Content management</h1>' +
      '<p>Everything you add here is stored in this browser and appears instantly across the platform.</p></div>' +
      '<button class="qz-btn qz-btn-ghost qz-sm" id="a-lock">🔒 Lock panel</button></div>' +
      '<div class="qz-atabs" id="a-tabs">' +
      ["overview:📊 Overview", "subjects:📚 Subjects", "chapters:📖 Chapters", "questions:❓ Questions", "cards:🃏 Flashcards", "mocks:📝 Mock Exams", "import:📥 Import CSV", "settings:⚙ Settings"]
        .map(t => { const [id, l] = t.split(":"); return '<button class="qz-chip' + (adminTab === id ? " is-on" : "") + '" data-atab="' + id + '">' + l + "</button>"; }).join("") +
      '</div><div id="a-body"></div>';
    $("#a-lock").addEventListener("click", () => { adminOk = false; renderAdmin(); });
    renderAdminBody();
  }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-atab]");
    if (t) { adminTab = t.dataset.atab; $$("#a-tabs .qz-chip").forEach(b => b.classList.toggle("is-on", b === t)); renderAdminBody(); }
  });
  function renderAdminBody() {
    const body = $("#a-body"); if (!body) return;
    const subs = QE.subjects();
    if (adminTab === "overview") {
      const s = QE.stats();
      const bySub = {};
      QE.prog.attempts.forEach(a => { bySub[a.sub] = (bySub[a.sub] || 0) + 1; });
      const top = Object.keys(bySub).sort((a, b) => bySub[b] - bySub[a]).slice(0, 6);
      body.innerHTML = '<div class="qz-admin-grid">' +
        adminTile("📚", Q.SUBJECTS.length + admCount("subjects"), "Subjects") +
        adminTile("❓", QE.questions().length, "Questions in bank") +
        adminTile("🃏", QE.flashcards().length, "Flashcards") +
        adminTile("📝", QE.mocks().length, "Mock exams") +
        adminTile("🗂", Q.CATEGORIES.length, "Categories") +
        adminTile("🕘", s.quizzes, "Quizzes taken (this device)") +
        adminTile("🎯", s.avg + "%", "Average score") +
        adminTile("🔥", s.streak, "Current streak") +
        "</div>" +
        '<div class="qz-panel"><div class="qz-panel-head"><h3>Most practised subjects (this device)</h3></div>' +
        (top.length ? '<div class="qz-hist">' + top.map(id => {
          const sub = QE.subject(id);
          return '<div class="qz-hist-i"><div class="sc">' + bySub[id] + '</div><div><h4>' + esc(sub ? sub.name : id) + "</h4><p>" + bySub[id] + " attempts</p></div></div>";
        }).join("") + "</div>" : '<p class="qz-hint">No attempts recorded yet.</p>') + "</div>" +
        '<div class="qz-note"><b>Honest note:</b> this is a static site — content lives in this browser\'s localStorage. Exported/edited data stays on this device unless you redeploy the site files.</div>';
    } else if (adminTab === "subjects") {
      body.innerHTML =
        '<div class="qz-panel"><div class="qz-panel-head"><h3>Add a new subject</h3></div>' +
        '<div class="qz-form-2">' +
        fld("s-name", "Subject name", "e.g. Vedic Mathematics") +
        '<div class="qz-field"><label for="s-cat">Category</label><select id="s-cat">' + Q.CATEGORIES.map(c => '<option value="' + c.id + '">' + esc(c.title) + "</option>").join("") + '<option value="custom">Custom</option></select></div>' +
        fld("s-icon", "Icon (emoji)", "e.g. 📕") +
        '<div class="qz-field"><label for="s-modes">Learning modes</label><select id="s-modes"><option value="concept">Concept + Theory</option><option value="formula">Formula + Theory</option></select></div>' +
        "</div>" + fld("s-blurb", "Short description", "One line shown on the card") +
        '<div class="qz-err" id="s-err"></div>' +
        '<button class="qz-btn qz-btn-primary" id="s-add">＋ Add subject</button></div>' +
        '<div class="qz-panel"><div class="qz-panel-head"><h3>All subjects (' + subs.length + ')</h3></div>' +
        '<div class="qz-table-wrap"><table class="qz-table"><thead><tr><th>Subject</th><th>Category</th><th>Chapters</th><th>Questions</th><th>Cards</th><th></th></tr></thead><tbody>' +
        subs.map(x => '<tr><td><b>' + x.icon + " " + esc(x.name) + '</b><br><span style="color:var(--muted);font-size:.78rem">' + esc(x.id) + '</span></td>' +
          '<td>' + esc(QE.catOf(x.cat).title) + "</td><td>" + Object.keys(x.ch || {}).length + "</td><td>" + QE.questionCount(x.id) + "</td><td>" + QE.flashCount(x.id) + "</td>" +
          "<td>" + (x.custom ? '<button class="qz-mini danger" data-delsub="' + x.id + '">Delete</button>' : '<span style="color:var(--dim);font-size:.75rem">built-in</span>') + "</td></tr>").join("") +
        "</tbody></table></div></div>";
      $("#s-add").addEventListener("click", () => {
        const name = $("#s-name").value.trim();
        if (!name) { $("#s-err").textContent = "Subject name is required."; return; }
        const id = QE.subject(name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")) ? QE.uid("sub") : name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        QE.adm.subjects.push({ id, name, icon: $("#s-icon").value.trim() || "📚", cat: $("#s-cat").value, blurb: $("#s-blurb").value.trim(), modes: $("#s-modes").value === "formula" ? ["formula", "theory"] : ["concept", "theory"] });
        QE.persistAdmin(); toast("Subject added", name + " is now available.", "ok"); renderAdminBody();
      });
    } else if (adminTab === "chapters") {
      const sel = $("#a-chsub") ? $("#a-chsub").value : subs[0].id;
      body.innerHTML =
        '<div class="qz-panel"><div class="qz-panel-head"><h3>Manage chapters</h3></div>' +
        '<div class="qz-field"><label for="a-chsub">Subject</label><select id="a-chsub">' +
        subs.map(s => '<option value="' + s.id + '"' + (s.id === sel ? " selected" : "") + ">" + s.icon + " " + esc(s.name) + "</option>").join("") + "</select></div>" +
        '<div class="qz-form-2">' + fld("ch-id", "Chapter id (slug)", "e.g. quantum-physics") + fld("ch-name", "Chapter name", "e.g. Quantum Physics") + "</div>" +
        '<div class="qz-err" id="ch-err"></div><button class="qz-btn qz-btn-primary" id="ch-add">＋ Add chapter</button></div>' +
        '<div class="qz-panel"><div class="qz-panel-head"><h3>Chapters in this subject</h3></div><div id="ch-list"></div></div>';
      const fillList = () => {
        const s2 = QE.subject($("#a-chsub").value);
        const chs = Object.keys(s2.ch || {}).map(id => ({ id, name: s2.ch[id] }));
        $("#ch-list").innerHTML = '<div class="qz-table-wrap"><table class="qz-table"><thead><tr><th>Id</th><th>Name</th><th>Questions</th><th></th></tr></thead><tbody>' +
          chs.map(c => '<tr><td>' + esc(c.id) + "</td><td>" + esc(c.name) + "</td><td>" +
            QE.questions().filter(q => q.sub === s2.id && q.ch === c.id).length + "</td>" +
            "<td>" + (admChapter(s2.id, c.id) ? '<button class="qz-mini danger" data-delch="' + c.id + '">Delete</button>' : "") + "</td></tr>").join("") +
          "</tbody></table></div>";
      };
      fillList();
      $("#a-chsub").addEventListener("change", fillList);
      $("#ch-add").addEventListener("click", () => {
        const sid = $("#a-chsub").value, name = $("#ch-name").value.trim();
        let id = $("#ch-id").value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
        if (!name) { $("#ch-err").textContent = "Chapter name is required."; return; }
        if (!id) id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        QE.adm.chapters[sid] = QE.adm.chapters[sid] || {};
        if (QE.subject(sid).ch[id]) { $("#ch-err").textContent = "That chapter id already exists."; return; }
        QE.adm.chapters[sid][id] = name; QE.persistAdmin();
        toast("Chapter added", name, "ok"); renderAdminBody();
      });
    } else if (adminTab === "questions") {
      const s0 = subs[0];
      body.innerHTML =
        '<div class="qz-panel"><div class="qz-panel-head"><h3>Create a question</h3></div>' +
        '<div class="qz-form-4">' +
        '<div class="qz-field"><label for="q-sub">Subject</label><select id="q-sub">' + subs.map(s => '<option value="' + s.id + '">' + esc(s.name) + "</option>").join("") + "</select></div>" +
        '<div class="qz-field"><label for="q-ch">Chapter</label><select id="q-ch"></select></div>' +
        '<div class="qz-field"><label for="q-type">Type</label><select id="q-type"><option value="mcq">Multiple choice</option><option value="tf">True / False</option><option value="fill">Fill in the blank</option></select></div>' +
        '<div class="qz-field"><label for="q-diff">Difficulty</label><select id="q-diff"><option value="easy">Easy</option><option value="medium" selected>Medium</option><option value="hard">Hard</option></select></div>' +
        "</div>" +
        fld("q-text", "Question", "Type the question statement") +
        '<div class="qz-form-2">' + fld("q-o0", "Option A", "Correct answer goes here for MCQ") + fld("q-o1", "Option B", "Distractor") + fld("q-o2", "Option C", "Distractor") + fld("q-o3", "Option D", "Distractor") + "</div>" +
        '<div class="qz-form-2">' + fld("q-ans", "Correct answer", "MCQ: 0-3 · TF: True/False · Fill: text") + fld("q-exp", "Explanation", "Why the answer is correct") + "</div>" +
        '<div class="qz-err" id="q-err"></div><button class="qz-btn qz-btn-primary" id="q-add">＋ Add question</button></div>' +
        '<div class="qz-panel"><div class="qz-panel-head"><h3>Question bank (' + QE.questions().length + ')</h3>' +
        '<input type="search" id="q-filter" placeholder="Filter questions…" style="padding:9px 13px;border-radius:10px;border:1px solid var(--border2);background:var(--surface2)"></div>' +
        '<div id="q-list"></div></div>';
      const fillCh = () => {
        const s2 = QE.subject($("#q-sub").value);
        $("#q-ch").innerHTML = Object.keys(s2.ch || {}).map(id => '<option value="' + id + '">' + esc(s2.ch[id]) + "</option>").join("");
      };
      fillCh(); $("#q-sub").addEventListener("change", fillCh);
      const listQuestions = (filter) => {
        const f = (filter || "").toLowerCase();
        const ordered = QE.questions().slice().sort((a, b) => (admQuestion(b.id) ? 1 : 0) - (admQuestion(a.id) ? 1 : 0));
        const all = ordered.filter(q => !f || (q.q + " " + q.sub).toLowerCase().includes(f)).slice(0, 60);
        $("#q-list").innerHTML = '<div class="qz-table-wrap"><table class="qz-table"><thead><tr><th>Question</th><th>Subject</th><th>Type</th><th>Diff</th><th></th></tr></thead><tbody>' +
          all.map(q => '<tr><td style="max-width:340px">' + esc(q.q) + '</td><td>' + esc((QE.subject(q.sub) || {}).name || q.sub) + "</td><td>" + q.type + "</td><td>" + q.diff + "</td>" +
            "<td>" + (admQuestion(q.id) ? '<button class="qz-mini danger" data-delq="' + q.id + '">Delete</button>' : '<span style="color:var(--dim);font-size:.75rem">built-in</span>') + "</td></tr>").join("") +
          "</tbody></table></div>" + (QE.questions().length > 60 ? '<p class="qz-hint">Showing 60 of ' + QE.questions().length + " — use the filter to narrow down.</p>" : "");
      };
      listQuestions();
      $("#q-filter").addEventListener("input", e => listQuestions(e.target.value));
      $("#q-add").addEventListener("click", () => {
        const type = $("#q-type").value, text = $("#q-text").value.trim();
        const sub = $("#q-sub").value, ch = $("#q-ch").value;
        if (!text) { $("#q-err").textContent = "Question text is required."; return; }
        const q = { id: QE.uid("q"), sub, ch, lvl: "any", mode: (QE.subject(sub).modes || []).includes("formula") ? "formula" : "concept", diff: $("#q-diff").value, type, q: text, e: $("#q-exp").value.trim() };
        if (type === "tf") { q.o = ["True", "False"]; q.a = /^false$/i.test($("#q-ans").value.trim()) ? 1 : 0; }
        else if (type === "fill") {
          const a = $("#q-ans").value.trim(); if (!a) { $("#q-err").textContent = "Provide the correct answer."; return; } q.a = a;
        } else {
          const a = parseInt($("#q-ans").value.trim(), 10);
          const opts = [$("#q-o0").value, $("#q-o1").value, $("#q-o2").value, $("#q-o3").value].map(x => x.trim() || "—");
          if (isNaN(a) || a < 0 || a > 3) { $("#q-err").textContent = "For MCQ, correct answer must be 0, 1, 2 or 3 (option index)."; return; }
          q.o = opts; q.a = a;
        }
        QE.adm.questions.push(q); QE.persistAdmin();
        toast("Question added", "It is live in the bank now.", "ok"); renderAdminBody();
      });
    } else if (adminTab === "cards") {
      body.innerHTML =
        '<div class="qz-panel"><div class="qz-panel-head"><h3>Create a flashcard</h3></div>' +
        '<div class="qz-form-4">' +
        '<div class="qz-field"><label for="c-sub">Subject</label><select id="c-sub">' + subs.map(s => '<option value="' + s.id + '">' + esc(s.name) + "</option>").join("") + "</select></div>" +
        '<div class="qz-field"><label for="c-ch">Chapter</label><select id="c-ch"></select></div>' +
        '<div class="qz-field"><label for="c-type">Card type</label><select id="c-type">' + Q.FLASH_TYPES.map(t => '<option value="' + t[0] + '">' + esc(t[1]) + "</option>").join("") + "</select></div>" +
        fld("c-front", "Front (prompt)", "e.g. Newton's Second Law") +
        "</div>" + fld("c-back", "Back (answer)", "e.g. F = m × a") + fld("c-exp", "Explanation (optional)", "Extra memory hook") +
        '<div class="qz-err" id="c-err"></div><button class="qz-btn qz-btn-primary" id="c-add">＋ Add flashcard</button></div>' +
        '<div class="qz-panel"><div class="qz-panel-head"><h3>Flashcards (' + QE.flashcards().length + ')</h3></div><div id="c-list"></div></div>';
      const fillCh = () => {
        const s2 = QE.subject($("#c-sub").value);
        $("#c-ch").innerHTML = Object.keys(s2.ch || {}).map(id => '<option value="' + id + '">' + esc(s2.ch[id]) + "</option>").join("");
      };
      fillCh(); $("#c-sub").addEventListener("change", fillCh);
      const listCards = () => {
        const all = QE.flashcards().slice(-60).reverse();
        $("#c-list").innerHTML = '<div class="qz-table-wrap"><table class="qz-table"><thead><tr><th>Front</th><th>Back</th><th>Type</th><th></th></tr></thead><tbody>' +
          all.map(c => '<tr><td>' + esc(c.front) + '</td><td>' + esc(c.back) + "</td><td>" + c.type + "</td>" +
            "<td>" + (admCard(c.id) ? '<button class="qz-mini danger" data-delc="' + c.id + '">Delete</button>' : '<span style="color:var(--dim);font-size:.75rem">built-in</span>') + "</td></tr>").join("") +
          "</tbody></table></div>";
      };
      listCards();
      $("#c-add").addEventListener("click", () => {
        const front = $("#c-front").value.trim(), back = $("#c-back").value.trim();
        if (!front || !back) { $("#c-err").textContent = "Both front and back are required."; return; }
        QE.adm.flashcards.push({ id: QE.uid("fc"), sub: $("#c-sub").value, ch: $("#c-ch").value, type: $("#c-type").value, front, back, exp: $("#c-exp").value.trim() });
        QE.persistAdmin(); toast("Flashcard added", "", "ok"); renderAdminBody();
      });
    } else if (adminTab === "mocks") {
      body.innerHTML =
        '<div class="qz-panel"><div class="qz-panel-head"><h3>Create a mock examination</h3></div>' +
        fld("m-title", "Title", "e.g. District Level Model Test") +
        '<div class="qz-form-4">' +
        '<div class="qz-field"><label for="m2-sub">Subject</label><select id="m2-sub">' + subs.map(s => '<option value="' + s.id + '">' + esc(s.name) + "</option>").join("") + "</select></div>" +
        '<div class="qz-field"><label for="m2-level">Level</label><select id="m2-level">' + Q.LEVELS.map(([id, n]) => '<option value="' + id + '">' + esc(n) + "</option>").join("") + "</select></div>" +
        fld("m2-count", "Questions", "25") + fld("m2-mins", "Minutes", "30") +
        "</div>" + fld("m2-marks", "Total marks", "25") + fld("m2-blurb", "Description", "One line shown on the card") +
        '<div class="qz-err" id="m2-err"></div><button class="qz-btn qz-btn-primary" id="m2-add">＋ Add mock exam</button></div>' +
        '<div class="qz-panel"><div class="qz-panel-head"><h3>Mock exams (' + QE.mocks().length + ')</h3></div><div id="m2-list"></div></div>';
      const listMocks = () => {
        $("#m2-list").innerHTML = '<div class="qz-table-wrap"><table class="qz-table"><thead><tr><th>Title</th><th>Subject</th><th>Questions</th><th>Minutes</th><th></th></tr></thead><tbody>' +
          QE.mocks().map(m => '<tr><td><b>' + esc(m.title) + "</b></td><td>" + esc((QE.subject(m.subject) || {}).name || m.subject) + "</td><td>" + m.count + "</td><td>" + m.minutes + "</td>" +
            "<td>" + (admMock(m.id) ? '<button class="qz-mini danger" data-delm="' + m.id + '">Delete</button>' : '<span style="color:var(--dim);font-size:.75rem">built-in</span>') + "</td></tr>").join("") +
          "</tbody></table></div>";
      };
      listMocks();
      $("#m2-add").addEventListener("click", () => {
        const title = $("#m2-title").value.trim();
        if (!title) { $("#m2-err").textContent = "Title is required."; return; }
        const count = parseInt($("#m2-count").value, 10) || 25;
        QE.adm.mocks.push({
          id: QE.uid("mock"), title, subject: $("#m2-sub").value, level: $("#m2-level").value,
          count, minutes: parseInt($("#m2-mins").value, 10) || 30, marks: parseInt($("#m2-marks").value, 10) || count,
          icon: "📝", blurb: $("#m2-blurb").value.trim()
        });
        QE.persistAdmin(); toast("Mock exam added", "", "ok"); renderAdminBody();
      });
    } else if (adminTab === "import") {
      body.innerHTML =
        '<div class="qz-panel"><div class="qz-panel-head"><h3>📥 Bulk import questions (CSV)</h3></div>' +
        '<div class="qz-note"><b>Columns:</b> subject, chapter, level, type, difficulty, question, optionA, optionB, optionC, optionD, answer, explanation<br>' +
        '<b>type:</b> mcq / tf / fill · <b>answer:</b> 0-3 for mcq, True/False for tf, the text for fill · <b>subject:</b> must be an existing subject id (see Subjects tab)</div>' +
        '<div class="qz-field"><label for="csv-file">Upload .csv file</label><input type="file" id="csv-file" accept=".csv,text/csv"></div>' +
        '<div class="qz-field"><label for="csv-text">…or paste CSV here</label><textarea id="csv-text" placeholder="physics,force,class-10,mcq,medium,Which law states F=ma?,Newton&#39;s first,Newton&#39;s second,Newton&#39;s third,Kepler&#39;s,1,Newton&#39;s second law defines force as mass times acceleration."></textarea></div>' +
        '<div class="qz-err" id="csv-err"></div><div style="display:flex;gap:11px;flex-wrap:wrap">' +
        '<button class="qz-btn qz-btn-primary" id="csv-go">Import questions</button>' +
        '<button class="qz-btn qz-btn-ghost" id="csv-sample">Download sample CSV</button></div>' +
        '<div id="csv-result" style="margin-top:16px"></div></div>';
      $("#csv-file").addEventListener("change", e => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => { $("#csv-text").value = r.result; };
        r.readAsText(f);
      });
      $("#csv-go").addEventListener("click", () => {
        const txt = $("#csv-text").value;
        if (!txt.trim()) { $("#csv-err").textContent = "Paste or upload a CSV first."; return; }
        const res = QE.importQuestions(txt);
        $("#csv-err").textContent = "";
        $("#csv-result").innerHTML = '<div class="qz-note" style="border-color:color-mix(in srgb,var(--ok) 45%,transparent);background:color-mix(in srgb,var(--ok) 12%,transparent)">' +
          "<b>Imported " + res.added + " question(s).</b>" + (res.errors.length ? "<br>" + res.errors.slice(0, 8).map(esc).join("<br>") : " No errors.") + "</div>";
        if (res.added) toast("Import complete", res.added + " questions added.", "ok");
      });
      $("#csv-sample").addEventListener("click", () => {
        const sample = "subject,chapter,level,type,difficulty,question,optionA,optionB,optionC,optionD,answer,explanation\n" +
          "physics,force,class-10,mcq,medium,Which quantity is the rate of change of momentum?,Force,Pressure,Power,Work,0,Force equals the rate of change of momentum (F = dp/dt).\n" +
          "physics,force,class-10,tf,easy,Weight is a vector quantity.,True,False,,,0,Weight has direction towards the centre of the Earth.\n";
        const blob = new Blob([sample], { type: "text/csv" });
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "question-import-sample.csv"; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 3000);
      });
    } else if (adminTab === "settings") {
      body.innerHTML =
        '<div class="qz-panel" style="max-width:560px"><div class="qz-panel-head"><h3>⚙ Change administrator password</h3></div>' +
        '<div class="qz-field"><label for="np1">New password</label><input type="password" id="np1" autocomplete="new-password"></div>' +
        '<div class="qz-field"><label for="np2">Confirm new password</label><input type="password" id="np2" autocomplete="new-password"></div>' +
        '<div class="qz-err" id="np-err"></div><button class="qz-btn qz-btn-primary" id="np-save">Update password</button>' +
        '<p class="qz-hint" style="margin-top:14px">Passwords are hashed with SHA-256 in your browser. This protects the panel from casual visitors only — a static site cannot provide server-side security.</p></div>' +
        '<div class="qz-panel" style="max-width:560px"><div class="qz-panel-head"><h3>🧹 Data</h3></div>' +
        '<button class="qz-btn qz-btn-ghost" id="adm-export">Export admin content (JSON)</button></div>';
      $("#np-save").addEventListener("click", async () => {
        const a = $("#np1").value, b = $("#np2").value;
        if (!a || a.length < 4) { $("#np-err").textContent = "Use at least 4 characters."; return; }
        if (a !== b) { $("#np-err").textContent = "Passwords do not match."; return; }
        await QE.adminSetPass(a); $("#np-err").textContent = ""; toast("Password updated", "", "ok");
      });
      $("#adm-export").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(QE.adm, null, 2)], { type: "application/json" });
        const a2 = document.createElement("a"); a2.href = URL.createObjectURL(blob); a2.download = "examprep-admin-content.json"; a2.click();
        setTimeout(() => URL.revokeObjectURL(a2.href), 3000);
      });
    }
    setupReveal();
  }
  function fld(id, label, ph) {
    return '<div class="qz-field"><label for="' + id + '">' + esc(label) + '</label><input id="' + id + '" placeholder="' + esc(ph || "") + '"></div>';
  }
  function adminTile(ic, v, l) { return '<div class="qz-tile"><span class="ic">' + ic + '</span><b>' + esc(String(v)) + '</b><span>' + esc(l) + "</span></div>"; }
  function admCount(k) { return QE.adm[k] ? QE.adm[k].length : 0; }
  function admQuestion(id) { return QE.adm.questions.some(q => q.id === id); }
  function admCard(id) { return QE.adm.flashcards.some(c => c.id === id); }
  function admMock(id) { return QE.adm.mocks.some(m => m.id === id); }
  function admChapter(sid, cid) { return QE.adm.chapters[sid] && QE.adm.chapters[sid][cid]; }
  function admSubject(id) { return QE.adm.subjects.some(s => s.id === id); }
  // delete handlers (delegated)
  document.addEventListener("click", e => {
    const dels = e.target.closest("[data-delsub]");
    if (dels) {
      const id = dels.dataset.delsub;
      openModal("Delete subject?", "<p style='color:var(--muted)'>This removes the subject you added. Its questions stay in the bank unless you delete them too.</p>",
        '<button class="qz-btn qz-btn-ghost" id="m-cancel">Cancel</button><button class="qz-btn qz-btn-primary" id="m-ok" style="background:linear-gradient(120deg,#ef4444,#f97316)">Delete</button>');
      $("#m-cancel").addEventListener("click", closeModal);
      $("#m-ok").addEventListener("click", () => {
        QE.adm.subjects = QE.adm.subjects.filter(s => s.id !== id); delete QE.adm.chapters[id];
        QE.persistAdmin(); closeModal(); toast("Deleted", "", "ok"); renderAdminBody();
      });
      return;
    }
    const delq = e.target.closest("[data-delq]");
    if (delq) { QE.adm.questions = QE.adm.questions.filter(q => q.id !== delq.dataset.delq); QE.persistAdmin(); toast("Question deleted", "", "ok"); renderAdminBody(); return; }
    const delc = e.target.closest("[data-delc]");
    if (delc) { QE.adm.flashcards = QE.adm.flashcards.filter(c => c.id !== delc.dataset.delc); QE.persistAdmin(); toast("Flashcard deleted", "", "ok"); renderAdminBody(); return; }
    const delm = e.target.closest("[data-delm]");
    if (delm) { QE.adm.mocks = QE.adm.mocks.filter(m => m.id !== delm.dataset.delm); QE.persistAdmin(); toast("Mock deleted", "", "ok"); renderAdminBody(); return; }
    const delch = e.target.closest("[data-delch]");
    if (delch) {
      const sid = $("#a-chsub") && $("#a-chsub").value;
      if (sid && QE.adm.chapters[sid]) { delete QE.adm.chapters[sid][delch.dataset.delch]; QE.persistAdmin(); toast("Chapter deleted", "", "ok"); renderAdminBody(); }
    }
  });

  /* ==========================================================================
     INIT
     ======================================================================= */
  function init() {
    applyTheme(QE.load(QE.K.theme, "dark"));
    renderHome();
    renderSubjects();
    initFlashPickers();
    renderMocks();
    setupReveal();
    // deep-link: #subjects / #flashcards etc.
    const h = (location.hash || "").replace("#", "");
    if (views[h]) showView(h); else animateCounters();
  }
  init();
})();
