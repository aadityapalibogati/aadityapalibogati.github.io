/* ==========================================================================
   ADITYA — ADMIN DASHBOARD · admin.js
   Vanilla JS · localStorage data layer shared with script.js
   Keys: apb:data_v1 · apb:analytics_v1 · apb:admin_v1 · apb:session (sessionStorage)
   ========================================================================== */
(function () {
"use strict";

/* ==========================================================================
   1. CONSTANTS · DEFAULTS (replicated from script.js)
   ========================================================================== */
const DATA_KEY      = "apb:data_v1";
const ANALYTICS_KEY = "apb:analytics_v1";
const ADMIN_KEY     = "apb:admin_v1";
const SESSION_KEY   = "apb:session";
const SESSION_TTL   = 30 * 60 * 1000; /* 30 minutes, sliding */

const SOCIAL_DEFAULTS = [
  { id: "whatsapp",  name: "WhatsApp",   slug: "whatsapp",  color: "#25D366", url: "https://wa.me/9779763835564" },
  { id: "facebook",  name: "Facebook",   slug: "facebook",  color: "#1877F2", url: "https://www.facebook.com/aditya_pali" },
  { id: "instagram", name: "Instagram",  slug: "instagram", color: "#E4405F", url: "https://www.instagram.com/aditya_pali" },
  { id: "tiktok",    name: "TikTok",     slug: "tiktok",    color: "#69C9D0", url: "https://www.tiktok.com/@aditya_pali" },
  { id: "youtube",   name: "YouTube",    slug: "youtube",   color: "#FF0000", url: "https://www.youtube.com/@aditya_pali" },
  { id: "snapchat",  name: "Snapchat",   slug: "snapchat",  color: "#FFC300", url: "https://www.snapchat.com/add/aditya_pali" },
  { id: "telegram",  name: "Telegram",   slug: "telegram",  color: "#26A5E4", url: "https://t.me/aditya_pali" },
  { id: "messenger", name: "Messenger",  slug: "messenger", color: "#00B2FF", url: "https://m.me/aditya_pali" }
];

const DEFAULT_DATA = {
  profile: {
    fullName: "Aditya Pali Bogati",
    tagline: "My Digital World",
    headline: "WELCOME TO MY DIGITAL WORLD.",
    subtitle: "Discover My Journey, Creativity, Projects & Digital Presence.",
    location: "Mahendranagar, Nepal",
    website: "",
    email: "aadityapalibogati@gmail.com",
    whatsapp: "9779763835564",
    whatsappMessage: "Hello Aditya! I found your website and would love to connect.",
    photo: "assets/profile.jpg",
    intro: "I'm Aditya Pali Bogati, a curious creator from Mahendranagar, Nepal. I love exploring technology, building things for the web, experimenting with AI and telling stories through video. This website is my digital home — a place where my journey, creativity and projects come together.",
    education: "Student at Far Western University — currently in the first semester.",
    interests: "Web development, programming, artificial intelligence, video creation and creative design.",
    ambitions: "To keep learning every day, build meaningful digital products and grow into a skilled, impactful technologist.",
    achievements: "",
    footerIntro: "Creator, learner and builder from Mahendranagar, Nepal. Welcome to my digital world."
  },
  timeline: [
    { id: "t1", date: "2026", title: "My digital world goes live", text: "I built this personal website to share my journey, creativity and projects with the world." }
  ],
  skills: [
    { id: "s1", name: "HTML", category: "Web", level: 55, note: "Structuring clean, semantic web pages." },
    { id: "s2", name: "CSS", category: "Web", level: 55, note: "Styling modern, responsive interfaces." },
    { id: "s3", name: "JavaScript", category: "Web", level: 45, note: "Making websites interactive and alive." },
    { id: "s4", name: "Web Development", category: "Web", level: 50, note: "Learning how full websites are built." },
    { id: "s5", name: "Programming Basics", category: "Code", level: 45, note: "Practising logic and problem solving." },
    { id: "s6", name: "AI Tools", category: "AI", level: 40, note: "Exploring AI-assisted creation workflows." },
    { id: "s7", name: "Video Creation", category: "Creative", level: 40, note: "Planning, recording and editing videos." },
    { id: "s8", name: "Creative Design", category: "Creative", level: 45, note: "Experimenting with visuals and layout." },
    { id: "s9", name: "Digital Literacy", category: "Essentials", level: 65, note: "Files, cloud, online safety and the everyday digital tools of study and work." },
    { id: "s10", name: "Time Management", category: "Essentials", level: 60, note: "Planning semesters, beating deadlines with schedules and focused work blocks." },
    { id: "s11", name: "Communication & Presenting", category: "Communication", level: 55, note: "Explaining ideas clearly in class, presentations and group projects." },
    { id: "s12", name: "Research & Academic Writing", category: "Communication", level: 50, note: "Finding credible sources, citing properly and structuring reports." },
    { id: "s13", name: "English Proficiency", category: "Communication", level: 60, note: "Reading, writing and understanding academic and professional English." }
  ],
  achievements: [],
  projects: [
    {
      id: "p1", title: "My Personal Website", category: "web", placeholder: false,
      description: "My own digital world — a futuristic, fully interactive portfolio with gallery, social hub, digital identity card and AI assistant. (You are looking at it!)",
      image: "", tech: ["HTML", "CSS", "JavaScript"], live: "#home", github: "", date: "2026", featured: true
    },
    {
      id: "p2", title: "Smart Study Notes", category: "web", placeholder: false,
      description: "All BSc CSIT notes and past papers of the Central Department of CSIT, Farwestern University of Sudurpashim — 1st to 8th semester. Every semester opens into its own Notes and Past Papers folders, one file slot per course, with the official syllabus one click away.",
      image: "", tech: ["HTML", "CSS", "JavaScript"], live: "", github: "", date: "2026", featured: true
    },
    {
      id: "p3", title: "CGPA & Grade Calculator", category: "programming", placeholder: false,
      description: "Six calculators in one — GPA, SGPA, credit-weighted CGPA, percentage conversion, letter grades and a target-CGPA predictor, with an editable grading system (4.0 / 5.0 / 10.0 / percentage / custom), animated charts, semester trends and a downloadable PDF report. Works offline, no login.",
      image: "", tech: ["JavaScript"], live: "", github: "", date: "2026", featured: false
    },
    {
      id: "p4", title: "Class Timetable & Exam Countdown", category: "web", placeholder: false,
      description: "A weekly timetable builder with class reminders, an exam countdown and a “what's next” bar — designed around real university schedules and free periods.",
      image: "", tech: ["HTML", "CSS", "JavaScript"], live: "", github: "", date: "2026", featured: false
    },
    {
      id: "p5", title: "Student Resume Builder", category: "programming", placeholder: false,
      description: "Fill in your education, experience and skills once in a drag-and-drop editor, pick from 39 real resume and CV templates and export a print-ready PDF or editable Word file — made for first internships, scholarship forms and part-time applications.",
      image: "", tech: ["JavaScript"], live: "student-resume-builder/builder.html", github: "", date: "2026", featured: false
    },
    {
      id: "p6", title: "Quiz & Flashcard Trainer", category: "ai", placeholder: false,
      description: "A complete exam-preparation platform: pick a subject, class and chapter, choose formula or theory mode, and practise with instant green-tick / red-cross feedback, smart flashcards with spaced repetition, timed mock tests, results analysis and a personal learning dashboard.",
      image: "", tech: ["JavaScript", "AI"], live: "quiz-flashcard-trainer/quiz.html", github: "", date: "2026", featured: false
    },
    {
      id: "p7", title: "Student Budget Tracker", category: "programming", placeholder: false,
      description: "Track pocket money, canteen spends and savings goals with simple charts — see exactly where your money goes each month and where to cut back.",
      image: "", tech: ["HTML", "CSS", "JavaScript"], live: "", github: "", date: "2026", featured: false
    }
  ],
  gallery: [
    { id: "g1", src: "assets/portrait.jpg", caption: "Aditya Pali Bogati — Mahendranagar, Nepal", category: "Portrait", placeholder: false }
  ],
  socials: SOCIAL_DEFAULTS.map(s => ({ ...s, url: s.url || "", followers: "" })),
  site: {
    theme: "dark",
    accent: "blue",
    language: "en",
    notifications: [],
    logoText: "Aditya.",
    fbAppId: "",
    emailjs: {
      publicKey: "",
      serviceId: "",
      templateId: "",
      confirmTemplateId: "",
      toEmail: "aadityapalibogati@gmail.com"
    }
  },
  messages: []
};

/* ==========================================================================
   2. UTILITIES
   ========================================================================== */
function $(sel, root) { try { return (root || document).querySelector(sel); } catch (e) { return null; } }
function $$(sel, root) { try { return Array.from((root || document).querySelectorAll(sel)); } catch (e) { return []; } }
function el(id) { return document.getElementById(id); }
function val(id) { const e = el(id); return e ? String(e.value) : ""; }
function on(id, ev, fn) { const e = el(id); if (e) e.addEventListener(ev, fn); }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function uid() { return "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function clampLevel(n) { n = Number(n); if (isNaN(n)) return 0; return Math.max(0, Math.min(100, Math.round(n))); }
function clone(obj) { try { return JSON.parse(JSON.stringify(obj)); } catch (e) { return {}; } }
function today() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function emptyState(title, sub) {
  return `<div class="adm-empty"><b>${esc(title)}</b>${esc(sub || "")}</div>`;
}
function setErr(errId, inputId, msg) {
  const e = el(errId); if (e) { e.textContent = msg || ""; e.hidden = !msg; }
  const i = el(inputId); if (i) i.classList.toggle("invalid", !!msg);
}
function download(filename, text, mime) {
  try {
    const blob = new Blob([text], { type: mime || "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(() => { try { a.remove(); URL.revokeObjectURL(url); } catch (e) {} }, 800);
    return true;
  } catch (e) {
    console.warn("[admin] download failed", e);
    toast("Download failed", "Your browser blocked the file download.", "error");
    return false;
  }
}

/* ---- toasts ---- */
function toast(title, msg, type, ms) {
  const stack = el("adm-toast-stack");
  if (!stack) return;
  try {
    const node = document.createElement("div");
    node.className = "adm-toast" + (type === "success" || type === "error" ? " " + type : "");
    const b = document.createElement("b");
    b.textContent = String(title == null ? "" : title);
    node.appendChild(b);
    if (msg) {
      const s = document.createElement("span");
      s.textContent = String(msg);
      node.appendChild(s);
    }
    stack.appendChild(node);
    setTimeout(() => {
      node.classList.add("out");
      setTimeout(() => { try { node.remove(); } catch (e) {} }, 420);
    }, ms || 4200);
  } catch (e) { console.warn("[admin] toast failed", e); }
}

/* ==========================================================================
   3. DATA LAYER (same deep-merge semantics as script.js)
   ========================================================================== */
function deepMerge(base, extra) {
  if (Array.isArray(base)) return Array.isArray(extra) ? extra : base;
  if (base && typeof base === "object") {
    const out = { ...base };
    if (extra && typeof extra === "object") {
      Object.keys(extra).forEach(k => {
        out[k] = (base[k] && typeof base[k] === "object" && !Array.isArray(base[k]))
          ? deepMerge(base[k], extra[k]) : extra[k];
      });
    }
    return out;
  }
  return extra !== undefined ? extra : base;
}

function normalizeSocials(d) {
  if (!d || typeof d !== "object") return d;
  const stored = Array.isArray(d.socials) ? d.socials : [];
  d.socials = SOCIAL_DEFAULTS.map(def => {
    let found = null;
    for (let i = 0; i < stored.length; i++) {
      if (stored[i] && stored[i].id === def.id) { found = stored[i]; break; }
    }
    return {
      id: def.id, name: def.name, slug: def.slug, color: def.color,
      url: found && typeof found.url === "string" ? found.url : "",
      followers: found && found.followers != null ? String(found.followers) : ""
    };
  });
  ["timeline", "skills", "achievements", "projects", "gallery", "messages"].forEach(k => {
    if (!Array.isArray(d[k])) d[k] = Array.isArray(DEFAULT_DATA[k]) ? clone(DEFAULT_DATA[k]) : [];
  });
  if (!d.site || typeof d.site !== "object") d.site = clone(DEFAULT_DATA.site);
  if (!Array.isArray(d.site.notifications)) d.site.notifications = [];
  if (!d.profile || typeof d.profile !== "object") d.profile = clone(DEFAULT_DATA.profile);
  return d;
}

function loadData() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    const data = raw ? deepMerge(clone(DEFAULT_DATA), JSON.parse(raw)) : clone(DEFAULT_DATA);
    return migrateContent(normalizeSocials(data));
  } catch (e) {
    console.warn("[admin] could not read site data, using defaults", e);
    return migrateContent(normalizeSocials(clone(DEFAULT_DATA)));
  }
}
function migrateContent(d) {
  // One-time refresh of untouched default projects/skills (mirrors script.js)
  try {
    if (localStorage.getItem("apb:content_v1") !== "1") {
      const OLD_P = ["My Personal Website", "Your Next Project", "Creative / AI Experiment"];
      if (Array.isArray(d.projects) && d.projects.length === OLD_P.length &&
          d.projects.every((p, i) => p && p.title === OLD_P[i])) {
        d.projects = clone(DEFAULT_DATA.projects);
      }
      const OLD_S = ["HTML", "CSS", "JavaScript", "Web Development", "Programming Basics", "AI Tools", "Video Creation", "Creative Design"];
      if (Array.isArray(d.skills) && d.skills.length === OLD_S.length &&
          d.skills.every((s, i) => s && s.name === OLD_S[i])) {
        d.skills = clone(DEFAULT_DATA.skills);
      }
      localStorage.setItem("apb:content_v1", "1");
    }
  } catch (e) { /* ignore */ }
  // One-time description refresh for the upgraded calculator (mirrors script.js)
  try {
    if (localStorage.getItem("apb:desc_p3_v1") !== "1") {
      const OLD_D = "Enter credits and grades per semester and instantly see CGPA, percentage and the grades you need next semester to reach your target — built for university result days.";
      const p3 = Array.isArray(d.projects) && d.projects.find(p => p && p.id === "p3");
      const defP3 = DEFAULT_DATA.projects.find(p => p.id === "p3");
      if (p3 && defP3 && p3.description === OLD_D) p3.description = defP3.description;
      localStorage.setItem("apb:desc_p3_v1", "1");
    }
  } catch (e) { /* ignore */ }
  // One-time wiring of the Student Resume Builder project to the real app in
  // student-resume-builder/ (mirrors script.js)
  try {
    if (localStorage.getItem("apb:p5_live_v1") !== "1") {
      const OLD_D = "Fill in your education, projects and skills once and export a clean, printable CV — made for first internships, scholarship forms and part-time applications.";
      const p5 = Array.isArray(d.projects) && d.projects.find(p => p && p.id === "p5");
      const defP5 = DEFAULT_DATA.projects.find(p => p.id === "p5");
      if (p5 && defP5) {
        if (!p5.live) p5.live = defP5.live;
        if (p5.description === OLD_D) p5.description = defP5.description;
      }
      localStorage.setItem("apb:p5_live_v1", "1");
    }
  } catch (e) { /* ignore */ }
  // One-time wiring of the Quiz & Flashcard Trainer project (mirrors script.js)
  try {
    if (localStorage.getItem("apb:p6_live_v1") !== "1") {
      const OLD_D = "Practice with active-recall quizzes and spaced repetition that adapts to what you keep getting wrong — so revision time goes where it matters most.";
      const p6 = Array.isArray(d.projects) && d.projects.find(p => p && p.id === "p6");
      const defP6 = DEFAULT_DATA.projects.find(p => p.id === "p6");
      if (p6 && defP6) {
        if (!p6.live) p6.live = defP6.live;
        if (p6.description === OLD_D) p6.description = defP6.description;
      }
      localStorage.setItem("apb:p6_live_v1", "1");
    }
  } catch (e) { /* ignore */ }
  return d;
}

function saveData() {
  try {
    localStorage.setItem(DATA_KEY, JSON.stringify(DATA));
    return true;
  } catch (e) {
    console.warn("[admin] save failed", e);
    toast("Storage full", "Could not save — delete large photos or export a backup first.", "error", 6500);
    return false;
  }
}

let DATA = loadData();

function loadAnalytics() {
  try { return JSON.parse(localStorage.getItem(ANALYTICS_KEY)) || null; } catch (e) { return null; }
}

/* ==========================================================================
   4. IMAGE RESIZE HELPERS
   ========================================================================== */
function fileToDataUrl(file, opts) {
  opts = opts || {};
  const maxSide = opts.maxSide || 0;
  const maxWidth = opts.maxWidth || 0;
  const quality = opts.quality == null ? 0.8 : opts.quality;
  const bg = opts.bg || null;
  return new Promise((resolve, reject) => {
    if (!file || typeof FileReader === "undefined") { reject(new Error("No file")); return; }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not decode image"));
      img.onload = () => {
        try {
          let w = img.naturalWidth || img.width || 0;
          let h = img.naturalHeight || img.height || 0;
          if (!w || !h) { reject(new Error("Invalid image")); return; }
          let scale = 1;
          if (maxSide && Math.max(w, h) > maxSide) scale = maxSide / Math.max(w, h);
          if (maxWidth && w * scale > maxWidth) scale = maxWidth / w;
          const cw = Math.max(1, Math.round(w * scale));
          const ch = Math.max(1, Math.round(h * scale));
          const canvas = document.createElement("canvas");
          canvas.width = cw; canvas.height = ch;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch); }
            ctx.drawImage(img, 0, 0, cw, ch);
          }
          resolve(canvas.toDataURL("image/jpeg", quality));
        } catch (e) { reject(e); }
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

/* ==========================================================================
   5. AUTH (client-side: SHA-256 + salt, djb2 fallback, sliding session)
   ========================================================================== */
function subtleAvailable() {
  try { return !!(window.crypto && window.crypto.subtle && window.crypto.subtle.digest && typeof TextEncoder !== "undefined"); }
  catch (e) { return false; }
}

function djb2Hash(str) {
  let h1 = 5381, h2 = 52711;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    h1 = (((h1 * 33) ^ c) >>> 0);
    h2 = (((h2 * 31) + c) >>> 0);
  }
  let h3 = 2166136261, h4 = 52711;
  for (let i = str.length - 1; i >= 0; i--) {
    const c = str.charCodeAt(i);
    h3 = (((h3 ^ c) * 16777619) >>> 0);
    h4 = (((h4 * 33) ^ c) >>> 0);
  }
  return [h1, h2, h3, h4].map(h => (h >>> 0).toString(16).padStart(8, "0")).join("");
}

/* returns hex hash, or null when it cannot be produced */
async function hashPassword(salt, password, alg) {
  const input = String(salt || "") + String(password || "");
  const useDjb2 = alg === "djb2" || !subtleAvailable();
  if (!useDjb2) {
    try {
      const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    } catch (e) {
      console.warn("[admin] SHA-256 failed, falling back to djb2", e);
      return djb2Hash(input);
    }
  }
  if (alg === "sha256") {
    /* stored hash needs crypto.subtle but we are in an insecure context */
    return null;
  }
  console.warn("[admin] crypto.subtle is unavailable (insecure context). Using a non-cryptographic " +
    "djb2 hash so login still works — this is NOT secure. Serve this page over HTTPS or localhost.");
  return djb2Hash(input);
}

function randomHex(bytes) {
  try {
    const a = new Uint8Array(bytes);
    window.crypto.getRandomValues(a);
    return Array.from(a).map(b => b.toString(16).padStart(2, "0")).join("");
  } catch (e) {
    let s = "";
    for (let i = 0; i < bytes; i++) s += Math.floor(Math.random() * 256).toString(16).padStart(2, "0");
    return s;
  }
}

function loadAdminRecord() {
  try {
    const r = JSON.parse(localStorage.getItem(ADMIN_KEY) || "null");
    if (r && r.salt && r.hash) return r;
  } catch (e) { console.warn("[admin] bad admin record", e); }
  return null;
}
function saveAdminRecord(rec) {
  try { localStorage.setItem(ADMIN_KEY, JSON.stringify(rec)); return true; }
  catch (e) { toast("Could not save", "Browser storage refused the write.", "error"); return false; }
}

/* ---- session ---- */
function readSession() {
  try {
    const s = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
    if (s && s.expires && s.expires > Date.now()) return s;
  } catch (e) {}
  return null;
}
function startSession() {
  const s = { token: randomHex(16) + Date.now().toString(36), expires: Date.now() + SESSION_TTL };
  try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(s)); } catch (e) {}
  lastTouch = Date.now();
  return s;
}
let lastTouch = 0;
function touchSession() {
  const now = Date.now();
  if (now - lastTouch < 30000) return; /* throttle writes */
  lastTouch = now;
  const s = readSession();
  if (s) {
    s.expires = now + SESSION_TTL;
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(s)); } catch (e) {}
  }
}
function clearSession() { try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {} }

let appVisible = false;

function showGate(view) {
  appVisible = false;
  const gate = el("adm-gate"), app = el("adm-app");
  if (gate) gate.hidden = false;
  if (app) app.hidden = true;
  ["create", "login", "change"].forEach(v => {
    const node = el("adm-view-" + v);
    if (node) node.hidden = (v !== view);
  });
  const pw = el("adm-login-pass"); if (pw && view === "login") setTimeout(() => { try { pw.focus(); } catch (e) {} }, 60);
}

function showApp() {
  appVisible = true;
  const gate = el("adm-gate"), app = el("adm-app");
  if (gate) gate.hidden = true;
  if (app) app.hidden = false;
  const status = el("adm-side-status");
  if (status) status.textContent = "Session active · 30 min";
  try { renderAll(); } catch (e) { console.warn("[admin] renderAll failed", e); }
  activateTab(currentTab);
}

function lockSession(expired) {
  clearSession();
  showGate("login");
  ["adm-create-pass", "adm-create-pass2", "adm-login-pass", "adm-change-current", "adm-change-new", "adm-change-new2"]
    .forEach(id => { const e = el(id); if (e) e.value = ""; });
  setErr("adm-login-err", null, "");
  if (expired) toast("Session expired", "Please log in again to continue.", "error");
}

function checkSession() {
  if (appVisible && !readSession()) lockSession(true);
}

/* ---- gate wiring ---- */
function initAuth() {
  on("adm-create-form", "submit", async e => {
    e.preventDefault();
    const p1 = val("adm-create-pass"), p2 = val("adm-create-pass2");
    if (p1.length < 8) { setErr("adm-create-err", null, "Password must be at least 8 characters."); return; }
    if (p1 !== p2) { setErr("adm-create-err", null, "Passwords do not match."); return; }
    setErr("adm-create-err", null, "");
    const alg = subtleAvailable() ? "sha256" : "djb2";
    try {
      const salt = randomHex(16);
      const hash = await hashPassword(salt, p1, alg);
      if (!hash) { setErr("adm-create-err", null, "Could not hash the password in this browser context."); return; }
      if (!saveAdminRecord({ salt: salt, hash: hash, alg: alg, created: new Date().toISOString() })) return;
      const f1 = el("adm-create-pass"), f2 = el("adm-create-pass2");
      if (f1) f1.value = ""; if (f2) f2.value = "";
      startSession();
      showApp();
      toast("Password created", "You are now signed in to the dashboard.", "success");
    } catch (err) {
      console.warn(err);
      setErr("adm-create-err", null, "Something went wrong while hashing. Try again.");
    }
  });

  let fails = 0;
  on("adm-login-form", "submit", async e => {
    e.preventDefault();
    const rec = loadAdminRecord();
    if (!rec) { showGate("create"); return; }
    const p = val("adm-login-pass");
    if (!p) { setErr("adm-login-err", null, "Enter your password."); return; }
    if (fails >= 5) { setErr("adm-login-err", null, "Too many attempts — wait a few seconds and try again."); return; }
    setErr("adm-login-err", null, "");
    try {
      const alg = rec.alg || "sha256";
      const hash = await hashPassword(rec.salt, p, alg);
      if (hash === null) {
        setErr("adm-login-err", null, "crypto.subtle is unavailable here (insecure context). Open this page over HTTPS or localhost to log in.");
        return;
      }
      if (hash === rec.hash) {
        fails = 0;
        const f = el("adm-login-pass"); if (f) f.value = "";
        startSession();
        showApp();
        toast("Welcome back", "Dashboard unlocked.", "success", 2600);
      } else {
        fails++;
        setErr("adm-login-err", null, "Incorrect password." + (fails >= 5 ? " Try again shortly." : ""));
      }
    } catch (err) {
      console.warn(err);
      setErr("adm-login-err", null, "Login failed — check the browser console for details.");
    }
  });

  on("adm-change-form", "submit", async e => {
    e.preventDefault();
    const rec = loadAdminRecord();
    if (!rec) { showGate("create"); return; }
    const cur = val("adm-change-current"), n1 = val("adm-change-new"), n2 = val("adm-change-new2");
    if (n1.length < 8) { setErr("adm-change-err", null, "New password must be at least 8 characters."); return; }
    if (n1 !== n2) { setErr("adm-change-err", null, "New passwords do not match."); return; }
    setErr("adm-change-err", null, "");
    try {
      const alg = rec.alg || "sha256";
      const oldHash = await hashPassword(rec.salt, cur, alg);
      if (oldHash === null) { setErr("adm-change-err", null, "crypto.subtle unavailable in this context."); return; }
      if (oldHash !== rec.hash) { setErr("adm-change-err", null, "Current password is incorrect."); return; }
      const newAlg = subtleAvailable() ? "sha256" : "djb2";
      const salt = randomHex(16);
      const hash = await hashPassword(salt, n1, newAlg);
      if (!hash) { setErr("adm-change-err", null, "Could not hash the new password."); return; }
      if (!saveAdminRecord({ salt: salt, hash: hash, alg: newAlg, created: rec.created, updated: new Date().toISOString() })) return;
      ["adm-change-current", "adm-change-new", "adm-change-new2"].forEach(id => { const e2 = el(id); if (e2) e2.value = ""; });
      startSession();
      showApp();
      toast("Password updated", "Use your new password next time you log in.", "success");
    } catch (err) {
      console.warn(err);
      setErr("adm-change-err", null, "Could not update the password. Try again.");
    }
  });

  on("adm-change-cancel", "click", () => { showApp(); });
  on("adm-btn-change", "click", () => { if (readSession()) showGate("change"); else lockSession(false); });
  on("adm-btn-logout", "click", () => {
    lockSession(false);
    toast("Logged out", "Session cleared. See you soon!", "info", 2600);
  });

  ["click", "keydown"].forEach(ev =>
    document.addEventListener(ev, () => { if (appVisible) touchSession(); }, { passive: true }));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) checkSession(); });
  setInterval(checkSession, 30000);
}

/* ==========================================================================
   6. TABS
   ========================================================================== */
let currentTab = "dashboard";

function activateTab(name) {
  if (!name) return;
  const btn = $('.adm-nav-btn[data-tab="' + name + '"]');
  if (!btn) return;
  currentTab = name;
  $$(".adm-nav-btn").forEach(b => { try { b.classList.toggle("active", b === btn); } catch (e) {} });
  $$(".adm-panel").forEach(p => { try { p.classList.toggle("active", p.dataset.sec === name); } catch (e) {} });
  const span = btn.querySelector("span");
  const heading = el("adm-topbar-heading");
  if (heading) heading.textContent = span ? span.textContent : name;
  try { btn.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (e) {}
  const r = RENDERERS[name];
  if (r) { try { r(); } catch (e) { console.warn("[admin] render failed for " + name, e); } }
}

function initTabs() {
  $$(".adm-nav-btn").forEach(b => b.addEventListener("click", () => activateTab(b.dataset.tab)));
  document.addEventListener("click", e => {
    const t = e.target && e.target.closest ? e.target.closest("[data-goto]") : null;
    if (t && t.dataset.goto) activateTab(t.dataset.goto);
  });
}

/* ==========================================================================
   7. PERSONAL TAB
   ========================================================================== */
function setVal(id, v) { const e = el(id); if (e) e.value = v == null ? "" : String(v); }
function getVal(id) { return val(id).trim(); }

function renderPhotoPreview() {
  const box = el("adm-photo-preview");
  if (!box) return;
  try {
    box.innerHTML = DATA.profile.photo
      ? `<img src="${esc(DATA.profile.photo)}" alt="Profile photo">`
      : `<span>AP</span>`;
  } catch (e) {}
}

function fillPersonal() {
  const p = DATA.profile;
  setVal("adm-f-fullName", p.fullName);
  setVal("adm-f-tagline", p.tagline);
  setVal("adm-f-headline", p.headline);
  setVal("adm-f-subtitle", p.subtitle);
  setVal("adm-f-location", p.location);
  setVal("adm-f-email", p.email);
  setVal("adm-f-website", p.website);
  setVal("adm-f-whatsapp", p.whatsapp);
  setVal("adm-f-whatsappMessage", p.whatsappMessage);
  setVal("adm-f-intro", p.intro);
  setVal("adm-f-education", p.education);
  setVal("adm-f-interests", p.interests);
  setVal("adm-f-ambitions", p.ambitions);
  setVal("adm-f-achievements", p.achievements);
  setVal("adm-f-footerIntro", p.footerIntro);
  setErr("adm-email-err", "adm-f-email", "");
  renderPhotoPreview();
}

function initPersonal() {
  on("adm-form-identity", "submit", e => {
    e.preventDefault();
    const name = getVal("adm-f-fullName");
    if (!name) {
      const f = el("adm-f-fullName"); if (f) f.classList.add("invalid");
      toast("Name required", "Full name cannot be empty.", "error");
      return;
    }
    const f = el("adm-f-fullName"); if (f) f.classList.remove("invalid");
    DATA.profile.fullName = name;
    DATA.profile.tagline = getVal("adm-f-tagline");
    DATA.profile.headline = getVal("adm-f-headline");
    DATA.profile.subtitle = getVal("adm-f-subtitle");
    DATA.profile.location = getVal("adm-f-location");
    if (saveData()) toast("Identity saved", "Your headline and profile details are updated.", "success", 2600);
  });

  on("adm-form-contact", "submit", e => {
    e.preventDefault();
    const email = getVal("adm-f-email");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setErr("adm-email-err", "adm-f-email", "Please enter a valid email address.");
      return;
    }
    setErr("adm-email-err", "adm-f-email", "");
    DATA.profile.email = email;
    DATA.profile.website = getVal("adm-f-website");
    DATA.profile.whatsapp = getVal("adm-f-whatsapp").replace(/\D/g, "");
    DATA.profile.whatsappMessage = getVal("adm-f-whatsappMessage");
    if (saveData()) toast("Contact saved", "Contact details updated.", "success", 2600);
  });

  on("adm-form-story", "submit", e => {
    e.preventDefault();
    DATA.profile.intro = getVal("adm-f-intro");
    DATA.profile.education = getVal("adm-f-education");
    DATA.profile.interests = getVal("adm-f-interests");
    DATA.profile.ambitions = getVal("adm-f-ambitions");
    DATA.profile.achievements = getVal("adm-f-achievements");
    DATA.profile.footerIntro = getVal("adm-f-footerIntro");
    if (saveData()) toast("Story saved", "About & footer text updated.", "success", 2600);
  });

  on("adm-photo-input", "change", async e => {
    const input = e.target;
    const file = input.files && input.files[0];
    if (!file) return;
    try {
      const url = await fileToDataUrl(file, { maxSide: 900, quality: 0.82, bg: "#0d1426" });
      DATA.profile.photo = url;
      if (saveData()) {
        renderPhotoPreview();
        toast("Photo updated", "Resized to max 900px and saved.", "success");
      }
    } catch (err) {
      console.warn(err);
      toast("Upload failed", "That image could not be processed.", "error");
    }
    input.value = "";
  });

  on("adm-photo-remove", "click", () => {
    if (!DATA.profile.photo) { toast("No photo", "There is no profile photo to remove.", "info", 2200); return; }
    DATA.profile.photo = "";
    if (saveData()) { renderPhotoPreview(); toast("Photo removed", "The site falls back to the monogram.", "success", 2600); }
  });
}

/* ==========================================================================
   8. SOCIAL TAB
   ========================================================================== */
function iconUrl(s) {
  const c = String(s.color || "#4f8cff").replace("#", "");
  return "https://cdn.simpleicons.org/" + encodeURIComponent(s.slug) + "/" + encodeURIComponent(c);
}

function renderSocialList() {
  const box = el("adm-social-list");
  if (!box) return;
  try {
    box.innerHTML = (DATA.socials || []).map(s => {
      const letter = esc((String(s.name || "?").replace(/[^A-Za-z]/g, "") || "?").charAt(0));
      const live = !!s.url;
      return `
      <div class="adm-social-row" data-id="${esc(s.id)}">
        <div class="adm-social-id">
          <span class="adm-social-ico"><img src="${esc(iconUrl(s))}" alt="" data-letter="${letter}" loading="lazy"></span>
          <span class="adm-social-name">${esc(s.name)}</span>
        </div>
        <input type="text" class="adm-social-url" value="${esc(s.url)}" placeholder="https://… — leave blank until you have the real URL" aria-label="${esc(s.name)} profile URL">
        <input type="text" class="adm-social-followers" value="${esc(s.followers)}" placeholder="e.g. 1.2K" aria-label="${esc(s.name)} followers">
        <span class="adm-pill${live ? " adm-pill--on" : ""}">${live ? "Live" : "Not set"}</span>
      </div>`;
    }).join("");

    $$(".adm-social-ico img", box).forEach(img => {
      const fail = () => {
        try {
          const span = document.createElement("span");
          span.textContent = img.dataset.letter || "?";
          if (img.parentNode) img.parentNode.replaceChild(span, img);
        } catch (e) {}
      };
      img.addEventListener("error", fail);
      if (img.complete && img.naturalWidth === 0) fail();
    });

    $$(".adm-social-row", box).forEach(row => {
      const urlInput = row.querySelector(".adm-social-url");
      const pill = row.querySelector(".adm-pill");
      if (urlInput && pill) {
        urlInput.addEventListener("input", () => {
          const live = !!urlInput.value.trim();
          pill.textContent = live ? "Live" : "Not set";
          pill.classList.toggle("adm-pill--on", live);
        });
      }
    });
  } catch (e) { console.warn("[admin] social render failed", e); }
}

function initSocial() {
  on("adm-social-save", "click", () => {
    const rows = $$("#adm-social-list .adm-social-row");
    if (!rows.length) { toast("Nothing to save", "Social list is not rendered yet.", "error"); return; }
    rows.forEach(row => {
      const id = row.dataset.id;
      const target = (DATA.socials || []).find(s => s.id === id);
      if (!target) return;
      const urlEl = row.querySelector(".adm-social-url");
      const folEl = row.querySelector(".adm-social-followers");
      let url = urlEl ? urlEl.value.trim() : "";
      if (url && !/^[a-z]+:\/\//i.test(url) && url.indexOf("mailto:") !== 0) url = "https://" + url;
      target.url = url;
      target.followers = folEl ? folEl.value.trim() : "";
    });
    if (saveData()) {
      renderSocialList();
      toast("Social links saved", "Platforms with a URL are now live on the site.", "success");
    }
  });
}

/* ==========================================================================
   9. PROJECTS TAB
   ========================================================================== */
let editingProjectId = null;
let projectImage = "";

function renderProjectPreview() {
  const box = el("adm-pf-img-preview");
  if (!box) return;
  box.innerHTML = projectImage ? `<img src="${esc(projectImage)}" alt="">` : "<span>No image</span>";
}

function renderProjects() {
  const box = el("adm-project-list");
  if (!box) return;
  try {
    const items = DATA.projects || [];
    if (!items.length) { box.innerHTML = emptyState("No projects yet", "Use “+ Add project” to create your first card."); return; }
    box.innerHTML = items.map(p => `
      <article class="adm-project-card">
        <div class="adm-project-thumb">${p.image ? `<img src="${esc(p.image)}" alt="">` : "No image"}</div>
        <div class="adm-project-body">
          <h4>${esc(p.title || "Untitled")}</h4>
          <div class="adm-tags">
            <span class="adm-tag">${esc(p.category || "other")}</span>
            ${p.featured ? '<span class="adm-tag adm-tag--flag">Featured</span>' : ""}
            ${p.placeholder ? '<span class="adm-tag adm-tag--ph">Placeholder</span>' : ""}
          </div>
          <p>${esc(String(p.description || "").slice(0, 150))}${String(p.description || "").length > 150 ? "…" : ""}</p>
          ${(p.tech || []).length ? `<div class="adm-tags">${p.tech.map(t => `<span class="adm-tag">${esc(t)}</span>`).join("")}</div>` : ""}
          <div class="adm-project-foot">
            <button class="adm-mini-btn" type="button" data-act="edit" data-id="${esc(p.id)}">Edit</button>
            <button class="adm-mini-btn adm-mini-btn--del" type="button" data-act="del" data-id="${esc(p.id)}">Delete</button>
          </div>
        </div>
      </article>`).join("");
  } catch (e) { console.warn("[admin] project render failed", e); }
}

function resetProjectForm() {
  editingProjectId = null;
  projectImage = "";
  setVal("adm-pf-title", "");
  setVal("adm-pf-category", "web");
  setVal("adm-pf-date", "");
  setVal("adm-pf-tech", "");
  setVal("adm-pf-live", "");
  setVal("adm-pf-github", "");
  setVal("adm-pf-description", "");
  const feat = el("adm-pf-featured"); if (feat) feat.checked = false;
  const ph = el("adm-pf-placeholder"); if (ph) ph.checked = false;
  setErr("adm-pf-title-err", "adm-pf-title", "");
  const title = el("adm-project-form-title"); if (title) title.textContent = "New project";
  const save = el("adm-project-save"); if (save) save.textContent = "Save project";
  renderProjectPreview();
  const form = el("adm-project-form");
  if (form) form.hidden = true;
}

function openProjectForm(id) {
  const form = el("adm-project-form");
  if (!form) return;
  if (id) {
    const p = (DATA.projects || []).find(x => x.id === id);
    if (!p) return;
    editingProjectId = id;
    projectImage = p.image || "";
    setVal("adm-pf-title", p.title);
    setVal("adm-pf-category", p.category || "web");
    setVal("adm-pf-date", p.date || "");
    setVal("adm-pf-tech", (p.tech || []).join(", "));
    setVal("adm-pf-live", p.live || "");
    setVal("adm-pf-github", p.github || "");
    setVal("adm-pf-description", p.description || "");
    const feat = el("adm-pf-featured"); if (feat) feat.checked = !!p.featured;
    const ph = el("adm-pf-placeholder"); if (ph) ph.checked = !!p.placeholder;
    const t = el("adm-project-form-title"); if (t) t.textContent = "Edit project";
    const s = el("adm-project-save"); if (s) s.textContent = "Update project";
    setErr("adm-pf-title-err", "adm-pf-title", "");
  } else {
    resetProjectForm();
    const form2 = el("adm-project-form");
    if (form2) form2.hidden = false;
    renderProjectPreview();
    return;
  }
  form.hidden = false;
  renderProjectPreview();
  try { form.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
}

function initProjects() {
  on("adm-project-add", "click", () => openProjectForm(null));
  on("adm-project-cancel", "click", () => resetProjectForm());

  on("adm-project-form", "submit", e => {
    e.preventDefault();
    const title = getVal("adm-pf-title");
    if (!title) { setErr("adm-pf-title-err", "adm-pf-title", "A title is required."); return; }
    setErr("adm-pf-title-err", "adm-pf-title", "");
    const tech = getVal("adm-pf-tech").split(",").map(t => t.trim()).filter(Boolean);
    const obj = {
      id: editingProjectId || uid(),
      title: title,
      category: val("adm-pf-category") || "other",
      placeholder: !!(el("adm-pf-placeholder") && el("adm-pf-placeholder").checked),
      description: getVal("adm-pf-description"),
      image: projectImage || "",
      tech: tech,
      live: getVal("adm-pf-live"),
      github: getVal("adm-pf-github"),
      date: getVal("adm-pf-date"),
      featured: !!(el("adm-pf-featured") && el("adm-pf-featured").checked)
    };
    if (editingProjectId) {
      const idx = (DATA.projects || []).findIndex(p => p.id === editingProjectId);
      if (idx >= 0) DATA.projects[idx] = obj; else DATA.projects.push(obj);
    } else {
      DATA.projects.push(obj);
    }
    if (!saveData()) return;
    const wasEdit = !!editingProjectId;
    resetProjectForm();
    renderProjects();
    toast(wasEdit ? "Project updated" : "Project added", `“${title}” saved.`, "success");
  });

  const list = el("adm-project-list");
  if (list) {
    list.addEventListener("click", e => {
      const btn = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
      if (!btn) return;
      const id = btn.dataset.id;
      const p = (DATA.projects || []).find(x => x.id === id);
      if (btn.dataset.act === "edit") { openProjectForm(id); return; }
      if (btn.dataset.act === "del") {
        if (!p) return;
        if (!window.confirm(`Delete project “${p.title}”? This cannot be undone.`)) return;
        DATA.projects = (DATA.projects || []).filter(x => x.id !== id);
        if (editingProjectId === id) resetProjectForm();
        if (saveData()) { renderProjects(); toast("Project deleted", `“${p.title}” removed.`, "success", 2600); }
      }
    });
  }

  on("adm-pf-image", "change", async e => {
    const input = e.target;
    const file = input.files && input.files[0];
    if (!file) return;
    try {
      projectImage = await fileToDataUrl(file, { maxWidth: 1200, quality: 0.8, bg: "#ffffff" });
      renderProjectPreview();
      toast("Image ready", "It will be saved with the project.", "success", 2400);
    } catch (err) {
      console.warn(err);
      toast("Upload failed", "That image could not be processed.", "error");
    }
    input.value = "";
  });

  on("adm-pf-image-remove", "click", () => {
    projectImage = "";
    renderProjectPreview();
  });
}

/* ==========================================================================
   10. SKILLS · ACHIEVEMENTS · TIMELINE
   ========================================================================== */
let editingSkillId = null, editingAchId = null, editingTlId = null;

function initSkillFormBehaviour() {
  const cat = el("adm-sk-category");
  const wrap = el("adm-sk-custom-wrap");
  if (cat && wrap) {
    cat.addEventListener("change", () => { wrap.hidden = cat.value !== "__custom"; });
  }
  const level = el("adm-sk-level");
  const out = el("adm-sk-level-val");
  if (level && out) {
    level.addEventListener("input", () => { out.textContent = level.value; });
  }
}

function resetSkillForm() {
  const form = el("adm-skill-form");
  if (form) form.reset();
  editingSkillId = null;
  const wrap = el("adm-sk-custom-wrap"); if (wrap) wrap.hidden = true;
  const out = el("adm-sk-level-val"); if (out) out.textContent = "50";
  setErr("adm-sk-name-err", "adm-sk-name", "");
  const btn = form && form.querySelector('button[type="submit"]');
  if (btn) btn.textContent = "Add skill";
}

function renderSkills() {
  const box = el("adm-skill-list");
  if (!box) return;
  const items = DATA.skills || [];
  if (!items.length) { box.innerHTML = emptyState("No skills yet", "Add your first skill with the form above."); return; }
  box.innerHTML = items.map(s => `
    <div class="adm-item">
      <div class="adm-item-main"><b>${esc(s.name)}</b><small>${esc(s.note || "")}</small></div>
      <span class="adm-item-meta">${esc(s.category || "")}</span>
      <div class="adm-item-level"><div class="adm-bar"><i style="width:${clampLevel(s.level)}%"></i></div></div>
      <span class="adm-item-meta">${clampLevel(s.level)}%</span>
      <div class="adm-item-actions">
        <button class="adm-mini-btn" type="button" data-act="edit" data-id="${esc(s.id)}">Edit</button>
        <button class="adm-mini-btn adm-mini-btn--del" type="button" data-act="del" data-id="${esc(s.id)}">Delete</button>
      </div>
    </div>`).join("");
}

function renderAchievements() {
  const box = el("adm-ach-list");
  if (!box) return;
  const items = DATA.achievements || [];
  if (!items.length) { box.innerHTML = emptyState("No achievements yet", "Add awards, milestones or certificates above."); return; }
  box.innerHTML = items.map(a => `
    <div class="adm-item">
      <span class="adm-item-icon">${esc(a.icon || "🏅")}</span>
      <div class="adm-item-main"><b>${esc(a.title)}</b><small>${esc(a.note || "")}</small></div>
      <span class="adm-item-meta">${esc(a.date || "")}</span>
      <div class="adm-item-actions">
        <button class="adm-mini-btn" type="button" data-act="edit" data-id="${esc(a.id)}">Edit</button>
        <button class="adm-mini-btn adm-mini-btn--del" type="button" data-act="del" data-id="${esc(a.id)}">Delete</button>
      </div>
    </div>`).join("");
}

function renderTimeline() {
  const box = el("adm-tl-list");
  if (!box) return;
  const items = DATA.timeline || [];
  if (!items.length) { box.innerHTML = emptyState("No timeline entries yet", "Add milestones with the form above."); return; }
  box.innerHTML = items.map(t => `
    <div class="adm-item">
      <span class="adm-item-meta">${esc(t.date)}</span>
      <div class="adm-item-main"><b>${esc(t.title)}</b><small>${esc(t.text || "")}</small></div>
      <div class="adm-item-actions">
        <button class="adm-mini-btn" type="button" data-act="edit" data-id="${esc(t.id)}">Edit</button>
        <button class="adm-mini-btn adm-mini-btn--del" type="button" data-act="del" data-id="${esc(t.id)}">Delete</button>
      </div>
    </div>`).join("");
}

function resetAchForm() {
  const form = el("adm-ach-form");
  if (form) form.reset();
  editingAchId = null;
  setErr("adm-ach-title-err", "adm-ach-title", "");
  const btn = form && form.querySelector('button[type="submit"]');
  if (btn) btn.textContent = "Add";
}
function resetTlForm() {
  const form = el("adm-tl-form");
  if (form) form.reset();
  editingTlId = null;
  setErr("adm-tl-err", null, "");
  const btn = form && form.querySelector('button[type="submit"]');
  if (btn) btn.textContent = "Add";
}

function initSkillsTab() {
  initSkillFormBehaviour();

  on("adm-skill-form", "submit", e => {
    e.preventDefault();
    const name = getVal("adm-sk-name");
    if (!name) { setErr("adm-sk-name-err", "adm-sk-name", "Skill name is required."); return; }
    setErr("adm-sk-name-err", "adm-sk-name", "");
    let category = val("adm-sk-category") || "Web";
    if (category === "__custom") category = getVal("adm-sk-custom") || "Other";
    const level = clampLevel(val("adm-sk-level"));
    const note = getVal("adm-sk-note");
    if (editingSkillId) {
      const idx = (DATA.skills || []).findIndex(s => s.id === editingSkillId);
      if (idx >= 0) DATA.skills[idx] = { id: editingSkillId, name: name, category: category, level: level, note: note };
    } else {
      DATA.skills.push({ id: uid(), name: name, category: category, level: level, note: note });
    }
    if (!saveData()) return;
    const wasEdit = !!editingSkillId;
    resetSkillForm();
    renderSkills();
    toast(wasEdit ? "Skill updated" : "Skill added", `“${name}” saved.`, "success", 2400);
  });

  const skillList = el("adm-skill-list");
  if (skillList) skillList.addEventListener("click", e => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
    if (!btn) return;
    const id = btn.dataset.id;
    const s = (DATA.skills || []).find(x => x.id === id);
    if (btn.dataset.act === "edit") {
      if (!s) return;
      editingSkillId = id;
      setVal("adm-sk-name", s.name);
      setVal("adm-sk-note", s.note || "");
      const level = el("adm-sk-level"); if (level) level.value = clampLevel(s.level);
      const out = el("adm-sk-level-val"); if (out) out.textContent = clampLevel(s.level);
      const catSel = el("adm-sk-category");
      const known = ["Web", "Code", "AI", "Creative"];
      const wrap = el("adm-sk-custom-wrap");
      if (catSel) {
        if (known.indexOf(s.category) >= 0) {
          catSel.value = s.category;
          if (wrap) wrap.hidden = true;
        } else {
          catSel.value = "__custom";
          if (wrap) wrap.hidden = false;
          setVal("adm-sk-custom", s.category || "");
        }
      }
      const btn2 = el("adm-skill-form") && el("adm-skill-form").querySelector('button[type="submit"]');
      if (btn2) btn2.textContent = "Update skill";
      try { el("adm-skill-form").scrollIntoView({ behavior: "smooth", block: "center" }); } catch (err) {}
      return;
    }
    if (btn.dataset.act === "del") {
      if (!s) return;
      if (!window.confirm(`Delete skill “${s.name}”?`)) return;
      DATA.skills = (DATA.skills || []).filter(x => x.id !== id);
      if (editingSkillId === id) resetSkillForm();
      if (saveData()) { renderSkills(); toast("Skill deleted", `“${s.name}” removed.`, "success", 2400); }
    }
  });

  on("adm-ach-form", "submit", e => {
    e.preventDefault();
    const title = getVal("adm-ach-title");
    if (!title) { setErr("adm-ach-title-err", "adm-ach-title", "Title is required."); return; }
    setErr("adm-ach-title-err", "adm-ach-title", "");
    const icon = getVal("adm-ach-icon") || "🏅";
    const note = getVal("adm-ach-note");
    const date = getVal("adm-ach-date");
    if (editingAchId) {
      const idx = (DATA.achievements || []).findIndex(a => a.id === editingAchId);
      if (idx >= 0) DATA.achievements[idx] = { id: editingAchId, icon: icon, title: title, note: note, date: date };
    } else {
      DATA.achievements.push({ id: uid(), icon: icon, title: title, note: note, date: date });
    }
    if (!saveData()) return;
    const wasEdit = !!editingAchId;
    resetAchForm();
    renderAchievements();
    toast(wasEdit ? "Achievement updated" : "Achievement added", `“${title}” saved.`, "success", 2400);
  });

  const achList = el("adm-ach-list");
  if (achList) achList.addEventListener("click", e => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
    if (!btn) return;
    const id = btn.dataset.id;
    const a = (DATA.achievements || []).find(x => x.id === id);
    if (btn.dataset.act === "edit") {
      if (!a) return;
      editingAchId = id;
      setVal("adm-ach-icon", a.icon || "");
      setVal("adm-ach-title", a.title);
      setVal("adm-ach-note", a.note || "");
      setVal("adm-ach-date", a.date || "");
      const b = el("adm-ach-form") && el("adm-ach-form").querySelector('button[type="submit"]');
      if (b) b.textContent = "Update";
      try { el("adm-ach-form").scrollIntoView({ behavior: "smooth", block: "center" }); } catch (err) {}
      return;
    }
    if (btn.dataset.act === "del") {
      if (!a) return;
      if (!window.confirm(`Delete achievement “${a.title}”?`)) return;
      DATA.achievements = (DATA.achievements || []).filter(x => x.id !== id);
      if (editingAchId === id) resetAchForm();
      if (saveData()) { renderAchievements(); toast("Achievement deleted", `“${a.title}” removed.`, "success", 2400); }
    }
  });

  on("adm-tl-form", "submit", e => {
    e.preventDefault();
    const date = getVal("adm-tl-date"), title = getVal("adm-tl-title");
    if (!date || !title) { setErr("adm-tl-err", null, "Date and title are required."); return; }
    setErr("adm-tl-err", null, "");
    const text = getVal("adm-tl-text");
    if (editingTlId) {
      const idx = (DATA.timeline || []).findIndex(t => t.id === editingTlId);
      if (idx >= 0) DATA.timeline[idx] = { id: editingTlId, date: date, title: title, text: text };
    } else {
      DATA.timeline.push({ id: uid(), date: date, title: title, text: text });
    }
    if (!saveData()) return;
    const wasEdit = !!editingTlId;
    resetTlForm();
    renderTimeline();
    toast(wasEdit ? "Timeline updated" : "Timeline entry added", `“${title}” saved.`, "success", 2400);
  });

  const tlList = el("adm-tl-list");
  if (tlList) tlList.addEventListener("click", e => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
    if (!btn) return;
    const id = btn.dataset.id;
    const t = (DATA.timeline || []).find(x => x.id === id);
    if (btn.dataset.act === "edit") {
      if (!t) return;
      editingTlId = id;
      setVal("adm-tl-date", t.date);
      setVal("adm-tl-title", t.title);
      setVal("adm-tl-text", t.text || "");
      const b = el("adm-tl-form") && el("adm-tl-form").querySelector('button[type="submit"]');
      if (b) b.textContent = "Update";
      try { el("adm-tl-form").scrollIntoView({ behavior: "smooth", block: "center" }); } catch (err) {}
      return;
    }
    if (btn.dataset.act === "del") {
      if (!t) return;
      if (!window.confirm(`Delete timeline entry “${t.title}”?`)) return;
      DATA.timeline = (DATA.timeline || []).filter(x => x.id !== id);
      if (editingTlId === id) resetTlForm();
      if (saveData()) { renderTimeline(); toast("Timeline entry deleted", `“${t.title}” removed.`, "success", 2400); }
    }
  });
}

/* ==========================================================================
   11. GALLERY TAB
   ========================================================================== */
function renderGallery() {
  const box = el("adm-gallery-grid");
  if (!box) return;
  try {
    const items = DATA.gallery || [];
    if (!items.length) { box.innerHTML = emptyState("Gallery is empty", "Use “+ Upload photos” to add your first images."); return; }
    box.innerHTML = items.map(g => `
      <div class="adm-gal-item" data-id="${esc(g.id)}">
        <div class="adm-gal-img">${g.src ? `<img src="${esc(g.src)}" alt="">` : "<span>No image</span>"}</div>
        <div class="adm-gal-body">
          <input type="text" data-field="caption" value="${esc(g.caption || "")}" placeholder="Caption" aria-label="Caption">
          <input type="text" data-field="category" value="${esc(g.category || "")}" placeholder="Category" aria-label="Category">
          <div class="adm-gal-foot">
            <span class="adm-pill${g.src ? " adm-pill--on" : ""}">${g.src ? "Photo" : "Empty"}</span>
            <button class="adm-mini-btn adm-mini-btn--del" type="button" data-act="del">Delete</button>
          </div>
        </div>
      </div>`).join("");
  } catch (e) { console.warn("[admin] gallery render failed", e); }
}

function initGallery() {
  on("adm-gallery-input", "change", async e => {
    const input = e.target;
    const files = Array.from(input.files || []);
    if (!files.length) return;
    let ok = 0;
    toast("Processing", `Preparing ${files.length} photo(s)…`, "info", 2200);
    for (let i = 0; i < files.length; i++) {
      try {
        const src = await fileToDataUrl(files[i], { maxSide: 1400, quality: 0.8, bg: "#ffffff" });
        DATA.gallery.push({ id: uid(), src: src, caption: "", category: "Uncategorized", placeholder: false });
        ok++;
      } catch (err) { console.warn("[admin] gallery image failed", err); }
    }
    input.value = "";
    if (ok) {
      saveData();
      renderGallery();
      toast("Photos added", `${ok} photo(s) inserted into the gallery.`, "success");
    } else {
      toast("Nothing added", "No image could be processed.", "error");
    }
  });

  const grid = el("adm-gallery-grid");
  if (grid) {
    grid.addEventListener("change", e => {
      const input = e.target;
      if (!input || !input.dataset || !input.dataset.field) return;
      const card = input.closest ? input.closest(".adm-gal-item") : null;
      if (!card) return;
      const item = (DATA.gallery || []).find(g => g.id === card.dataset.id);
      if (!item) return;
      item[input.dataset.field] = input.value;
      if (saveData()) toast("Saved", "Gallery item updated.", "success", 2000);
    });
    grid.addEventListener("click", e => {
      const btn = e.target && e.target.closest ? e.target.closest('[data-act="del"]') : null;
      if (!btn) return;
      const card = btn.closest ? btn.closest(".adm-gal-item") : null;
      if (!card) return;
      const item = (DATA.gallery || []).find(g => g.id === card.dataset.id);
      if (!item) return;
      if (!window.confirm("Delete this photo from the gallery?")) return;
      DATA.gallery = (DATA.gallery || []).filter(g => g.id !== card.dataset.id);
      if (saveData()) { renderGallery(); toast("Photo deleted", "Removed from the gallery.", "success", 2400); }
    });
  }
}

/* ==========================================================================
   12. SETTINGS TAB
   ========================================================================== */
let editingNotifId = null;

function ejsCfg() {
  return Object.assign({ publicKey: "", serviceId: "", templateId: "", confirmTemplateId: "", toEmail: "aadityapalibogati@gmail.com" }, DATA.site.emailjs || {});
}
function updateEjsStatus() {
  const st = el("adm-ejs-status");
  if (!st) return;
  const c = ejsCfg();
  const ready = c.publicKey && c.serviceId && c.templateId;
  st.innerHTML = ready
    ? `Status: <b style="color:#4ade80">configured</b> — new messages are emailed to ${esc(c.toEmail)}. Press “Send test email” to verify delivery.`
    : `Status: <b>not configured</b> — the form saves messages in the dashboard only.`;
}
let admEjsLoading = null;
function admLoadEmailJS(publicKey) {
  if (window.emailjs) { try { window.emailjs.init({ publicKey: publicKey }); } catch (e) {} return Promise.resolve(window.emailjs); }
  if (admEjsLoading) return admEjsLoading;
  admEjsLoading = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    s.onload = () => { try { window.emailjs.init({ publicKey: publicKey }); } catch (e) {} resolve(window.emailjs); };
    s.onerror = () => { admEjsLoading = null; reject(new Error("Could not load the EmailJS library — check your internet connection.")); };
    document.head.appendChild(s);
  });
  return admEjsLoading;
}

function fillSettings() {
  const theme = DATA.site.theme || "dark";
  const dark = el("adm-theme-dark"), light = el("adm-theme-light");
  if (dark) dark.checked = theme !== "light";
  if (light) light.checked = theme === "light";
  $$("#adm-swatches .adm-swatch").forEach(b => {
    try { b.classList.toggle("active", b.dataset.accent === (DATA.site.accent || "blue")); } catch (e) {}
  });
  setVal("adm-f-logoText", DATA.site.logoText || "");
  setVal("adm-fbapp-input", DATA.site.fbAppId || "");
  const ejs = Object.assign({ publicKey: "", serviceId: "", templateId: "", confirmTemplateId: "", toEmail: "aadityapalibogati@gmail.com" }, DATA.site.emailjs || {});
  setVal("adm-ejs-to", ejs.toEmail || "");
  setVal("adm-ejs-public", ejs.publicKey || "");
  setVal("adm-ejs-service", ejs.serviceId || "");
  setVal("adm-ejs-template", ejs.templateId || "");
  setVal("adm-ejs-confirm", ejs.confirmTemplateId || "");
  updateEjsStatus();
  const lang = el("adm-lang-label");
  if (lang) lang.textContent = DATA.site.language || "en";
  try { document.documentElement.setAttribute("data-theme", theme); } catch (e) {}
  renderNotifications();
}

function renderNotifications() {
  const box = el("adm-notif-list");
  if (!box) return;
  const items = (DATA.site && DATA.site.notifications) || [];
  if (!items.length) { box.innerHTML = emptyState("No notifications", "Add announcements shown in the site's bell menu."); return; }
  box.innerHTML = items.map(n => `
    <div class="adm-item">
      <div class="adm-item-main"><b>${esc(n.title)}</b><small>${esc(n.text || "")}</small></div>
      <div class="adm-item-actions">
        <button class="adm-mini-btn" type="button" data-act="edit" data-id="${esc(n.id)}">Edit</button>
        <button class="adm-mini-btn adm-mini-btn--del" type="button" data-act="del" data-id="${esc(n.id)}">Delete</button>
      </div>
    </div>`).join("");
}

function resetNotifForm() {
  const form = el("adm-notif-form");
  if (form) form.reset();
  editingNotifId = null;
  const btn = form && form.querySelector('button[type="submit"]');
  if (btn) btn.textContent = "Add";
}

function initSettings() {
  ["adm-theme-dark", "adm-theme-light"].forEach(id => {
    on(id, "change", () => {
      const node = el(id);
      if (!node || !node.checked) return;
      DATA.site.theme = node.value;
      try { document.documentElement.setAttribute("data-theme", node.value); } catch (e) {}
      if (saveData()) toast("Theme saved", node.value === "dark" ? "Dark mode enabled." : "Light mode enabled.", "success", 2400);
    });
  });

  const swatches = el("adm-swatches");
  if (swatches) swatches.addEventListener("click", e => {
    const btn = e.target && e.target.closest ? e.target.closest(".adm-swatch") : null;
    if (!btn || !btn.dataset.accent) return;
    DATA.site.accent = btn.dataset.accent;
    $$("#adm-swatches .adm-swatch").forEach(b => b.classList.toggle("active", b === btn));
    if (saveData()) toast("Accent saved", `Accent colour: ${btn.dataset.accent}`, "success", 2400);
  });

  on("adm-logo-form", "submit", e => {
    e.preventDefault();
    DATA.site.logoText = getVal("adm-f-logoText");
    if (saveData()) toast("Logo text saved", `Brand text: “${DATA.site.logoText}”`, "success", 2400);
  });

  on("adm-fbapp-form", "submit", e => {
    e.preventDefault();
    const id = getVal("adm-fbapp-input").replace(/[^0-9]/g, "");
    DATA.site.fbAppId = id;
    if (saveData()) {
      toast(id ? "Facebook App ID saved" : "Facebook sign-in disabled",
        id ? "The entrance screen can now use “Continue with Facebook”." : "The button will show setup instructions to visitors.",
        "success", 2800);
    }
  });

  /* ---- Email delivery (EmailJS) ---- */
  on("adm-ejs-form", "submit", e => {
    e.preventDefault();
    const cfg = {
      toEmail: getVal("adm-ejs-to").trim(),
      publicKey: getVal("adm-ejs-public").trim(),
      serviceId: getVal("adm-ejs-service").trim(),
      templateId: getVal("adm-ejs-template").trim(),
      confirmTemplateId: getVal("adm-ejs-confirm").trim()
    };
    if (cfg.publicKey && !cfg.serviceId) { toast("Service ID missing", "Copy the Service ID from Email Services.", "error"); return; }
    if (cfg.publicKey && !cfg.templateId) { toast("Template ID missing", "Copy the Template ID from your email template.", "error"); return; }
    DATA.site.emailjs = cfg;
    if (saveData()) {
      updateEjsStatus();
      toast(cfg.publicKey && cfg.serviceId && cfg.templateId ? "Email delivery saved" : "Email settings saved",
        cfg.publicKey && cfg.serviceId && cfg.templateId
          ? "New contact-form messages will now be emailed to you."
          : "Delivery stays off until the three required keys are filled in.",
        "success", 3200);
    }
  });

  on("adm-ejs-clear", "click", () => {
    DATA.site.emailjs = { publicKey: "", serviceId: "", templateId: "", confirmTemplateId: "", toEmail: getVal("adm-ejs-to").trim() };
    ["adm-ejs-public", "adm-ejs-service", "adm-ejs-template", "adm-ejs-confirm"].forEach(id => setVal(id, ""));
    if (saveData()) { updateEjsStatus(); toast("Email delivery turned off", "Messages are saved in the dashboard only.", "info", 2800); }
  });

  on("adm-ejs-test", "click", async () => {
    const cfg = {
      publicKey: getVal("adm-ejs-public").trim(),
      serviceId: getVal("adm-ejs-service").trim(),
      templateId: getVal("adm-ejs-template").trim(),
      toEmail: getVal("adm-ejs-to").trim() || "aadityapalibogati@gmail.com"
    };
    if (!cfg.publicKey || !cfg.serviceId || !cfg.templateId) {
      toast("Not configured yet", "Fill in Public Key, Service ID and Template ID first, then save.", "error", 4200);
      return;
    }
    const btn = el("adm-ejs-test");
    const label = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
    const st = el("adm-ejs-status");
    try {
      const sdk = await admLoadEmailJS(cfg.publicKey);
      await sdk.send(cfg.serviceId, cfg.templateId, {
        to_email: cfg.toEmail,
        title: "Test email from your portfolio",
        from_name: "Aditya — portfolio test",
        from_email: "test@portfolio.local",
        visitor_email: "test@portfolio.local",
        phone: "Not provided",
        subject: "Test message",
        message: "This is a test email from your admin dashboard. If you received it, your contact form is fully working!",
        submitted_at: new Date().toLocaleString(),
        reply_to: cfg.toEmail,
        site_name: "Aditya Pali Bogati — My Digital World",
        site_url: "admin.html"
      }, { publicKey: cfg.publicKey });
      if (st) st.innerHTML = `Status: <b style="color:#4ade80">configured &amp; delivered</b> — test email sent to ${esc(cfg.toEmail)}. Check your inbox (and spam folder).`;
      toast("Test email sent", `Check ${cfg.toEmail} — it should arrive within a minute.`, "success", 5000);
    } catch (err) {
      const msg = (err && (err.text || err.message)) || "Unknown error";
      if (st) st.innerHTML = `Status: <b style="color:#f87171">error</b> — ${esc(String(msg)).slice(0, 160)}`;
      toast("Test failed", "Check the IDs, that the template exists, and that your Gmail service is connected.", "error", 6000);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = label; }
    }
  });

  on("adm-notif-form", "submit", e => {
    e.preventDefault();
    const title = getVal("adm-notif-title");
    if (!title) { toast("Title required", "Notification title cannot be empty.", "error"); return; }
    const text = getVal("adm-notif-text");
    if (!DATA.site.notifications) DATA.site.notifications = [];
    if (editingNotifId) {
      const idx = DATA.site.notifications.findIndex(n => n.id === editingNotifId);
      if (idx >= 0) DATA.site.notifications[idx] = { id: editingNotifId, title: title, text: text };
    } else {
      DATA.site.notifications.push({ id: uid(), title: title, text: text });
    }
    if (!saveData()) return;
    const wasEdit = !!editingNotifId;
    resetNotifForm();
    renderNotifications();
    toast(wasEdit ? "Notification updated" : "Notification added", `“${title}” saved.`, "success", 2400);
  });

  const notifList = el("adm-notif-list");
  if (notifList) notifList.addEventListener("click", e => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
    if (!btn) return;
    const id = btn.dataset.id;
    const items = (DATA.site && DATA.site.notifications) || [];
    const n = items.find(x => x.id === id);
    if (btn.dataset.act === "edit") {
      if (!n) return;
      editingNotifId = id;
      setVal("adm-notif-title", n.title);
      setVal("adm-notif-text", n.text || "");
      const b = el("adm-notif-form") && el("adm-notif-form").querySelector('button[type="submit"]');
      if (b) b.textContent = "Update";
      return;
    }
    if (btn.dataset.act === "del") {
      if (!n) return;
      if (!window.confirm(`Delete notification “${n.title}”?`)) return;
      DATA.site.notifications = items.filter(x => x.id !== id);
      if (editingNotifId === id) resetNotifForm();
      if (saveData()) { renderNotifications(); toast("Notification deleted", `“${n.title}” removed.`, "success", 2400); }
    }
  });

  /* danger zone */
  const resetInput = el("adm-reset-input");
  const resetBtn = el("adm-reset-btn");
  if (resetInput && resetBtn) {
    resetInput.addEventListener("input", () => {
      resetBtn.disabled = resetInput.value.trim().toUpperCase() !== "RESET";
    });
    resetBtn.addEventListener("click", () => {
      if (resetInput.value.trim().toUpperCase() !== "RESET") return;
      if (!window.confirm("Reset ALL site content back to the original defaults? Your analytics and admin password stay untouched, but current content (including messages and photos) will be lost. This cannot be undone.")) return;
      DATA = normalizeSocials(clone(DEFAULT_DATA));
      if (!saveData()) return;
      resetInput.value = "";
      resetBtn.disabled = true;
      fillSettings();
      renderAll();
      toast("Content reset", "Everything is back to the original defaults.", "success", 4200);
    });
  }
}

/* ==========================================================================
   13. MESSAGES TAB
   ========================================================================== */
function updateMsgBadge() {
  const badge = el("adm-msg-badge");
  if (!badge) return;
  const unread = (DATA.messages || []).filter(m => !m.read).length;
  badge.textContent = String(unread);
  badge.hidden = unread === 0;
}

function fmtDate(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    return d.toLocaleString();
  } catch (e) { return String(iso); }
}

function renderMessages() {
  const box = el("adm-msg-list");
  updateMsgBadge();
  if (!box) return;
  try {
    const items = (DATA.messages || []).slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    if (!items.length) {
      box.innerHTML = emptyState("No messages yet", "Messages sent through the site's contact form will appear here.");
      return;
    }
    box.innerHTML = items.map(m => {
      const subject = m.subject || "(no subject)";
      const mailBody = encodeURIComponent(
        `Hi ${m.name || ""},\n\nThanks for reaching out!\n\n— ${DATA.profile.fullName || ""}`);
      const mailto = `mailto:${encodeURIComponent(m.email || "")}?subject=${encodeURIComponent("Re: " + subject)}&body=${mailBody}`;
      return `
      <article class="adm-msg${m.read ? "" : " adm-msg--unread"}" data-id="${esc(m.id)}">
        <div class="adm-msg-head">
          <div>
            <b>${esc(m.name || "Anonymous")}</b>
            ${m.read ? "" : '<span class="adm-unread-badge">Unread</span>'}
            <span class="adm-msg-subject">${esc(subject)}</span>
          </div>
          <time>${esc(fmtDate(m.date))}</time>
        </div>
        <p class="adm-msg-meta">${esc(m.email || "no email provided")}</p>
        <div class="adm-msg-body">${esc(m.message || "")}</div>
        <div class="adm-msg-actions">
          <button class="adm-mini-btn" type="button" data-act="toggle">${m.read ? "Mark unread" : "Mark read"}</button>
          <a class="adm-mini-btn" href="${esc(mailto)}">Reply via mailto</a>
          <button class="adm-mini-btn adm-mini-btn--del" type="button" data-act="del">Delete</button>
        </div>
      </article>`;
    }).join("");
  } catch (e) { console.warn("[admin] messages render failed", e); }
}

function initMessages() {
  const box = el("adm-msg-list");
  if (box) box.addEventListener("click", e => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
    if (!btn) return;
    const card = btn.closest ? btn.closest(".adm-msg") : null;
    if (!card) return;
    const m = (DATA.messages || []).find(x => x.id === card.dataset.id);
    if (!m) return;
    if (btn.dataset.act === "toggle") {
      m.read = !m.read;
      if (saveData()) { renderMessages(); toast(m.read ? "Marked read" : "Marked unread", "", "success", 1800); }
      return;
    }
    if (btn.dataset.act === "del") {
      if (!window.confirm(`Delete the message from “${m.name || "Anonymous"}”?`)) return;
      DATA.messages = (DATA.messages || []).filter(x => x.id !== m.id);
      if (saveData()) { renderMessages(); toast("Message deleted", "Removed from the inbox.", "success", 2400); }
    }
  });

  on("adm-msg-export", "click", () => {
    const items = DATA.messages || [];
    if (!items.length) { toast("Nothing to export", "The inbox is empty.", "info", 2400); return; }
    download("aditya-messages-" + today() + ".json", JSON.stringify(items, null, 2));
    toast("Export started", `${items.length} message(s) downloaded as JSON.`, "success");
  });
}

/* ==========================================================================
   14. DASHBOARD / ANALYTICS TAB
   ========================================================================== */
function renderBars(containerId, obj, opts) {
  const box = el(containerId);
  if (!box) return;
  opts = opts || {};
  try {
    const entries = Object.keys(obj || {})
      .map(k => [k, Number(obj[k]) || 0])
      .filter(e => e[1] > 0)
      .sort((a, b) => b[1] - a[1]);
    if (opts.top) entries.length = Math.min(entries.length, opts.top);
    if (!entries.length) {
      box.innerHTML = `<p class="adm-bars-empty">${esc(opts.empty || "No data recorded yet.")}</p>`;
      return;
    }
    const max = Math.max.apply(null, entries.map(e => e[1])) || 1;
    box.innerHTML = entries.map(e => `
      <div class="adm-bar-row">
        <span class="adm-bar-label" title="${esc(e[0])}">${esc(e[0])}</span>
        <span class="adm-bar-value">${e[1]}${opts.suffix || ""}</span>
        <span class="adm-bar"><i style="width:${Math.max(3, Math.round((e[1] / max) * 100))}%"></i></span>
      </div>`).join("");
  } catch (e) { console.warn("[admin] bars failed", e); }
}

function renderDashboard() {
  try {
    const a = loadAnalytics();
    const messages = DATA.messages || [];
    const unread = messages.filter(m => !m.read).length;
    const photos = (DATA.gallery || []).filter(g => g.src).length + (DATA.profile.photo ? 1 : 0);

    const stats = [
      ["Visits", a ? a.visits : 0],
      ["Pageviews", a ? a.pageviews : 0],
      ["Messages", unread + " / " + messages.length],
      ["Projects", (DATA.projects || []).length],
      ["Skills", (DATA.skills || []).length],
      ["Photos", photos]
    ];
    const cards = el("adm-stat-cards");
    if (cards) {
      cards.innerHTML = stats.map(s =>
        `<div class="adm-stat"><b>${esc(String(s[1]))}</b><span>${esc(s[0])}</span></div>`).join("");
    }

    renderBars("adm-bars-sections", a ? a.sections : null,
      { top: 8, empty: "No section views yet — open the live site to start collecting." });
    renderBars("adm-bars-devices", a ? a.devices : null,
      { empty: "No device data yet." });
    renderBars("adm-bars-referrers", a ? a.referrers : null,
      { top: 6, empty: "No referrers yet (direct visits only)." });
    renderBars("adm-bars-events", a ? a.events : null,
      { top: 8, empty: "No events tracked yet." });

    const perfBox = el("adm-perf");
    if (perfBox) {
      const perf = a && a.perf;
      if (perf && (perf.loadMs || perf.domMs)) {
        const max = Math.max(Number(perf.loadMs) || 0, Number(perf.domMs) || 1) || 1;
        const rows = [
          ["DOM ready", Number(perf.domMs) || 0],
          ["Full load", Number(perf.loadMs) || 0]
        ];
        perfBox.innerHTML = rows.map(r => `
          <div class="adm-bar-row">
            <span class="adm-bar-label">${esc(r[0])}</span>
            <span class="adm-bar-value">${r[1]} ms</span>
            <span class="adm-bar"><i style="width:${Math.max(3, Math.round((r[1] / max) * 100))}%"></i></span>
          </div>`).join("");
      } else {
        perfBox.innerHTML = `<p class="adm-bars-empty">No performance data yet — load the live site once.</p>`;
      }
    }
  } catch (e) { console.warn("[admin] dashboard failed", e); }
}

function initDashboard() {
  on("adm-clear-analytics", "click", () => {
    if (!window.confirm("Clear all locally collected analytics (visits, pageviews, sections, devices, referrers, events, performance)?")) return;
    try { localStorage.removeItem(ANALYTICS_KEY); } catch (e) { console.warn(e); }
    renderDashboard();
    toast("Analytics cleared", "Local analytics data has been removed.", "success");
  });
}

/* ==========================================================================
   15. BACKUP TAB
   ========================================================================== */
function initBackup() {
  const nameEl = el("adm-export-name");
  if (nameEl) nameEl.textContent = "aditya-site-backup-" + today() + ".json";

  on("adm-export-btn", "click", () => {
    const ok = download("aditya-site-backup-" + today() + ".json", JSON.stringify(DATA, null, 2));
    if (ok) toast("Backup downloaded", "Keep the JSON file somewhere safe.", "success");
  });

  on("adm-import-input", "change", e => {
    const input = e.target;
    const file = input.files && input.files[0];
    const status = el("adm-import-status");
    if (!file) return;
    const reader = new FileReader();
    reader.onerror = () => {
      if (status) { status.hidden = false; status.textContent = "Could not read that file."; }
      toast("Import failed", "The file could not be read.", "error");
      input.value = "";
    };
    reader.onload = () => {
      input.value = "";
      let parsed;
      try { parsed = JSON.parse(String(reader.result || "")); }
      catch (err) {
        if (status) { status.hidden = false; status.textContent = "Invalid JSON file."; }
        toast("Import failed", "That file is not valid JSON.", "error");
        return;
      }
      const incoming = (parsed && typeof parsed.data === "object" && parsed.data) ? parsed.data : parsed;
      const looksValid = incoming && typeof incoming === "object" &&
        (incoming.profile || incoming.socials || incoming.projects || incoming.site || incoming.messages);
      if (!looksValid) {
        if (status) { status.hidden = false; status.textContent = "Not a valid site backup."; }
        toast("Import failed", "This does not look like a site backup file.", "error");
        return;
      }
      if (!window.confirm("Import this backup? Current content will be merged with the backup data (backup values win).")) {
        if (status) { status.hidden = false; status.textContent = "Import cancelled."; }
        return;
      }
      DATA = normalizeSocials(deepMerge(clone(DEFAULT_DATA), incoming));
      if (!saveData()) return;
      if (status) { status.hidden = false; status.textContent = "Backup imported successfully."; }
      renderAll();
      toast("Backup imported", "Site content restored from the file.", "success", 4200);
    };
    reader.readAsText(file);
  });
}

/* ==========================================================================
   16. RENDER ALL · BOOT
   ========================================================================== */
function renderAll() {
  fillPersonal();
  renderSocialList();
  renderProjects();
  renderSkills();
  renderAchievements();
  renderTimeline();
  renderGallery();
  fillSettings();
  renderMessages();
  renderDashboard();
}

const RENDERERS = {
  dashboard: renderDashboard,
  personal: fillPersonal,
  social: renderSocialList,
  projects: renderProjects,
  skills: function () { renderSkills(); renderAchievements(); renderTimeline(); },
  gallery: renderGallery,
  settings: fillSettings,
  messages: renderMessages,
  backup: function () {
    const nameEl = el("adm-export-name");
    if (nameEl) nameEl.textContent = "aditya-site-backup-" + today() + ".json";
  }
};

function boot() {
  DATA = loadData();
  initTabs();
  initAuth();
  initPersonal();
  initSocial();
  initProjects();
  initSkillsTab();
  initGallery();
  initSettings();
  initMessages();
  initDashboard();
  initBackup();

  updateMsgBadge();
  if (readSession()) showApp();
  else showGate(loadAdminRecord() ? "login" : "create");
}

try {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
} catch (e) {
  console.error("[admin] initialisation failed", e);
}

})();
