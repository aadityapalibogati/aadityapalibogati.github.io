/* ============================================================================
   QUIZ · FLASHCARD & EXAM PREP PLATFORM — quiz.js
   Core engine: storage, question selection, quiz runner, results,
   flashcards (with spaced repetition), mock exams, student dashboard.
   ========================================================================== */
window.QE = (function () {
  "use strict";
  const Q = window.QZ;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const uid = p => p + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const todayKey = (d) => { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

  /* ---------------- storage ---------------- */
  const K = { prog: "apb:quiz_prog_v1", admin: "apb:quiz_admin_v1", theme: "apb:quiz_theme" };
  function load(key, def) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* quota */ } }

  const DEFAULT_PROG = {
    attempts: [],            // finished quizzes
    flash: { learned: [], hard: [], book: [], srs: {} },
    streak: { days: [], last: "" },
    wrongIds: [],            // question ids answered wrong (deduped)
    recent: [],              // recent subjects
    resume: null,            // unfinished quiz snapshot
    seen: 0
  };
  let prog = Object.assign({}, DEFAULT_PROG, load(K.prog, {}));
  prog.flash = Object.assign({ learned: [], hard: [], book: [], srs: {} }, prog.flash || {});
  function persist() { save(K.prog, prog); }

  /* ---------------- admin data ---------------- */
  const DEFAULT_ADMIN = { pass: null, subjects: [], chapters: {}, questions: [], flashcards: [], mocks: [] };
  let adm = Object.assign({}, DEFAULT_ADMIN, load(K.admin, {}));
  adm.subjects = adm.subjects || []; adm.chapters = adm.chapters || {}; adm.questions = adm.questions || [];
  adm.flashcards = adm.flashcards || []; adm.mocks = adm.mocks || [];
  function persistAdmin() { save(K.admin, adm); }

  /* ---------------- merged data ---------------- */
  function subjects() {
    const custom = adm.subjects.map(s => ({
      id: s.id, name: s.name, icon: s.icon || "📚", cat: s.cat || "custom",
      blurb: s.blurb || "Custom subject added by the administrator.",
      modes: s.modes || ["concept", "theory"],
      ch: Object.assign({}, (Q.subject(s.id) || {}).ch, adm.chapters[s.id] || {}),
      lv: { default: Object.keys(Object.assign({}, (Q.subject(s.id) || {}).ch, adm.chapters[s.id] || {})) },
      custom: true
    }));
    return Q.SUBJECTS.concat(custom);
  }
  const subject = id => subjects().find(s => s.id === id);
  function questions() { return (Q.QUESTIONS || []).concat(adm.questions); }
  function flashcards() { return (Q.FLASHCARDS || []).concat(adm.flashcards); }
  function mocks() { return (Q.MOCKS || []).concat(adm.mocks); }
  const catOf = id => Q.CATEGORIES.find(c => c.id === id) || { id: "custom", title: "Custom", icon: "📚", color: "#4f8cff" };

  function chaptersFor(sub, level) { return Q.chaptersFor(subject(sub) || { ch: {}, lv: {} }, level); }
  function questionCount(subId) { return questions().filter(q => q.sub === subId).length; }
  function flashCount(subId) { return flashcards().filter(c => c.sub === subId).length; }

  /* ---------------- question selection ---------------- */
  /**
   * opts: { sub: [ids] | id, level, mode, count, diff, ch: [chapterIds] }
   * Returns { list, relaxed, wanted }
   */
  function pickQuestions(opts) {
    if (opts.ids && opts.ids.length) {
      const byId = {}; questions().forEach(q => byId[q.id] = q);
      const list = shuffle(opts.ids.map(id => byId[id]).filter(Boolean));
      return { list, relaxed: false, available: list.length, wanted: opts.ids.length };
    }
    const subs = Array.isArray(opts.sub) ? opts.sub : [opts.sub];
    const base = questions().filter(q =>
      subs.includes(q.sub) &&
      (!opts.ch || !opts.ch.length || opts.ch.includes(q.ch)) &&
      (q.lvl === "any" || !q.lvl || q.lvl === opts.level || opts.level === "custom" || q.lvl === "competitive"));
    const wantMode = opts.mode && opts.mode !== "both";
    const modeOk = q => !wantMode || q.mode === opts.mode;
    const diffOk = q => !opts.diff || opts.diff === "mixed" || q.diff === opts.diff;
    let pool = base.filter(q => modeOk(q) && diffOk(q));
    let relaxed = false;
    if (pool.length < opts.count) { pool = base.filter(diffOk); relaxed = relaxed || wantMode; }
    if (pool.length < opts.count) { pool = base.filter(modeOk); relaxed = relaxed || (opts.diff && opts.diff !== "mixed"); }
    if (pool.length < opts.count) { pool = base; relaxed = true; }
    const picked = shuffle(pool).slice(0, opts.count);
    return { list: picked, relaxed, available: pool.length, wanted: opts.count };
  }

  /* ---------------- answer checking ---------------- */
  function normalize(s) { return String(s == null ? "" : s).trim().toLowerCase().replace(/\s+/g, " ").replace(/[.,!?]+$/, ""); }
  function checkAnswer(q, ans) {
    if (ans == null || ans === "") return false;
    if (q.type === "mcq" || q.type === "tf") return Number(ans) === Number(q.a);
    if (q.type === "fill") return normalize(ans) === normalize(q.a);
    if (q.type === "num") {
      const v = parseFloat(String(ans).replace(/[^\d.\-]/g, ""));
      if (isNaN(v)) return false;
      const tol = q.tol == null ? 0 : q.tol;
      return Math.abs(v - Number(q.a)) <= tol + 1e-9;
    }
    if (q.type === "match") {
      if (!q.pairs || !ans) return false;
      return q.pairs.every((p, i) => ans[i] === p.r);
    }
    return false;
  }
  function answerText(q, ans) {
    if (ans == null || ans === "") return "—";
    if (q.type === "mcq" || q.type === "tf") return q.o ? (q.o[ans] || "—") : "—";
    if (q.type === "match" && q.pairs) return q.pairs.map((p, i) => (q.o && q.o[ans[i]]) || ans[i] || "?").join(", ");
    return String(ans) + (q.u ? " " + q.u : "");
  }
  function correctText(q) {
    if (q.type === "mcq" || q.type === "tf") return q.o ? q.o[q.a] : "—";
    if (q.type === "match" && q.pairs) return q.pairs.map(p => p.l + " → " + p.r).join("; ");
    return String(q.a) + (q.u ? " " + q.u : "");
  }

  /* ---------------- streak ---------------- */
  function touchStreak() {
    const t = todayKey();
    if (prog.streak.last === t) return;
    const y = todayKey(new Date(Date.now() - 864e5));
    prog.streak.days = (prog.streak.days || []).filter(d => d >= todayKey(new Date(Date.now() - 6 * 864e5)));
    if (prog.streak.last === y) { /* continue */ }
    else prog.streak.days = [];
    if (!prog.streak.days.includes(t)) prog.streak.days.push(t);
    prog.streak.last = t;
    persist();
  }
  function streakCount() {
    const days = (prog.streak.days || []).slice().sort();
    if (!days.length) return 0;
    let n = 1;
    for (let i = days.length - 1; i > 0; i--) {
      const a = Date.parse(days[i]), b = Date.parse(days[i - 1]);
      if (Math.round((a - b) / 864e5) === 1) n++; else break;
    }
    return n;
  }

  /* ---------------- quiz session ---------------- */
  let session = null;

  function startQuiz(cfg) {
    const sel = pickQuestions(cfg);
    if (!sel.list.length) return null;
    session = {
      id: uid("qz"),
      kind: cfg.kind || "quiz",             // quiz | mock
      title: cfg.title || "Practice Quiz",
      sub: cfg.sub, level: cfg.level, mode: cfg.mode, diff: cfg.diff,
      list: sel.list,
      answers: sel.list.map(() => null),
      checked: sel.list.map(() => false),
      flags: sel.list.map(() => false),
      idx: 0, startedAt: Date.now(), endedAt: null,
      seconds: cfg.seconds || 0,            // 0 = count-up
      remaining: cfg.seconds || 0,
      relaxed: sel.relaxed, available: sel.available, wanted: sel.wanted,
      locked: false
    };
    return session;
  }
  const getSession = () => session;
  function endSession() { session = null; }

  function saveResume() {
    if (!session || session.kind !== "quiz") return;
    prog.resume = JSON.parse(JSON.stringify({
      cfg: { sub: session.sub, level: session.level, mode: session.mode, diff: session.diff, title: session.title },
      ids: session.list.map(q => q.id), answers: session.answers, checked: session.checked,
      flags: session.flags, idx: session.idx, at: Date.now()
    }));
    persist();
  }
  function clearResume() { prog.resume = null; persist(); }
  function loadResume() {
    if (!prog.resume) return null;
    const byId = {}; questions().forEach(q => byId[q.id] = q);
    const list = prog.resume.ids.map(id => byId[id]).filter(Boolean);
    if (list.length < prog.resume.ids.length * 0.6) { clearResume(); return null; }
    return Object.assign({}, prog.resume, { list });
  }

  function markSeen() { prog.seen = (prog.seen || 0) + 1; persist(); }

  /* ---------------- finish + results ---------------- */
  function finishQuiz() {
    if (!session) return null;
    session.endedAt = Date.now();
    const s = session;
    const total = s.list.length;
    let correct = 0, wrong = 0, skipped = 0, marks = 0;
    const detail = s.list.map((q, i) => {
      const ok = s.checked[i] && checkAnswer(q, s.answers[i]);
      if (s.checked[i] && ok) { correct++; marks += q.marks || 1; }
      else if (s.checked[i]) wrong++;
      else skipped++;
      if (s.checked[i] && !ok) recordWrong(q.id);
      return { id: q.id, ok, answered: s.checked[i], answer: s.answers[i] };
    });
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const accuracy = (correct + wrong) ? Math.round((correct / (correct + wrong)) * 100) : 0;
    const secs = Math.max(1, Math.round((s.endedAt - s.startedAt) / 1000));
    const perf = Q.PERF.find(p => pct >= p[0]) || Q.PERF[Q.PERF.length - 1];
    const attempt = {
      id: s.id, kind: s.kind, title: s.title, at: s.endedAt,
      sub: Array.isArray(s.sub) ? s.sub[0] : s.sub, subCount: Array.isArray(s.sub) ? s.sub.length : 1,
      level: s.level, mode: s.mode, diff: s.diff,
      total, correct, wrong, skipped, marks, pct, accuracy, seconds: secs,
      levelName: perf[1], levelIcon: perf[2], levelColor: perf[3],
      detail
    };
    prog.attempts.unshift(attempt);
    prog.attempts = prog.attempts.slice(0, 200);
    const subj = Array.isArray(s.sub) ? s.sub[0] : s.sub;
    if (subj) { prog.recent = [subj].concat((prog.recent || []).filter(x => x !== subj)).slice(0, 8); }
    touchStreak();
    clearResume();
    persist();
    session = null;
    return attempt;
  }

  function recordWrong(id) {
    if (!prog.wrongIds.includes(id)) prog.wrongIds.push(id);
    prog.wrongIds = prog.wrongIds.slice(-400);
    persist();
  }

  function stats() {
    const a = prog.attempts;
    const totalQ = a.reduce((n, x) => n + x.total, 0);
    const totalC = a.reduce((n, x) => n + x.correct, 0);
    return {
      quizzes: a.length,
      questions: totalQ,
      correct: totalC,
      avg: a.length ? Math.round(a.reduce((n, x) => n + x.pct, 0) / a.length) : 0,
      best: a.length ? Math.max.apply(null, a.map(x => x.pct)) : 0,
      streak: streakCount(),
      wrong: (prog.wrongIds || []).length,
      learned: prog.flash.learned.length,
      bookmarks: prog.flash.book.length,
      time: a.reduce((n, x) => n + (x.seconds || 0), 0)
    };
  }

  /* ---------------- achievements ---------------- */
  const ACH = [
    { id: "first", icon: "🌱", name: "First Steps", desc: "Complete your first quiz", test: s => s.quizzes >= 1 },
    { id: "ten", icon: "🔟", name: "Quiz Regular", desc: "Complete 10 quizzes", test: s => s.quizzes >= 10 },
    { id: "ace", icon: "💯", name: "Perfect Score", desc: "Score 100% in a quiz", test: () => prog.attempts.some(a => a.pct === 100) },
    { id: "streak3", icon: "🔥", name: "3-Day Streak", desc: "Practise 3 days in a row", test: s => s.streak >= 3 },
    { id: "streak7", icon: "⚡", name: "Week Warrior", desc: "Practise 7 days in a row", test: s => s.streak >= 7 },
    { id: "sharp", icon: "🎯", name: "Sharpshooter", desc: "90%+ average accuracy", test: s => s.quizzes >= 3 && s.avg >= 90 },
    { id: "cards", icon: "🃏", name: "Card Master", desc: "Learn 20 flashcards", test: s => s.learned >= 20 },
    { id: "mock", icon: "📝", name: "Exam Ready", desc: "Finish a mock test", test: () => prog.attempts.some(a => a.kind === "mock") },
    { id: "warrior", icon: "🛡️", name: "Wrong Fighter", desc: "Review 25 wrong answers", test: s => s.wrong >= 25 },
    { id: "marathon", icon: "🏃", name: "Marathon", desc: "Answer 250 questions", test: s => s.questions >= 250 },
    { id: "book", icon: "⭐", name: "Collector", desc: "Bookmark 10 flashcards", test: s => s.bookmarks >= 10 },
    { id: "explorer", icon: "🧭", name: "Explorer", desc: "Practise 8 different subjects", test: () => new Set(prog.attempts.map(a => a.sub)).size >= 8 }
  ];
  function achievements() { const s = stats(); return ACH.map(a => Object.assign({}, a, { on: !!a.test(s) })); }

  /* ---------------- flashcards ---------------- */
  function pickCards(opts) {
    let pool = flashcards().filter(c => c.sub === opts.sub &&
      (!opts.ch || !opts.ch.length || opts.ch.includes(c.ch)) &&
      (!opts.type || opts.type === "all" || c.type === opts.type));
    if (!opts.ch || !opts.ch.length) {
      const subs = flashcards().filter(c => c.sub === opts.sub);
      if (pool.length < 3 && subs.length > pool.length) pool = subs;
    }
    return shuffle(pool);
  }
  function srsOf(id) { return prog.flash.srs[id] || { ef: 2.5, iv: 0, due: 0, reps: 0 }; }
  function srsRate(id, grade) {
    // grade: again | hard | good | easy  (SM-2 lite)
    const s = srsOf(id);
    let { ef, iv, reps } = s;
    if (grade === "again") { reps = 0; iv = 0; ef = Math.max(1.3, ef - 0.2); }
    else {
      const q = grade === "hard" ? 3 : grade === "good" ? 4 : 5;
      ef = Math.max(1.3, ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
      reps += 1;
      if (reps === 1) iv = 1; else if (reps === 2) iv = 3; else iv = Math.round(iv * ef);
      if (grade === "easy") iv = Math.round(iv * 1.3);
      if (grade === "hard") iv = Math.max(1, Math.round(iv * 0.7));
    }
    prog.flash.srs[id] = { ef: Math.round(ef * 100) / 100, iv, due: Date.now() + iv * 864e5, reps };
    persist();
    return prog.flash.srs[id];
  }
  function toggleList(listName, id) {
    const arr = prog.flash[listName];
    const i = arr.indexOf(id);
    if (i >= 0) arr.splice(i, 1); else arr.push(id);
    persist();
    return i < 0;
  }

  /* ---------------- mock helpers ---------------- */
  function buildMockFromBank(subId, level, count) {
    return pickQuestions({ sub: subId, level, mode: "both", count, diff: "mixed" }).list;
  }

  /* ---------------- review helpers ---------------- */
  function wrongQuestions() {
    const byId = {}; questions().forEach(q => byId[q.id] = q);
    return (prog.wrongIds || []).map(id => byId[id]).filter(Boolean);
  }

  /* ---------------- csv import (admin) ---------------- */
  function parseCSV(text) {
    const rows = []; let row = [], cur = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; }
        else if (c === '"') q = false;
        else cur += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(cur); cur = ""; }
      else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; }
      else if (c !== "\r") cur += c;
    }
    if (cur.length || row.length) { row.push(cur); rows.push(row); }
    return rows.filter(r => r.some(x => String(x).trim() !== ""));
  }
  /**
   * CSV columns: subject, chapter, level, type, difficulty, question,
   *              optionA, optionB, optionC, optionD, answer, explanation
   * type: mcq | tf | fill ; answer: index 0-3 for mcq, True/False for tf, text for fill
   */
  function importQuestions(csv) {
    const rows = parseCSV(csv);
    if (!rows.length) return { added: 0, errors: ["Empty file"] };
    const head = rows[0].map(h => h.trim().toLowerCase());
    const hasHeader = head.includes("question");
    const data = hasHeader ? rows.slice(1) : rows;
    const added = []; const errors = [];
    data.forEach((r, i) => {
      try {
        const g = idx => (r[idx] || "").trim();
        const subId = g(0), ch = g(1), lvl = g(2) || "any";
        const type = (g(3) || "mcq").toLowerCase();
        const diff = (g(4) || "medium").toLowerCase();
        const qtext = g(5);
        const sub = subject(subId);
        if (!sub) { errors.push("Row " + (i + 1) + ": unknown subject '" + subId + "'"); return; }
        if (!qtext) { errors.push("Row " + (i + 1) + ": empty question"); return; }
        const chId = ch || Object.keys(sub.ch)[0];
        const q = {
          id: uid("imp"), sub: subId, ch: chId, lvl,
          mode: sub.modes && sub.modes.includes("formula") ? "theory" : "theory",
          diff: ["easy", "medium", "hard"].includes(diff) ? diff : "medium",
          type: type === "tf" ? "tf" : type === "fill" ? "fill" : "mcq",
          q: qtext, e: g(11) || ""
        };
        if (q.type === "tf") { q.o = ["True", "False"]; q.a = /^false$/i.test(g(10)) ? 1 : 0; }
        else if (q.type === "fill") { q.a = g(10); if (!q.a) { errors.push("Row " + (i + 1) + ": missing answer"); return; } }
        else {
          q.o = [g(6), g(7), g(8), g(9)].map(x => x || "—");
          const a = parseInt(g(10), 10);
          if (isNaN(a) || a < 0 || a > 3) { errors.push("Row " + (i + 1) + ": answer must be 0-3"); return; }
          q.a = a;
        }
        adm.questions.push(q); added.push(q);
      } catch (e) { errors.push("Row " + (i + 1) + ": " + e.message); }
    });
    if (added.length) persistAdmin();
    return { added: added.length, errors };
  }

  /* ---------------- admin password (SHA-256, client-side) ---------------- */
  async function hashPass(p) {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("apb-quiz::" + p));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    } catch (e) { // fallback djb2
      let h = 5381; const s = "apb-quiz::" + p;
      for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
      return "fb" + h.toString(16);
    }
  }
  async function ensureAdminPass() {
    if (!adm.pass) { adm.pass = await hashPass("admin123"); persistAdmin(); }
  }
  async function adminLogin(p) {
    await ensureAdminPass();
    return (await hashPass(p)) === adm.pass;
  }
  async function adminSetPass(p) { adm.pass = await hashPass(p); persistAdmin(); }

  return {
    $, $$, esc, clamp, shuffle, uid, todayKey, load, save, K,
    get prog() { return prog; }, persist,
    get adm() { return adm; }, persistAdmin,
    subjects, subject, questions, flashcards, mocks, catOf, chaptersFor, questionCount, flashCount,
    pickQuestions, checkAnswer, answerText, correctText, normalize,
    startQuiz, getSession, endSession, finishQuiz, saveResume, clearResume, loadResume, markSeen,
    recordWrong, stats, achievements, wrongQuestions,
    pickCards, srsOf, srsRate, toggleList,
    touchStreak, streakCount, buildMockFromBank,
    parseCSV, importQuestions, hashPass, ensureAdminPass, adminLogin, adminSetPass,
    DEFAULT_PROG, ACH
  };
})();
