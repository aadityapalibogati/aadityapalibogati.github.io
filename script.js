/* ==========================================================================
   ADITYA PALI BOGATI — MY DIGITAL WORLD · Core engine
   Data layer · rendering · navigation · AI assistant · gallery · security
   ========================================================================== */
(function () {
"use strict";

/* ==========================================================================
   1. DATA LAYER
   Everything the site shows lives here. The admin dashboard (admin.html)
   edits the same record in localStorage. No server required.
   ========================================================================== */
const DATA_KEY = "apb:data_v1";
const VISITOR_KEY = "apb:visitor_v1";
const RECENT_KEY = "apb:recent_v1";
const ANALYTICS_KEY = "apb:analytics_v1";
const RATE_KEY = "apb:rate_v1";
const LANG_KEY = "apb:lang_v1";
const MUSIC_KEY = "apb:music_v1";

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

/* ---- storage helpers ---- */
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
function loadData() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (!raw) return structuredCloneSafe(DEFAULT_DATA);
    const data = deepMerge(structuredCloneSafe(DEFAULT_DATA), JSON.parse(raw));
    // One-time cleanup: the owner deleted these platforms — drop them from
    // previously stored data too (they can always be re-added in Admin).
    try {
      if (localStorage.getItem("apb:social_prune_v1") !== "1") {
        const GONE = ["x", "twitter", "linkedin", "pinterest", "discord", "github", "threads", "reddit"];
        if (Array.isArray(data.socials)) data.socials = data.socials.filter(s => s && GONE.indexOf(s.slug) === -1);
        localStorage.setItem("apb:social_prune_v1", "1");
      }
    } catch (e) { /* ignore */ }
    // One-time content refresh: swap the old untouched default projects/skills
    // for the new student-focused set (anything the owner edited is kept).
    try {
      if (localStorage.getItem("apb:content_v1") !== "1") {
        const OLD_P = ["My Personal Website", "Your Next Project", "Creative / AI Experiment"];
        if (Array.isArray(data.projects) && data.projects.length === OLD_P.length &&
            data.projects.every((p, i) => p && p.title === OLD_P[i])) {
          data.projects = structuredCloneSafe(DEFAULT_DATA.projects);
        }
        const OLD_S = ["HTML", "CSS", "JavaScript", "Web Development", "Programming Basics", "AI Tools", "Video Creation", "Creative Design"];
        if (Array.isArray(data.skills) && data.skills.length === OLD_S.length &&
            data.skills.every((s, i) => s && s.name === OLD_S[i])) {
          data.skills = structuredCloneSafe(DEFAULT_DATA.skills);
        }
        localStorage.setItem("apb:content_v1", "1");
      }
    } catch (e) { /* ignore */ }
    // One-time copy refresh: the calculator grew into a full suite, so update the
    // project description — but only where the owner never edited the old default.
    try {
      if (localStorage.getItem("apb:desc_p3_v1") !== "1") {
        const OLD_D = "Enter credits and grades per semester and instantly see CGPA, percentage and the grades you need next semester to reach your target — built for university result days.";
        const p3 = Array.isArray(data.projects) && data.projects.find(p => p && p.id === "p3");
        const defP3 = DEFAULT_DATA.projects.find(p => p.id === "p3");
        if (p3 && defP3 && p3.description === OLD_D) p3.description = defP3.description;
        localStorage.setItem("apb:desc_p3_v1", "1");
      }
    } catch (e) { /* ignore */ }
    // One-time wiring of the Student Resume Builder project to the real app in
    // student-resume-builder/ (only touches values the owner never edited).
    try {
      if (localStorage.getItem("apb:p5_live_v1") !== "1") {
        const OLD_D = "Fill in your education, projects and skills once and export a clean, printable CV — made for first internships, scholarship forms and part-time applications.";
        const p5 = Array.isArray(data.projects) && data.projects.find(p => p && p.id === "p5");
        const defP5 = DEFAULT_DATA.projects.find(p => p.id === "p5");
        if (p5 && defP5) {
          if (!p5.live) p5.live = defP5.live;
          if (p5.description === OLD_D) p5.description = defP5.description;
        }
        localStorage.setItem("apb:p5_live_v1", "1");
      }
    } catch (e) { /* ignore */ }
    // One-time wiring of the Quiz & Flashcard Trainer project to the real app in
    // quiz-flashcard-trainer/ (only touches values the owner never edited).
    try {
      if (localStorage.getItem("apb:p6_live_v1") !== "1") {
        const OLD_D = "Practice with active-recall quizzes and spaced repetition that adapts to what you keep getting wrong — so revision time goes where it matters most.";
        const p6 = Array.isArray(data.projects) && data.projects.find(p => p && p.id === "p6");
        const defP6 = DEFAULT_DATA.projects.find(p => p.id === "p6");
        if (p6 && defP6) {
          if (!p6.live) p6.live = defP6.live;
          if (p6.description === OLD_D) p6.description = defP6.description;
        }
        localStorage.setItem("apb:p6_live_v1", "1");
      }
    } catch (e) { /* ignore */ }
    return data;
  } catch (e) { return structuredCloneSafe(DEFAULT_DATA); }
}
function structuredCloneSafe(obj) { return JSON.parse(JSON.stringify(obj)); }
function saveData() {
  try { localStorage.setItem(DATA_KEY, JSON.stringify(DATA)); return true; }
  catch (e) { toast("Storage full", "Could not save — browser storage is full. Try removing large photos.", "error"); return false; }
}
let DATA = loadData();

/* Public handle for quick console tweaks — all site data lives in this
   browser's localStorage anyway (see README), so exposing it is safe. */
window.APB = { get data() { return DATA; }, save: saveData };

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => "x" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==========================================================================
   2. TOASTS / NOTIFICATIONS
   ========================================================================== */
const toastStack = $("#toast-stack");
function toast(title, msg, type = "info", ms = 4200) {
  if (!toastStack) return;
  const el = document.createElement("div");
  el.className = "toast " + (type === "info" ? "" : type);
  el.innerHTML = `<div><b>${esc(title)}</b>${msg ? `<span>${esc(msg)}</span>` : ""}</div>`;
  toastStack.appendChild(el);
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 420); }, ms);
}

/* ==========================================================================
   3. THEME / ACCENT / LANGUAGE
   ========================================================================== */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  DATA.site.theme = theme; saveData();
}
function applyAccent(accent) {
  document.documentElement.setAttribute("data-accent", accent);
  DATA.site.accent = accent; saveData();
}
$("#theme-btn").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  toast(next === "dark" ? "Dark mode" : "Light mode", "Theme updated.", "info", 2200);
});

const I18N = {
  en: {
    greeting: "Hello, I'm", welcomeLine1: "WELCOME TO MY", welcomeLine2: "DIGITAL WORLD.",
    subtitle: "Discover My Journey, Creativity, Projects & Digital Presence.",
    ctaExplore: "Explore My World", ctaAbout: "About Me", ctaPortfolio: "View Portfolio", ctaContact: "Contact Me",
    aboutLabel: "Get to know me", skillsLabel: "What I work with", portfolioLabel: "Selected work",
    projectsLabel: "Things I build", galleryLabel: "Moments", socialLabel: "My networks",
    identityLabel: "Share who I am", contactLabel: "Say hello"
  },
  ne: {
    greeting: "नमस्ते, म छु", welcomeLine1: "मेरो", welcomeLine2: "डिजिटल संसारमा स्वागत छ।",
    subtitle: "मेरो यात्रा, रचनात्मकता, परियोजना र डिजिटल उपस्थिति खोज्नुहोस्।",
    ctaExplore: "मेरो संसार हेर्नुहोस्", ctaAbout: "मेरो बारेमा", ctaPortfolio: "पोर्टफोलियो", ctaContact: "सम्पर्क गर्नुहोस्",
    aboutLabel: "मेरो बारेमा", skillsLabel: "मेरा सीपहरू", portfolioLabel: "छानिएका कामहरू",
    projectsLabel: "मेरा परियोजनाहरू", galleryLabel: "तस्बिरहरू", socialLabel: "सामाजिक सञ्जाल",
    identityLabel: "मेरो परिचय", contactLabel: "सम्पर्क"
  }
};
function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  $$("[data-i18n]").forEach(el => { const k = el.getAttribute("data-i18n"); if (dict[k]) el.textContent = dict[k]; });
  DATA.site.language = lang; saveData();
  localStorage.setItem(LANG_KEY, lang);
  $$("#lang-menu button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
}
$("#lang-btn").addEventListener("click", e => { e.stopPropagation(); $(".lang-wrap").classList.toggle("open"); });
$$("#lang-menu button").forEach(b => b.addEventListener("click", () => { applyLang(b.dataset.lang); $(".lang-wrap").classList.remove("open"); toast("Language", b.dataset.lang === "ne" ? "नेपाली भाषा चयन भयो।" : "English selected.", "info", 2200); }));
document.addEventListener("click", e => { if (!e.target.closest(".lang-wrap")) $(".lang-wrap").classList.remove("open"); });

/* ==========================================================================
   4. PROFILE RENDERING (everything data-driven)
   ========================================================================== */
const FALLBACK_HTML = `<div class="photo-fallback"><span>AP</span></div>`;
function setPhoto(imgEl, fallbackEl, src) {
  if (!imgEl) return;
  if (src) {
    imgEl.src = src; imgEl.hidden = false;
    imgEl.onerror = () => { imgEl.hidden = true; if (fallbackEl) fallbackEl.style.display = "grid"; };
    if (fallbackEl) fallbackEl.style.display = "none";
  } else {
    imgEl.hidden = true; imgEl.removeAttribute("src");
    if (fallbackEl) fallbackEl.style.display = "grid";
  }
}
function iconImg(slug, color, alt) {
  const c = (color || "#4f8cff").replace("#", "");
  return `https://cdn.simpleicons.org/${slug}/${c}`;
}
function socialIconHTML(s, size) {
  const initial = esc(s.name.charAt(0));
  return `<img src="${iconImg(s.slug, s.color)}" alt="${esc(s.name)}" loading="lazy"
    onerror="this.outerHTML='<span class=\\'s-fallback\\'>${initial}</span>'">`;
}

function renderProfile() {
  const p = DATA.profile;
  document.title = `${p.fullName} | My Digital World`;
  $("#nav-logo .nav-logo-text").innerHTML = `${esc(p.fullName.split(" ")[0])}<span class="dot">.</span>`;

  setPhoto($("#profile-photo"), $("#photo-fallback"), p.photo);
  setPhoto($("#about-photo"), $("#about-photo-fallback"), p.photo);
  setPhoto($("#id-photo"), $("#id-photo-fallback"), p.photo);
  setPhoto($("#footer-photo"), $("#footer-photo-fallback"), p.photo);

  $("#typed-name").dataset.name = p.fullName;
  $("#hero-location").textContent = p.location;
  $("#about-name").textContent = p.fullName;
  $("#about-location").textContent = p.location;
  $("#about-intro").textContent = p.intro;
  $("#about-education").textContent = p.education || "Add your educational background from the admin dashboard.";
  $("#about-interests").textContent = p.interests || "—";
  $("#about-ambitions").textContent = p.ambitions || "—";
  $("#about-achievements").textContent = p.achievements || (DATA.achievements.length ? DATA.achievements.map(a => a.title).join(" · ") : "Achievements will be listed here once added.");
  $("#footer-name").textContent = p.fullName;
  $("#footer-copy-name").textContent = p.fullName;
  $("#footer-intro").textContent = p.footerIntro || p.intro;
  $("#contact-name").textContent = p.fullName;
  $("#contact-location").textContent = p.location;

  const emailEl = $("#contact-email");
  if (p.email) { emailEl.innerHTML = `<a href="mailto:${esc(p.email)}" style="color:var(--accent)">${esc(p.email)}</a>`; }
  else emailEl.textContent = "Not published";
  const phoneEl = $("#contact-phone");
  if (phoneEl) {
    const digits = (p.whatsapp || "").replace(/\D/g, "");
    if (digits) phoneEl.innerHTML = `<a href="tel:+${esc(digits)}" style="color:var(--accent)">+${esc(digits)}</a>`;
    else phoneEl.textContent = "Not published";
  }
  $("#contact-wa").textContent = p.whatsapp ? `+${p.whatsapp.replace(/\D/g, "")} — chat now` : "Number not published";

  // timeline
  const tl = $("#timeline-list");
  if (!DATA.timeline.length) tl.innerHTML = `<li class="timeline-empty">Your journey timeline will appear here. Add milestones from the admin dashboard.</li>`;
  else tl.innerHTML = DATA.timeline.map(t => `
    <li><span class="t-date">${esc(t.date || "")}</span>
      <p class="t-title">${esc(t.title)}</p>
      <p class="t-text">${esc(t.text || "")}</p></li>`).join("");

  // identity card
  $("#id-name").textContent = p.fullName;
  $("#id-tagline").textContent = p.tagline || "My Digital World";
  $("#id-location").textContent = p.location;
  const siteUrl = p.website || location.href.split("#")[0];
  $("#id-website").textContent = p.website || "Add your domain in the admin dashboard";
  $("#id-links").innerHTML = [
    p.email ? `<a href="mailto:${esc(p.email)}">✉️ Email</a>` : "",
    p.whatsapp ? `<a href="https://wa.me/${esc(p.whatsapp.replace(/\D/g, ""))}?text=${encodeURIComponent(p.whatsappMessage || "")}" target="_blank" rel="noopener">💬 WhatsApp</a>` : "",
    `<a href="#contact">📨 Contact Form</a>`
  ].join("");

  const activeSocials = DATA.socials.filter(s => s.url);
  $("#id-socials").innerHTML = activeSocials.slice(0, 8).map(s =>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener" title="${esc(s.name)}">${socialIconHTML(s)}</a>`).join("")
    || `<span style="font-size:.8rem;color:#a9b6dd">Social links will appear here once added.</span>`;

  renderContactSocials();
  renderFooterSocials();
  renderQRs();
}

function miniSocialHTML(list, limit) {
  return list.slice(0, limit || 15).map(s => `
    <a href="${s.url ? esc(s.url) : "#social"}" ${s.url ? 'target="_blank" rel="noopener"' : ""} title="${esc(s.name)}" data-social="${esc(s.id)}">
      ${socialIconHTML(s)}
    </a>`).join("");
}
function renderContactSocials() { $("#contact-socials").innerHTML = miniSocialHTML(DATA.socials.filter(s => s.url), 8) || `<p style="font-size:.85rem;color:var(--muted)">Social links coming soon.</p>`; }
function renderFooterSocials() { $("#footer-socials").innerHTML = miniSocialHTML(DATA.socials.filter(s => s.url), 10); }

/* ==========================================================================
   5. SOCIAL HUB
   ========================================================================== */
function renderSocials() {
  const grid = $("#social-grid");
  grid.innerHTML = DATA.socials.map(s => {
    const hasUrl = !!s.url;
    const followers = s.followers ? `<p class="s-followers on">${esc(s.followers)} followers</p>` : `<p class="s-followers"></p>`;
    return `
    <article class="s-card reveal" style="--brand:${esc(s.color)}">
      <div class="s-ic">${socialIconHTML(s)}</div>
      <h3 class="s-name">${esc(s.name)}</h3>
      <p class="s-handle">${hasUrl ? esc(shortUrl(s.url)) : "Profile link not published yet"}</p>
      ${followers}
      <div class="s-actions">
        ${hasUrl
          ? `<a class="s-visit" href="${esc(s.url)}" target="_blank" rel="noopener">Visit Profile ↗</a>
             <button data-copy="${esc(s.url)}">⧉ Copy</button>`
          : `<button class="s-visit" data-missing="${esc(s.name)}">Visit Profile ↗</button>
             <button data-missing-copy="1">⧉ Copy</button>`}
      </div>
      ${hasUrl ? "" : `<p class="s-no-link">Add your real profile URL from the admin dashboard — no usernames are invented here.</p>`}
    </article>`;
  }).join("");

  grid.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", () => copyText(b.dataset.copy, "Link copied")));
  grid.querySelectorAll("[data-missing]").forEach(b => b.addEventListener("click", () => toast("Link not set", `${b.dataset.missing} profile URL hasn't been added yet.`, "info")));
  grid.querySelectorAll("[data-missing-copy]").forEach(b => b.addEventListener("click", () => toast("Nothing to copy", "No profile URL has been added yet.", "info")));
  observeReveals();
}
function shortUrl(u) { try { return u.replace(/^https?:\/\//, "").replace(/\/$/, ""); } catch (e) { return u; } }

/* ==========================================================================
   6. SKILLS / ACHIEVEMENTS / STATS
   ========================================================================== */
let activeSkillCat = "All";
function renderSkills() {
  const cats = ["All", ...Array.from(new Set(DATA.skills.map(s => s.category).filter(Boolean)))];
  if (!cats.includes(activeSkillCat)) activeSkillCat = "All";
  $("#skill-tabs").innerHTML = cats.map(c =>
    `<button class="skill-tab ${c === activeSkillCat ? "active" : ""}" data-cat="${esc(c)}" role="tab">${esc(c)}</button>`).join("");
  $$("#skill-tabs .skill-tab").forEach(b => b.addEventListener("click", () => { activeSkillCat = b.dataset.cat; renderSkills(); }));

  const list = DATA.skills.filter(s => activeSkillCat === "All" || s.category === activeSkillCat);
  $("#skills-grid").innerHTML = list.length ? list.map(s => `
    <div class="skill-card reveal">
      <div class="sc-top"><span class="sc-name">${esc(s.name)}</span><span class="sc-cat">${esc(s.category || "Skill")}</span></div>
      <p class="sc-note">${esc(s.note || "")}</p>
      <div class="sc-bar"><span class="sc-fill" data-level="${Number(s.level) || 0}"></span></div>
      <div class="sc-val"><span>Self-assessed progress</span><b>${Number(s.level) || 0}%</b></div>
    </div>`).join("")
    : `<div class="empty-state"><b>No skills in this category yet</b>Add skills from the admin dashboard.</div>`;

  // achievements
  $("#ach-grid").innerHTML = DATA.achievements.length ? DATA.achievements.map(a => `
    <div class="ach-card reveal">
      <span class="ach-ic">${esc(a.icon || "🏅")}</span>
      <h5>${esc(a.title)}</h5>
      <p>${esc(a.note || "")}</p>
      ${a.date ? `<span class="ach-date">${esc(a.date)}</span>` : ""}
    </div>`).join("")
    : `<div class="ach-empty">🏆 No achievements added yet — real milestones only. Add yours from the admin dashboard.</div>`;

  updateCounters();
  observeReveals();
  animateFills();
}
function animateFills() {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.width = e.target.dataset.level + "%"; io.unobserve(e.target); }
  }), { threshold: 0.4 });
  $$(".sc-fill").forEach(f => io.observe(f));
}
function updateCounters() {
  const projects = DATA.projects.length;
  const skills = DATA.skills.length;
  const socials = DATA.socials.length;
  const photos = DATA.gallery.filter(g => g.src).length + (DATA.profile.photo ? 1 : 0);
  const set = (id, v) => { const el = $(id); if (el) el.dataset.target = v; };
  set("#stat-projects", projects); set("#stat-skills", skills); set("#stat-socials", socials); set("#stat-photos", photos);
  set("#s-projects", projects); set("#s-skills", skills); set("#s-achievements", DATA.achievements.length); set("#s-platforms", socials);
  animateCounters();
}
function animateCounters() {
  $$(".counter").forEach(el => {
    const target = Number(el.dataset.target || el.dataset.countFrom || 0);
    if (el.dataset.done === String(target)) return;
    const start = Number(el.textContent.replace(/\D/g, "")) || 0;
    if (reduceMotion || start === target) { el.textContent = target; el.dataset.done = target; return; }
    const dur = 1100, t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(start + (target - start) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step); else el.dataset.done = target;
    };
    requestAnimationFrame(step);
  });
}

/* ==========================================================================
   7. PORTFOLIO & PROJECTS
   ========================================================================== */
const CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "web", label: "Websites" },
  { id: "programming", label: "Programming" },
  { id: "creative", label: "Creative" },
  { id: "ai", label: "AI Projects" },
  { id: "video", label: "Video" },
  { id: "experiment", label: "Experiments" },
  { id: "other", label: "Other" }
];
const catLabel = id => (CATEGORIES.find(c => c.id === id) || { label: id || "Project" }).label;
let pfFilter = "all", prFilter = "all";

const CAT_EMOJI = { web: "🌐", programming: "💻", ai: "🤖", creative: "🎨", video: "🎬", experiment: "🧪", other: "🚀" };

/* A living, animated mock of Aditya's own personal website — shown as the
   preview of the "My Personal Website" project card. */
function websiteMock() {
  return `<div class="pw">
    <div class="pw-bar"><i></i><i></i><i></i><span class="pw-url">index.html</span></div>
    <div class="pw-hero">
      <span class="pw-orb"></span>
      <p class="pw-hello">Hi, I'm <b>Aditya Pali Bogati</b></p>
      <p class="pw-type"><span>Student &middot; Creator &middot; Developer</span><i class="pw-caret"></i></p>
      <div class="pw-btns"><span class="pw-btn on">Let's Talk</span><span class="pw-btn">View Work</span></div>
    </div>
    <div class="pw-grid">
      <div class="pw-card"><b>About</b><span class="pw-line" style="width:90%"></span><span class="pw-line" style="width:64%"></span><span class="pw-line" style="width:78%"></span></div>
      <div class="pw-card"><b>Skills</b><span class="pw-skl"><u style="--w:82%"></u></span><span class="pw-skl"><u style="--w:60%"></u></span><span class="pw-skl"><u style="--w:72%"></u></span></div>
      <div class="pw-card"><b>Projects</b><span class="pw-tiles"><u></u><u></u><u></u></span></div>
    </div>
    <span class="pw-badge">&#9679; LIVE PREVIEW</span>
    <span class="pw-shine"></span>
  </div>`;
}

function projectMedia(p) {
  if (p.image) return `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">`;
  if (p.id === "p1") return websiteMock();
  if (p.id === "p2") return notesCoverHTML();
  if (p.id === "p4") return examCoverHTML();
  if (p.id === "p3") return cgCoverHTML();
  const emoji = CAT_EMOJI[p.category] || "🚀";
  return `<div class="pf-cover" data-cat="${esc(p.category || "other")}">
    <span class="pf-cover-emoji">${emoji}</span>
    <h5>${esc(p.title)}</h5>
    <div class="pf-cover-tags">${(p.tech || []).slice(0, 4).map(t => `<i>${esc(t)}</i>`).join("")}</div>
  </div>`;
}
function renderFilters() {
  const html = CATEGORIES.map(c => `<button class="filter-btn ${c.id === "all" ? "active" : ""}" data-filter="${c.id}">${c.label}</button>`).join("");
  $("#portfolio-filters").innerHTML = html;
  $("#project-filters").innerHTML = html;
  $$("#portfolio-filters .filter-btn").forEach(b => b.addEventListener("click", () => { pfFilter = b.dataset.filter; renderPortfolio(); }));
  $$("#project-filters .filter-btn").forEach(b => b.addEventListener("click", () => { prFilter = b.dataset.filter; renderProjects(); }));
}
function renderPortfolio() {
  $$("#portfolio-filters .filter-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.filter === pfFilter);
    const f = b.dataset.filter;
    const n = f === "all" ? DATA.projects.length : DATA.projects.filter(p => p.category === f).length;
    if (b.dataset.base === undefined) b.dataset.base = b.textContent.trim();
    b.innerHTML = `${esc(b.dataset.base)}<b class="fcount">${n}</b>`;
  });
  const list = DATA.projects.filter(p => pfFilter === "all" || p.category === pfFilter);
  $("#portfolio-grid").innerHTML = list.length ? list.map(p => {
    const isMock = p.id === "p1";
    const showTitle = !!p.image || isMock;
    return `
    <article class="pf-item reveal${isMock ? " pf-item-mock" : ""}" data-project="${esc(p.id)}" data-cat="${esc(p.category || "other")}">
      <span class="pf-tag">${esc(catLabel(p.category))}</span>
      ${p.placeholder ? `<span class="pf-badge-placeholder">PLACEHOLDER</span>` : ""}
      <div class="pf-media">${projectMedia(p)}</div>
      <div class="pf-overlay">
        ${showTitle ? `<h4>${esc(p.title)}</h4>` : ""}
        <div class="pf-ov-tags">${showTitle ? (p.tech || []).slice(0, 4).map(t => `<span>${esc(t)}</span>`).join("") : ""}<span class="pf-ov-open">View details ↗</span></div>
      </div>
    </article>`;
  }).join("")
    : `<div class="empty-state"><b>Nothing in this category yet</b>New work will appear here as it is added.</div>`;
  $$("#portfolio-grid .pf-item").forEach(el => el.addEventListener("click", () => openProject(el.dataset.project)));
  observeReveals();
}
function renderProjects() {
  $$("#project-filters .filter-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.filter === prFilter);
    const f = b.dataset.filter;
    const n = f === "all" ? DATA.projects.length : DATA.projects.filter(p => p.category === f).length;
    if (b.dataset.base === undefined) b.dataset.base = b.textContent.trim();
    b.innerHTML = `${esc(b.dataset.base)}<b class="fcount">${n}</b>`;
  });
  const list = DATA.projects.filter(p => prFilter === "all" || p.category === prFilter);
  $("#projects-grid").innerHTML = list.length ? list.map(p => `
    <article class="project-card reveal">
      <div class="pc-media${p.image ? "" : " pc-media-fill"}">${projectMedia(p)}
        ${p.placeholder ? `<span class="pf-badge-placeholder">PLACEHOLDER</span>` : ""}
      </div>
      <div class="pc-body">
        <p class="pc-cat">${esc(catLabel(p.category))}${p.date ? " · " + esc(p.date) : ""}</p>
        <h3 class="pc-title">${esc(p.title)}</h3>
        <p class="pc-desc">${esc(p.description)}</p>
        ${p.tech && p.tech.length ? `<div class="pc-tech">${p.tech.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
        <div class="pc-foot">
          <button class="primary" data-open="${esc(p.id)}">Details</button>
          ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live ↗</a>` : ""}
          ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
        </div>
      </div>
    </article>`).join("")
    : `<div class="empty-state"><b>No projects in this category yet</b>Add your first project from the admin dashboard.</div>`;

  $$("#projects-grid [data-open]").forEach(b => b.addEventListener("click", () => openProject(b.dataset.open)));
  observeReveals();
  renderRecent();
}
function openProject(id) {
  const p = DATA.projects.find(x => x.id === id); if (!p) return;
  const pmBox = $("#pm-img");
  pmBox.classList.toggle("pm-fill", !p.image);
  pmBox.innerHTML = projectMedia(p);
  $("#pm-cat").textContent = catLabel(p.category) + (p.date ? " · " + p.date : "");
  $("#pm-title").textContent = p.title;
  $("#pm-desc").textContent = p.description;
  $("#pm-tech").innerHTML = (p.tech || []).map(t => `<span>${esc(t)}</span>`).join("");
  const extra = $("#pm-extra");
  if (p.id === "p4" && extra) {
    extra.hidden = false;
    extra.innerHTML = examPanelHTML();
    examTick();
  } else if (p.id === "p2" && extra) {
    extra.hidden = false;
    extra.innerHTML = notesPanelHTML();
    initNotesPanel();
  } else if (p.id === "p3" && extra) {
    extra.hidden = false;
    extra.innerHTML = `<div class="cg" id="cg-root"></div>`;
    cgLoad();
    initCGPA();
  } else if (extra) {
    extra.hidden = true;
    extra.innerHTML = "";
  }
  $("#pm-links").innerHTML = [
    p.live ? `<a class="btn btn-primary btn-sm" href="${esc(p.live)}" target="_blank" rel="noopener">Live Project ↗</a>` : "",
    p.github ? `<a class="btn btn-outline btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ""
  ].join("");
  openModal("#project-modal");
  pushRecent(p.title);
}

/* ==========================================================================
   CLASS TIMETABLE + EXAM COUNTDOWN  (live widget for project "p4")
   Exam: Falgun 11, 2083 BS (≈ 23 Feb 2027)  ·  Today: Mangsir 27, 2083 BS
   ========================================================================== */
const EXAM = {
  target:  Date.parse("2027-02-23T00:00:00+05:45"), // Falgun 11, 2083 BS
  start:   Date.parse("2026-11-17T00:00:00+05:45"), // Mangsir 1, 2083 BS
  bsDate:  "Falgun 11, 2083",
  adDate:  "23 February 2027",
  todayBS: "Mangsir 27, 2083",
  days: ["Sun", "Mon", "Tue", "Wed", "Thu"],
  rows: ["09:00 – 09:45", "09:45 – 10:30", "10:30 – 11:15", "11:15 – 11:30", "11:30 – 12:15", "12:15 – 13:00"],
  subjects: {
    math:    { name: "Mathematics",   short: "Math",          color: "#4f8cff", emoji: "📐" },
    english: { name: "English",       short: "English",       color: "#f472b6", emoji: "📖" },
    c:       { name: "C-Programming", short: "C-Programming", color: "#22c55e", emoji: "💻" },
    it:      { name: "IT",            short: "IT",            color: "#a78bfa", emoji: "🖥️" },
    physics: { name: "Physics",       short: "Physics",       color: "#f59e0b", emoji: "⚛️" },
    brk:     { name: "Break",         short: "Break",         color: "#64748b", emoji: "☕" }
  },
  grid: {
    Sun: ["math",    "english", "c",       "brk", "it",      "physics"],
    Mon: ["physics", "math",    "english", "brk", "c",       "it"],
    Tue: ["c",       "it",      "math",    "brk", "physics", "english"],
    Wed: ["english", "physics", "it",      "brk", "math",    "c"],
    Thu: ["it",      "c",       "physics", "brk", "english", "math"]
  }
};

function examTimetableHTML() {
  const todayName = EXAM.days[new Date().getDay()] || "";
  const head = `<tr><th class="tt-time-h">Time</th>${EXAM.days.map(d =>
    `<th class="tt-day${d === todayName ? " is-today" : ""}">${d}${d === todayName ? "<i>&#9679; today</i>" : ""}</th>`).join("")}</tr>`;
  const body = EXAM.rows.map((t, r) => `<tr><th class="tt-time">${esc(t)}</th>${EXAM.days.map(d => {
    const k = EXAM.grid[d][r];
    const s = EXAM.subjects[k] || EXAM.subjects.brk;
    const isBrk = k === "brk";
    return `<td class="${isBrk ? "tt-break " : ""}${d === todayName ? "is-today" : ""}">` +
      `<span class="tt-pill" style="--sc:${s.color}">${isBrk ? s.emoji + " Break" : `<i></i>${s.emoji} ${esc(s.short)}`}</span></td>`;
  }).join("")}</tr>`).join("");
  const legend = Object.keys(EXAM.subjects).filter(k => k !== "brk").map(k => {
    const s = EXAM.subjects[k];
    return `<span><i style="background:${s.color}"></i>${s.emoji} ${esc(s.name)}</span>`;
  }).join("");
  return `<div class="tt-block">
    <div class="tt-head">
      <h4>&#127891; Weekly Class Timetable</h4>
      <span class="tt-chip">${todayName ? "Today &middot; " + todayName : "Weekend &mdash; no classes"}</span>
    </div>
    <div class="tt-wrap"><table class="tt"><thead>${head}</thead><tbody>${body}</tbody></table></div>
    <div class="tt-legend">${legend}</div>
  </div>`;
}

const EC_UNITS = [["d", "Days"], ["h", "Hours"], ["m", "Minutes"], ["s", "Seconds"]];
function examCountHTML() {
  return `<div class="exam">
    <div class="exam-head">
      <span class="exam-live"><i></i> EXAM COUNTDOWN</span>
      <span class="exam-when">&#128197; ${EXAM.bsDate} <b>&middot;</b> ${EXAM.adDate}</span>
    </div>
    <div class="ec-grid">${EC_UNITS.map(([u, l]) => `
      <div class="ec-unit ec-${u}">
        <span class="ec-num js-ec-${u}">--</span>
        <span class="ec-lbl">${l}</span>
        <span class="ec-glow" aria-hidden="true"></span>
      </div>`).join("")}</div>
    <div class="exam-progress">
      <div class="ep-track"><span class="js-ep-fill"></span></div>
      <div class="ep-meta">
        <span>&#127793; ${EXAM.todayBS}</span>
        <b class="js-ep-note">calculating…</b>
        <span>&#127919; ${EXAM.bsDate}</span>
      </div>
    </div>
  </div>`;
}
function examPanelHTML() { return examCountHTML() + examTimetableHTML(); }
function examCoverHTML() {
  return `<div class="pf-cover exam-cover" data-cat="web">
    <span class="ec-mini-badge"><i></i> EXAM IN</span>
    <div class="ec-mini"><b class="js-ec-d">--</b><span>days to go</span></div>
    <h5>Class Timetable &amp; Exam Countdown</h5>
    <div class="pf-cover-tags"><i>Math</i><i>English</i><i>C-Programming</i><i>IT</i><i>Physics</i></div>
  </div>`;
}

let examTimer = null;
function setEC(u, v) {
  const str = String(v).padStart(2, "0");
  $$(".js-ec-" + u).forEach(el => {
    if (el.textContent !== str) {
      el.textContent = str;
      el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick");
    }
  });
}
function examTick() {
  const now = Date.now();
  const diff = EXAM.target - now;
  if (diff <= 0) {
    setEC("d", 0); setEC("h", 0); setEC("m", 0); setEC("s", 0);
    $$(".js-ep-note").forEach(el => { el.textContent = "&#127919; Exam day is here!"; el.innerHTML = "&#127919; Exam day is here!"; });
    return;
  }
  setEC("d", Math.floor(diff / 86400000));
  setEC("h", Math.floor(diff / 3600000) % 24);
  setEC("m", Math.floor(diff / 60000) % 60);
  setEC("s", Math.floor(diff / 1000) % 60);
  const pct = Math.min(100, Math.max(0, ((now - EXAM.start) / (EXAM.target - EXAM.start)) * 100));
  $$(".js-ep-fill").forEach(el => { el.style.width = pct.toFixed(2) + "%"; });
  $$(".js-ep-note").forEach(el => { el.textContent = pct.toFixed(1) + "% of the journey done"; });
}
function startExamClock() { examTick(); if (!examTimer) examTimer = setInterval(examTick, 1000); }
startExamClock();

/* ==========================================================================
   SMART STUDY NOTES — BSc CSIT drive (project "p2")
   Course list taken verbatim from the official TU / IoST syllabus
   "Bsc CSIT new course (2079)" published by the Central Department:
   https://cdcsit.tu.edu.np/downloads
   ========================================================================== */
const CSIT = {
  dept: "Central Department of Computer Science & Information Technology",
  uni: "Farwestern University of Sudurpashim",
  site: "https://cdcsit.tu.edu.np/pages/bs-2733",
  syllabus: "https://portal.tu.edu.np/downloads/2025_12_03_16_19_29.pdf",
  semesters: [
    { n: "I", label: "Semester I", credit: 15, core: [
      ["CSC114", "Introduction to Information Technology"], ["CSC115", "C Programming"],
      ["", "English"], ["MTH117", "Mathematics I"], ["PHY118", "Physics"] ] },
    { n: "II", label: "Semester II", credit: 15, core: [
      ["CSC165", "Discrete Structure"], ["CSC166", "Object Oriented Programming"],
      ["CSC167", "Microprocessor"], ["MTH168", "Mathematics II"], ["STA169", "Statistics I"] ] },
    { n: "III", label: "Semester III", credit: 15, core: [
      ["CSC211", "Data Structure and Algorithms"], ["CSC212", "Numerical Method"],
      ["CSC213", "Computer Architecture"], ["CSC214", "Computer Graphics"], ["STA215", "Statistics II"] ] },
    { n: "IV", label: "Semester IV", credit: 15, core: [
      ["CSC262", "Theory of Computation"], ["CSC263", "Computer Networks"],
      ["CSC264", "Operating Systems"], ["CSC265", "Database Management System"], ["CSC266", "Artificial Intelligence"] ] },
    { n: "V", label: "Semester V", credit: 18, core: [
      ["CSC325", "Design and Analysis of Algorithms"], ["CSC326", "System Analysis and Design"],
      ["CSC327", "Cryptography"], ["CSC328", "Simulation and Modeling"], ["CSC329", "Web Technology"] ],
      electives: [["CSC330", "Multimedia Computing"], ["CSC331", "Wireless Networking"], ["CSC332", "Image Processing"],
      ["CSC333", "Knowledge Management"], ["CSC334", "Society and Ethics in Information Technology"], ["CSC335", "Microprocessor Based Design"]],
      electiveLabel: "Elective I" },
    { n: "VI", label: "Semester VI", credit: 18, core: [
      ["CSC375", "Software Engineering"], ["CSC376", "Compiler Design and Construction"],
      ["CSC377", "E-Governance"], ["CSC378", "NET Centric Computing"], ["CSC379", "Technical Writing"] ],
      electives: [["CSC380", "Applied Logic"], ["CSC381", "E-commerce"], ["CSC382", "Automation and Robotics"],
      ["CSC383", "Neural Networks"], ["CSC384", "Computer Hardware Design"], ["CSC385", "Cognitive Science"]],
      electiveLabel: "Elective II" },
    { n: "VII", label: "Semester VII", credit: 15, core: [
      ["CSC419", "Advanced Java Programming"], ["CSC420", "Data Warehousing and Data Mining"],
      ["MGT421", "Principles of Management"], ["CSC422", "Project Work"] ],
      electives: [["CSC423", "Information Retrieval"], ["CSC424", "Database Administration"], ["CSC425", "Software Project Management"],
      ["CSC426", "Network Security"], ["CSC427", "Digital System Design"], ["MGT428", "International Marketing"]],
      electiveLabel: "Elective III" },
    { n: "VIII", label: "Semester VIII", credit: 15, core: [
      ["CSC475", "Advanced Database"], ["CSC476", "Internship (6 credit hours)"] ],
      electives: [["CSC477", "Advanced Networking with IPV6"], ["CSC478", "Distributed Networking"], ["CSC479", "Game Technology"],
      ["CSC480", "Distributed and Object-Oriented Database"], ["CSC481", "Introduction to Cloud Computing"],
      ["CSC482", "Geographical Information System"], ["CSC483", "Decision Support System and Expert System"],
      ["CSC484", "Mobile Application Development"], ["CSC485", "Real Time Systems"],
      ["CSC486", "Network and System Administration"], ["CSC487", "Embedded Systems Programming"],
      ["MGT488", "International Business Management"]],
      electiveLabel: "Elective IV & V (pick two)" }
  ]
};
const nsAllCourses = () => CSIT.semesters.reduce((list, s) =>
  list.concat(s.core.map(c => ({ c, sem: s, group: "core" })),
              (s.electives || []).map(c => ({ c, sem: s, group: "elective" }))), []);
const nsCourseCount = () => nsAllCourses().length;

let nsState = { sem: null, folder: null, course: null, q: "" };

/* ---- syllabus data, loaded on demand (script tag keeps file:// working) ---- */
let nsSylState = "idle", nsSylQueue = [];
function ensureSyllabus(cb) {
  if (nsSylState === "ready" && window.APB_SYLLABUS) return cb();
  if (nsSylState === "loading") return nsSylQueue.push(cb);
  nsSylState = "loading"; nsSylQueue = [cb];
  const s = document.createElement("script");
  s.src = "syllabus.js";
  const done = ok => {
    nsSylState = ok && window.APB_SYLLABUS ? "ready" : "error";
    const q = nsSylQueue; nsSylQueue = []; q.forEach(f => f());
  };
  s.onload = () => done(true);
  s.onerror = () => done(false);
  document.head.appendChild(s);
}
const nsFindCourse = code => (window.APB_SYLLABUS || {})[code] || null;

function nsAskLink(code, title, semLabel, kind) {
  const ref = code ? `${code} — ${title}` : title;
  const msg = `Hi Aditya! Please share the ${kind} for ${ref} (${semLabel}, BSc CSIT).`;
  return `https://wa.me/9779763835564?text=${encodeURIComponent(msg)}`;
}

function nsFileRows(sem, kind) {
  const rows = sem.core.map(c => ({ c, group: "core" })).concat((sem.electives || []).map(c => ({ c, group: "elective" })));
  const q = nsState.q.trim().toLowerCase();
  const list = rows.filter(r => !q || r.c[0].toLowerCase().includes(q) || r.c[1].toLowerCase().includes(q));
  if (!list.length) return `<div class="ns-empty"><b>No match</b>Try another subject name or course code.</div>`;
  return `<div class="ns-files">${list.map((r, i) => `
    <div class="ns-file" style="--i:${i}">
      <span class="ns-ico">${kind === "notes" ? "📝" : "📄"}</span>
      <span class="ns-fmeta">
        <b>${esc(r.c[1])}</b>
        <i>${r.c[0] ? esc(r.c[0]) : esc(sem.label)}${r.group === "elective" ? " · " + esc(sem.electiveLabel) : ""}</i>
      </span>
      <span class="ns-state">not uploaded yet</span>
      <button class="ns-syl" data-course="${r.c[0] || "ENG"}" data-title="${esc(r.c[1])}" title="Open the official syllabus for ${esc(r.c[1])}">📘 Syllabus</button>
      <a class="ns-req" href="${nsAskLink(r.c[0], r.c[1], sem.label, kind)}" target="_blank" rel="noopener" title="Ask Aditya for this ${kind === "notes" ? "note" : "paper"}">Request ↗</a>
    </div>`).join("")}</div>`;
}

function nsSubjectChips(sem) {
  const q = nsState.q.trim().toLowerCase();
  const chips = sem.core.map(c => ({ c, g: "" })).concat((sem.electives || []).map(c => ({ c, g: "E" })))
    .filter(x => !q || x.c[0].toLowerCase().includes(q) || x.c[1].toLowerCase().includes(q));
  if (!chips.length) return `<div class="ns-empty"><b>No match</b>Try another subject name or course code.</div>`;
  return `<div class="ns-chips">${chips.map((x, i) => `
    <button class="ns-chip${x.g ? " is-elective" : ""}${nsState.course === (x.c[0] || "ENG") ? " is-open" : ""}" data-course="${x.c[0] || "ENG"}" data-title="${esc(x.c[1])}" style="--i:${i}">
      ${x.c[0] ? `<b>${esc(x.c[0])}</b>` : ""}${esc(x.c[1])}${x.g ? `<u>${esc(sem.electiveLabel)}</u>` : ""}<em class="ns-chip-go">📘</em>
    </button>`).join("")}</div>`;
}

function nsSplitSentences(t) {
  return (t || "").split(/\u2022|(?<=[.!?])\s+/).map(s => s.trim().replace(/^[.\s]+/, "")).filter(Boolean);
}

function nsCourseHTML(sem) {
  const code = nsState.course, title = nsState.courseTitle || "";
  const head = `<div class="ns-syl-head" style="--i:0">
      <button class="ns-back" data-course-back>‹ ${esc(sem.label)}</button>
      <span class="ns-syl-code${code === "ENG" ? " is-plain" : ""}">${code === "ENG" ? "TU 2079" : esc(code)}</span>
      <h4>${esc(title)}</h4>
    </div>`;
  if (nsSylState === "loading") {
    return head + `<div class="ns-skel"><i style="--i:1"></i><i style="--i:2"></i><i style="--i:3"></i><i style="--i:4"></i></div>
      <p class="ns-note" style="--i:6">Loading the official syllabus…</p>`;
  }
  if (nsSylState === "error") {
    return head + `<div class="ns-empty" style="--i:1"><b>Syllabus file not found</b>Keep <code>syllabus.js</code> next to <code>index.html</code>, then try again.
      <div><button class="ns-req" data-syl-retry style="margin-top:12px">Retry</button></div></div>`;
  }
  const c = nsFindCourse(code);
  if (!c) {
    return head + `<div class="ns-nosyl" style="--i:1">
        <span class="ns-nosyl-ico">🧩</span>
        <b>No official syllabus for this subject</b>
        <p><b>${esc(title)}</b> does not appear as a separate course in the official <i>BSc CSIT (2079) syllabus</i> published by the Central Department — so nothing is invented here.</p>
        <div class="ns-nosyl-acts">
          <a href="${CSIT.syllabus}" target="_blank" rel="noopener">📘 Open the official syllabus PDF ↗</a>
          <a href="${nsAskLink("", title, sem.label, "syllabus")}" target="_blank" rel="noopener">Ask Aditya for the syllabus ↗</a>
        </div>
      </div>`;
  }
  const units = c.units || [];
  const totalHrs = units.reduce((a, u) => a + (u.h || 0), 0);
  const meta = [
    ["credit", `${c.credit} credit hrs`],
    ["full marks", c.full || "—"],
    ["pass marks", c.pass || "—"],
    ["semester", c.sem || sem.n]
  ];
  const obj = nsSplitSentences(c.obj);
  return head + `
    <div class="ns-syl-meta" style="--i:1">${meta.map(([k, v]) => `<span><i>${k}</i><b>${esc(String(v))}</b></span>`).join("")}</div>
    ${c.desc ? `<section class="ns-syl-card" style="--i:2"><h5>📖 Course description</h5><p>${esc(c.desc)}</p></section>` : ""}
    ${obj.length ? `<section class="ns-syl-card" style="--i:3"><h5>🎯 Course objectives</h5><ol class="ns-obj">${obj.map(o => `<li>${esc(o)}</li>`).join("")}</ol></section>` : ""}
    ${(units.length || c.detail) ? `<section class="ns-syl-card" style="--i:4">
      <h5>📚 ${units.length ? "Course contents" : "Course details"} <span class="ns-hrs">${units.length ? `${units.length} units · ${totalHrs} hrs` : "as prescribed"}</span></h5>
      ${units.length ? `<div class="ns-units">${units.map((u, i) => `
        <div class="ns-unit${i === 0 ? " is-open" : ""}" data-unit style="--i:${i}">
          <button class="ns-unit-head" aria-expanded="${i === 0}">
            <span class="ns-unit-n">${u.n}</span>
            <span class="ns-unit-t">${esc(u.t || "Unit " + u.n)}</span>
            <span class="ns-unit-h">${u.h} hrs</span>
            <span class="ns-unit-caret">▾</span>
          </button>
          <div class="ns-unit-body"><div class="ns-unit-in"><p>${u.x ? esc(u.x) : "Detailed contents not listed in the syllabus document."}</p></div></div>
        </div>`).join("")}</div>`
      : `<div class="ns-prose">${esc(c.detail)}</div>
         <p class="ns-note">This course is prescribed as continuous prose in the official syllabus (no numbered units) — shown here exactly as written.</p>`}
    </section>` : ""}
    ${c.lab ? `<section class="ns-syl-card" style="--i:5"><h5>🧪 Laboratory works</h5><p>${esc(c.lab)}</p></section>` : ""}
    ${(c.text && c.text.length) || (c.refs && c.refs.length) ? `
    <section class="ns-syl-card" style="--i:6">
      ${c.text && c.text.length ? `<h5>📗 Text books</h5><ol class="ns-books">${c.text.map(b => `<li>${esc(b)}</li>`).join("")}</ol>` : ""}
      ${c.refs && c.refs.length ? `<h5>📘 Reference books</h5><ol class="ns-books">${c.refs.map(b => `<li>${esc(b)}</li>`).join("")}</ol>` : ""}
    </section>` : ""}
    <div class="ns-syl-foot" style="--i:7">
      <a href="${CSIT.syllabus}" target="_blank" rel="noopener">Full syllabus PDF ↗</a>
      <a href="${nsAskLink(c.code, c.title, sem.label, "notes")}" target="_blank" rel="noopener">Request notes ↗</a>
      <a href="${nsAskLink(c.code, c.title, sem.label, "past papers")}" target="_blank" rel="noopener">Request past papers ↗</a>
    </div>`;
}

function nsBodyHTML() {
  const s = nsState;
  if (s.sem === null) {
    const total = nsCourseCount();
    return `<div class="ns-stats" style="--i:0">
        <div class="ns-stat"><b>${CSIT.semesters.length}</b><span>Semesters</span></div>
        <div class="ns-stat"><b>${total}</b><span>Courses</span></div>
        <div class="ns-stat"><b>Notes</b><span>1st → 8th</span></div>
        <div class="ns-stat"><b>0</b><span>Files uploaded</span></div>
      </div>
      <div class="ns-folders">${CSIT.semesters.map((sem, i) => `
        <button class="ns-folder" data-sem="${i}" style="--i:${i}">
          <span class="ns-fold-ico"><i></i><i></i><em>📁</em></span>
          <span class="ns-fold-meta">
            <b>${esc(sem.label)}</b>
            <i>${sem.core.length + (sem.electives ? sem.electives.length : 0)} courses · ${sem.credit} credits</i>
          </span>
          <span class="ns-arrow">›</span>
        </button>`).join("")}</div>
      <p class="ns-note">Every semester contains two folders — <b>📝 Notes</b> and <b>📄 Past Papers</b> — one file slot per course. Files appear here as soon as they are added.</p>`;
  }
  const sem = CSIT.semesters[s.sem];
  if (s.course) return nsCourseHTML(sem);
  if (s.folder === null) {
    return `<div class="ns-subfolders">
        <button class="ns-sub" data-folder="notes" style="--i:0">
          <span class="ns-sub-ico">📝</span>
          <b>Notes</b><i>${sem.core.length + (sem.electives ? sem.electives.length : 0)} slots</i>
        </button>
        <button class="ns-sub" data-folder="papers" style="--i:1">
          <span class="ns-sub-ico">📄</span>
          <b>Past Papers</b><i>${sem.core.length + (sem.electives ? sem.electives.length : 0)} slots</i>
        </button>
      </div>
      <p class="ns-sec" style="--i:2">Courses in ${esc(sem.label)}</p>
      ${nsSubjectChips(sem)}
      <p class="ns-note" style="--i:9">Source: official <a href="${CSIT.syllabus}" target="_blank" rel="noopener">BSc CSIT (2079) syllabus</a> · ${esc(CSIT.dept)}</p>`;
  }
  return `<p class="ns-sec" style="--i:0">${s.folder === "notes" ? "📝 Notes" : "📄 Past Papers"} · ${esc(sem.label)}</p>
    ${nsFileRows(sem, s.folder)}
    <p class="ns-note" style="--i:9">No file here yet — press <b>Request</b> and Aditya will be notified on WhatsApp, or drop your own notes in from the admin dashboard.</p>`;
}

function nsCrumb() {
  const sem = nsState.sem === null ? null : CSIT.semesters[nsState.sem];
  const kind = nsState.folder === "notes" ? "Notes" : nsState.folder === "papers" ? "Past Papers" : "";
  return `<button class="ns-crumbs" data-go="root">📚 Study Drive</button>` +
    (sem ? `<span>›</span><button class="ns-crumbs" data-go="sem">${esc(sem.label)}</button>` : "") +
    (kind && !nsState.course ? `<span>›</span><b>${kind}</b>` : "") +
    (nsState.course ? `<span>›</span><b>📘 ${esc(nsState.courseTitle || nsState.course)}</b>` : "");
}

function nsBind(body) {
  body.querySelectorAll("[data-sem]").forEach(b => b.onclick = () => {
    nsState.sem = +b.dataset.sem; nsState.folder = null; nsState.course = null; nsState.q = ""; nsSyncSearch(""); nsRender();
  });
  body.querySelectorAll("[data-folder]").forEach(b => b.onclick = () => {
    nsState.folder = b.dataset.folder; nsState.course = null; nsState.q = ""; nsSyncSearch(""); nsRender();
  });
  body.querySelectorAll("[data-course]").forEach(b => b.onclick = () => {
    nsState.course = b.dataset.course; nsState.courseTitle = b.dataset.title || "";
    nsRender();
    if (nsSylState !== "ready") ensureSyllabus(() => nsRender());
  });
  body.querySelectorAll("[data-course-back]").forEach(b => b.onclick = () => { nsState.course = null; nsRender(); });
  body.querySelectorAll("[data-syl-retry]").forEach(b => b.onclick = () => {
    nsSylState = "idle"; nsRender(); ensureSyllabus(() => nsRender());
  });
  body.querySelectorAll("[data-unit]").forEach(u => {
    const head = u.querySelector(".ns-unit-head"); if (!head) return;
    head.onclick = () => {
      const open = u.classList.toggle("is-open");
      head.setAttribute("aria-expanded", open ? "true" : "false");
    };
  });
}

function nsRender() {
  const body = document.getElementById("ns-body"); if (!body) return;
  const back = document.getElementById("ns-back");
  if (back) back.hidden = nsState.sem === null;
  const crumb = document.getElementById("ns-crumb"); if (crumb) crumb.innerHTML = nsCrumb();
  body.innerHTML = nsBodyHTML();
  // re-trigger entrance choreography
  body.classList.remove("ns-anim"); void body.offsetWidth; body.classList.add("ns-anim");
  nsBind(body);
}
function nsSyncSearch(v) { const i = document.getElementById("ns-search"); if (i && i.value !== v) i.value = v; }

function notesPanelHTML() {
  return `<div class="ns" id="ns-root">
    <div class="ns-head">
      <div class="ns-title">
        <span class="ns-logo">📚</span>
        <div><h4>BSc CSIT Study Drive</h4><p>${esc(CSIT.dept)} · ${esc(CSIT.uni)}</p></div>
      </div>
      <div class="ns-links">
        <a href="${CSIT.site}" target="_blank" rel="noopener">🏛 Department ↗</a>
        <a href="${CSIT.syllabus}" target="_blank" rel="noopener">📘 Syllabus PDF ↗</a>
      </div>
    </div>
    <div class="ns-bar">
      <button class="ns-back" id="ns-back" hidden aria-label="Back one level">‹ Back</button>
      <nav class="ns-nav" id="ns-crumb"></nav>
      <label class="ns-searchwrap">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <input id="ns-search" type="search" placeholder="Search subject or code…" autocomplete="off">
      </label>
    </div>
    <div class="ns-body ns-anim" id="ns-body"></div>
  </div>`;
}

function initNotesPanel() {
  const root = document.getElementById("ns-root"); if (!root) return;
  nsState = { sem: null, folder: null, course: null, courseTitle: "", q: "" };
  nsRender();
  const back = document.getElementById("ns-back");
  if (back) back.onclick = () => {
    if (nsState.course !== null) nsState.course = null;
    else if (nsState.folder !== null) nsState.folder = null;
    else nsState.sem = null;
    nsRender();
  };
  const crumb = document.getElementById("ns-crumb");
  if (crumb) crumb.onclick = e => {
    const b = e.target.closest("[data-go]"); if (!b) return;
    if (b.dataset.go === "root") { nsState = { sem: null, folder: null, course: null, courseTitle: "", q: "" }; nsSyncSearch(""); }
    else { nsState.folder = null; nsState.course = null; }
    nsRender();
  };
  const search = document.getElementById("ns-search");
  if (search) search.oninput = () => {
    nsState.q = search.value;
    if (nsState.course !== null) nsState.course = null;
    nsRender();
  };
}

/* ==========================================================================
   CGPA · GPA · GRADE CALCULATOR   (live widget for project "p3")
   Everything is computed client-side; nothing is sent anywhere.
   ========================================================================== */
const CG_KEY = "apb:cgpa_v1";

const CG_PRESETS = {
  "4":   { label: "4.0 scale",   max: 4,   rows: [["A+", 4, 80], ["A", 3.6, 70], ["B+", 3.2, 60], ["B", 2.8, 50], ["C+", 2.4, 40], ["C", 2, 35], ["D", 1.6, 30], ["F", 0, 0]] },
  "5":   { label: "5.0 scale",   max: 5,   rows: [["A+", 5, 80], ["A", 4.5, 70], ["B+", 4, 60], ["B", 3.5, 50], ["C+", 3, 40], ["C", 2.5, 35], ["D", 2, 30], ["F", 0, 0]] },
  "10":  { label: "10.0 scale",  max: 10,  rows: [["A+", 10, 90], ["A", 9, 80], ["B+", 8, 70], ["B", 7, 60], ["C+", 6, 50], ["C", 5, 40], ["D", 4, 35], ["F", 0, 0]] },
  "pct": { label: "Percentage",  max: 100, rows: [["A+", 90, 90], ["A", 80, 80], ["B+", 70, 70], ["B", 60, 60], ["C+", 50, 50], ["C", 40, 40], ["D", 35, 35], ["F", 0, 0]] }
};
const CG_FORMULAS = [
  ["scale", "Percentage of scale (÷ max × 100)"], ["x10", "CGPA × 10"],
  ["x95", "CGPA × 9.5"], ["x9", "CGPA × 9"], ["custom", "Custom multiplier"]
];
const CG_TABS = [
  ["gpa", "🎓 GPA &amp; SGPA"], ["cgpa", "📈 CGPA"], ["pct", "% Percentage"],
  ["grade", "🏅 Grade"], ["target", "🎯 Target CGPA"], ["scale", "⚙️ Grading system"]
];

let CG = cgDefaultState();
let cgSaveTimer = null;

function cgDefaultState() {
  return {
    v: 1, tab: "gpa", preset: "4", max: 4,
    grades: CG_PRESETS["4"].rows.map(r => ({ g: r[0], gp: r[1], min: r[2] })),
    mode: "grade",                       // marks | grade | points
    pctFormula: "scale", pctFactor: 10, pctVal: "",
    name: "", sel: 0,
    semesters: [{
      name: "Semester 1",
      subjects: [
        { n: "", c: 3, marks: "", g: "A+", gp: "" },
        { n: "", c: 3, marks: "", g: "A",  gp: "" },
        { n: "", c: 2, marks: "", g: "B+", gp: "" }
      ]
    }],
    target: { cur: "", done: "", rem: "", want: "" },
    gradeIn: { marks: "" }
  };
}
function cgLoad() {
  try {
    const raw = localStorage.getItem(CG_KEY); if (!raw) return;
    const s = JSON.parse(raw);
    if (s && s.v === 1 && Array.isArray(s.semesters) && Array.isArray(s.grades) && s.grades.length) {
      CG = Object.assign(cgDefaultState(), s);
      CG.semesters.forEach(sm => { if (!Array.isArray(sm.subjects)) sm.subjects = []; });
      if (CG.sel > CG.semesters.length - 1) CG.sel = 0;
    }
  } catch (e) {}
}
function cgSaveNow() { try { localStorage.setItem(CG_KEY, JSON.stringify(CG)); } catch (e) {} }
function cgSave() { clearTimeout(cgSaveTimer); cgSaveTimer = setTimeout(cgSaveNow, 400); }

/* ---------- maths ---------- */
const cgNum = v => { if (v === "" || v === null || v === undefined) return null; const n = parseFloat(v); return isFinite(n) ? n : null; };
const cgGradeRow = letter => CG.grades.find(x => x.g === letter) || null;
function cgMarksGP(marks) {
  let best = null;
  CG.grades.forEach(x => { if (marks >= x.min && (!best || x.min > best.min)) best = x; });
  return best ? best.gp : null;
}
function cgSubjGP(s) {
  if (CG.mode === "grade") { const r = cgGradeRow(s.g); return r ? r.gp : null; }
  if (CG.mode === "marks") { const m = cgNum(s.marks); return m === null ? null : cgMarksGP(m); }
  const p = cgNum(s.gp); return p === null ? null : Math.max(0, Math.min(CG.max, p));
}
function cgRowError(s) {
  const c = cgNum(s.c);
  if (s.c === "" || s.c === null) return "Enter credit hours";
  if (c === null || c <= 0) return "Credits must be above 0";
  if (c > 30) return "Credits look too high (max 30)";
  if (CG.mode === "grade" && !s.g) return "Select a grade";
  if (CG.mode === "marks") {
    const m = cgNum(s.marks);
    if (s.marks === "") return "Enter obtained marks";
    if (m === null || m < 0 || m > 100) return "Marks must be between 0 and 100";
  }
  if (CG.mode === "points") {
    const p = cgNum(s.gp);
    if (s.gp === "") return "Enter a grade point";
    if (p === null || p < 0 || p > CG.max) return `Grade point must be 0 – ${CG.max}`;
  }
  if (cgSubjGP(s) === null) return "No grade in your scale matches those marks";
  return "";
}
function cgSem(sem) {
  let qp = 0, cr = 0, filled = 0, errs = 0;
  sem.subjects.forEach(s => {
    const gp = cgSubjGP(s), c = cgNum(s.c);
    if (cgRowError(s)) { errs++; return; }
    qp += gp * c; cr += c; filled++;
  });
  return { qp, cr, gpa: cr > 0 ? qp / cr : null, filled, total: sem.subjects.length, errs };
}
function cgAll() {
  let qp = 0, cr = 0; const rows = [];
  CG.semesters.forEach(s => { const r = cgSem(s); if (r.gpa !== null) { qp += r.qp; cr += r.cr; } rows.push(r); });
  return { qp, cr, cgpa: cr > 0 ? qp / cr : null, rows };
}
function cgPercent(v) {
  if (v === null) return null;
  switch (CG.pctFormula) {
    case "x10": return v * 10;
    case "x95": return v * 9.5;
    case "x9": return v * 9;
    case "custom": return v * (cgNum(CG.pctFactor) || 0);
    default: return (v / CG.max) * 100;
  }
}
function cgUnpercent(p) {
  if (p === null) return null;
  switch (CG.pctFormula) {
    case "x10": return p / 10;
    case "x95": return p / 9.5;
    case "x9": return p / 9;
    case "custom": { const f = cgNum(CG.pctFactor); return f ? p / f : null; }
    default: return (p / 100) * CG.max;
  }
}
function cgLetter(scalePct) {
  let best = null;
  CG.grades.forEach(x => { if (scalePct >= x.min && (!best || x.min > best.min)) best = x; });
  return best ? best.g : "—";
}
function cgCategory(ratio) {
  const r = ratio * 100;
  if (r >= 90) return ["Outstanding", "🏆"];
  if (r >= 80) return ["Excellent", "🥇"];
  if (r >= 70) return ["Very good", "✨"];
  if (r >= 60) return ["Good", "👍"];
  if (r >= 50) return ["Average", "📊"];
  return ["Needs improvement", "📈"];
}
const cgFmt = (v, d = 2) => (v === null || !isFinite(v)) ? "—" : v.toFixed(d);

/* ---------- animation helpers ---------- */
function cgCountUp(el) {
  const to = parseFloat(el.dataset.count);
  if (!isFinite(to)) return;
  const dec = +(el.dataset.dec || 2), suf = el.dataset.suf || "", dur = 780, t0 = performance.now();
  const step = t => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = (to * e).toFixed(dec) + suf;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function cgAnimate(scope) {
  const root = scope || document; if (!root) return;
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.querySelectorAll("[data-count]").forEach(el => {
    const dec = +(el.dataset.dec || 2), suf = el.dataset.suf || "";
    if (reduce) el.textContent = (+el.dataset.count).toFixed(dec) + suf;
    else cgCountUp(el);
  });
  requestAnimationFrame(() => {
    root.querySelectorAll(".cg-g-prog").forEach(c => { c.style.strokeDashoffset = c.dataset.off; });
    root.querySelectorAll("[data-w]").forEach(b => { b.style.width = b.dataset.w + "%"; });
    root.querySelectorAll("[data-h]").forEach(b => { b.style.height = b.dataset.h + "%"; });
  });
}

/* ---------- visual builders ---------- */
function cgGauge(value, max, caption, dec = 2) {
  const r = 52, C = 2 * Math.PI * r;
  const ratio = value === null || !isFinite(value) ? 0 : Math.max(0, Math.min(1, value / max));
  const off = (C * (1 - ratio)).toFixed(1);
  const suffix = max === 100 ? "%" : "";
  return `<div class="cg-gauge">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="cg-g-track" cx="60" cy="60" r="52"></circle>
      <circle class="cg-g-prog" cx="60" cy="60" r="52" data-off="${off}" style="stroke-dasharray:${C.toFixed(1)};stroke-dashoffset:${C.toFixed(1)}"></circle>
    </svg>
    <div class="cg-g-val">
      <b data-count="${value === null || !isFinite(value) ? 0 : value}" data-dec="${dec}">${(value === null || !isFinite(value) ? 0 : value).toFixed(dec)}</b>
      <i>${suffix}</i><span>${esc(caption)}</span>
    </div>
  </div>`;
}
function cgDist(subjects) {
  const map = new Map();
  subjects.forEach(s => {
    const gp = cgSubjGP(s); if (gp === null) return;
    const row = CG.mode === "grade" ? cgGradeRow(s.g) : null;
    const letter = row ? row.g : cgLetter((gp / CG.max) * 100);
    map.set(letter, (map.get(letter) || 0) + 1);
  });
  const list = CG.grades.map(x => ({ g: x.g, n: map.get(x.g) || 0 })).filter(x => x.n > 0);
  const maxN = Math.max(1, ...list.map(x => x.n));
  if (!list.length) return `<p class="cg-hint">No completed subjects yet — the grade spread appears here once you enter grades.</p>`;
  return `<div class="cg-dist">${list.map((x, i) => `
    <div class="cg-dist-row" style="--i:${i}">
      <span class="cg-pill">${esc(x.g)}</span>
      <span class="cg-dist-track"><i data-w="${(x.n / maxN * 100).toFixed(1)}"></i></span>
      <b>${x.n}</b>
    </div>`).join("")}</div>`;
}
function cgSemChart(rows) {
  if (!rows.length) return `<p class="cg-hint">Add a semester to see the performance graph.</p>`;
  const max = CG.max;
  return `<div class="cg-chart">${rows.map((r, i) => {
    const v = r.gpa === null ? 0 : r.gpa;
    return `<div class="cg-col" style="--i:${i}">
      <span class="cg-col-val" data-count="${v}" data-dec="2">0.00</span>
      <span class="cg-col-track"><i data-h="${(v / max * 100).toFixed(1)}"></i></span>
      <span class="cg-col-lab">${esc(r.name || "Sem " + (i + 1))}</span>
    </div>`;
  }).join("")}</div>`;
}
function cgDeltaBadge(cur, prev) {
  if (prev === null || cur === null || prev === undefined) return `<span class="cg-delta is-new">first</span>`;
  const d = cur - prev;
  if (Math.abs(d) < 0.005) return `<span class="cg-delta is-flat">• steady</span>`;
  return d > 0
    ? `<span class="cg-delta is-up">▲ ${d.toFixed(2)}</span>`
    : `<span class="cg-delta is-down">▼ ${Math.abs(d).toFixed(2)}</span>`;
}
function cgTrend(values) {
  const v = values.filter(x => x !== null);
  if (v.length < 2) return { text: "Add more semesters to see your trend.", dir: "flat" };
  let up = 0, down = 0;
  for (let i = 1; i < v.length; i++) { const d = v[i] - v[i - 1]; if (d > 0.005) up++; else if (d < -0.005) down++; }
  const first = v[0], last = v[v.length - 1], diff = last - first;
  if (up > down) return { text: `Improving steadily — up ${diff >= 0 ? "+" : ""}${diff.toFixed(2)} since your first semester. 📈`, dir: "up" };
  if (down > up) return { text: `Sliding a little — ${diff.toFixed(2)} since your first semester. A small push can reverse it. 📉`, dir: "down" };
  return { text: `Holding steady — only ${Math.abs(diff).toFixed(2)} between your first and latest semester.`, dir: "flat" };
}
function cgEmptyBox(title, msg) {
  return `<div class="cg-empty"><span>🧮</span><b>${esc(title)}</b><p>${msg}</p></div>`;
}

/* ---------- panels ---------- */
function cgTabsHTML() {
  return `<div class="cg-tabs" role="tablist" aria-label="Calculator modes">${CG_TABS.map(([id, label]) => `
    <button class="cg-tab${CG.tab === id ? " is-on" : ""}" role="tab" aria-selected="${CG.tab === id}" data-cg-act="tab" data-cg-t="${id}">${label}</button>`).join("")}
    <span class="cg-tab-ink" aria-hidden="true"></span>
  </div>`;
}
function cgEntryField(si, i, s) {
  if (CG.mode === "marks") {
    return `<input class="cg-in cg-in-mark" type="number" inputmode="decimal" min="0" max="100" step="0.01" data-cg-f="marks" data-cg-s="${si}" data-cg-i="${i}" value="${esc(s.marks)}" placeholder="Marks /100" aria-label="Obtained marks">`;
  }
  if (CG.mode === "points") {
    return `<input class="cg-in cg-in-mark" type="number" inputmode="decimal" min="0" max="${CG.max}" step="0.01" data-cg-f="gp" data-cg-s="${si}" data-cg-i="${i}" value="${esc(s.gp)}" placeholder="0 – ${CG.max}" aria-label="Grade point">`;
  }
  return `<select class="cg-in cg-in-g" data-cg-f="g" data-cg-s="${si}" data-cg-i="${i}" aria-label="Grade">
    <option value="">Grade</option>
    ${CG.grades.map(x => `<option value="${esc(x.g)}"${s.g === x.g ? " selected" : ""}>${esc(x.g)} · ${x.gp}</option>`).join("")}
  </select>`;
}
function cgSubjectRow(si, i, s) {
  const gp = cgSubjGP(s), err = cgRowError(s);
  return `<div class="cg-row${err ? " has-err" : ""}" style="--i:${i}">
    <span class="cg-idx">${i + 1}</span>
    <input class="cg-in cg-in-name" type="text" data-cg-f="n" data-cg-s="${si}" data-cg-i="${i}" value="${esc(s.n)}" placeholder="e.g. Mathematics" maxlength="60" aria-label="Subject name">
    <input class="cg-in cg-in-cr" type="number" inputmode="decimal" min="0" max="30" step="0.5" data-cg-f="c" data-cg-s="${si}" data-cg-i="${i}" value="${esc(s.c)}" placeholder="Cr." aria-label="Credit hours">
    ${cgEntryField(si, i, s)}
    <span class="cg-gp${gp === null ? " is-none" : ""}" data-cg-gp="${si}:${i}" title="Grade point (credits × point)">${gp === null ? "—" : gp.toFixed(2)}</span>
    <button class="cg-x" data-cg-act="del-sub" data-cg-s="${si}" data-cg-i="${i}" aria-label="Remove subject ${i + 1}">✕</button>
    <span class="cg-rowerr${err ? " show" : ""}" data-cg-err="${si}:${i}">${esc(err)}</span>
  </div>`;
}
function cgModeBar() {
  const modes = [["grade", "Letter grade"], ["marks", "Marks /100"], ["points", "Grade point"]];
  return `<div class="cg-modes" role="group" aria-label="How you enter results">
    <span>Enter results as</span>
    ${modes.map(([id, l]) => `<button class="cg-chip${CG.mode === id ? " is-on" : ""}" data-cg-act="mode" data-cg-m="${id}">${l}</button>`).join("")}
  </div>`;
}
function cgGpaPanel() {
  if (!CG.semesters.length) return cgEmptyBox("No semester yet", "Add a semester to start calculating.");
  const si = Math.min(CG.sel, CG.semesters.length - 1);
  const sem = CG.semesters[si];
  return `
  <div class="cg-card cg-inputs">
    <div class="cg-card-head">
      <h4>📘 ${esc(sem.name || "Semester " + (si + 1))}</h4>
      <div class="cg-semchips" role="group" aria-label="Choose semester">
        ${CG.semesters.map((s, i) => `<button class="cg-chip${i === si ? " is-on" : ""}" data-cg-act="sel-sem" data-cg-s="${i}">${esc(s.name || "Sem " + (i + 1))}</button>`).join("")}
        <button class="cg-chip is-add" data-cg-act="add-sem" title="Add another semester">＋ Semester</button>
      </div>
    </div>
    ${cgModeBar()}
    <p class="cg-help">Add every subject of this semester, its <b>credit hours</b> and your result. Everything updates instantly — no “Calculate” button, no login, no data leaves your browser.</p>
    <div class="cg-thead"><span>#</span><span>Subject</span><span>Credits</span><span>${CG.mode === "grade" ? "Grade" : CG.mode === "marks" ? "Marks" : "Point"}</span><span>GP</span><span></span></div>
    <div class="cg-rows">${sem.subjects.map((s, i) => cgSubjectRow(si, i, s)).join("") || `<p class="cg-hint">No subjects yet — press “＋ Subject”.</p>`}</div>
    <div class="cg-row-actions">
      <button class="cg-btn" data-cg-act="add-sub" data-cg-s="${si}">＋ Subject</button>
      <button class="cg-btn is-ghost" data-cg-act="del-sem" data-cg-s="${si}" ${CG.semesters.length < 2 ? "disabled" : ""}>Remove semester</button>
    </div>
  </div>
  <div class="cg-results" data-cg-results>${cgResultsHTML()}</div>`;
}
function cgCgpaPanel() {
  const all = cgAll();
  const sems = CG.semesters.map((s, i) => ({ name: s.name || "Sem " + (i + 1), gpa: cgSem(s).gpa, cr: cgSem(s).cr, i }));
  return `
  <div class="cg-card cg-inputs">
    <div class="cg-card-head">
      <h4>🗂️ Your semesters</h4>
      <button class="cg-btn" data-cg-act="add-sem">＋ Semester</button>
    </div>
    <p class="cg-help">CGPA is <b>credit-weighted</b>: total quality points ÷ total credit hours — never a plain average of semester GPAs.</p>
    <div class="cg-semlist">
      ${CG.semesters.map((s, i) => {
        const r = cgSem(s);
        const prev = i > 0 ? cgSem(CG.semesters[i - 1]).gpa : null;
        return `<div class="cg-semcard" style="--i:${i}">
          <input class="cg-in cg-in-semname" type="text" data-cg-f="sem" data-cg-s="${i}" value="${esc(s.name)}" placeholder="Semester name" maxlength="40" aria-label="Semester name">
          <div class="cg-semcard-meta">
            <b>${r.gpa === null ? "—" : r.gpa.toFixed(2)}</b>
            <span>${r.cr ? r.cr + " credits" : "no credits yet"}</span>
            ${cgDeltaBadge(r.gpa, prev)}
          </div>
          <div class="cg-semcard-bar"><i data-w="${r.gpa === null ? 0 : (r.gpa / CG.max * 100).toFixed(1)}"></i></div>
          <div class="cg-semcard-acts">
            <button class="cg-btn is-mini" data-cg-act="edit-sem" data-cg-s="${i}">Edit subjects</button>
            <button class="cg-btn is-mini is-ghost" data-cg-act="del-sem" data-cg-s="${i}" ${CG.semesters.length < 2 ? "disabled" : ""}>Remove</button>
          </div>
        </div>`;
      }).join("")}
    </div>
    ${all.cgpa === null ? "" : `<div class="cg-trend ${cgTrend(sems.map(s => s.gpa)).dir}">${cgTrend(sems.map(s => s.gpa)).text}</div>`}
    <div class="cg-card-sub"><h5>Semester-wise performance</h5>${cgSemChart(sems)}</div>
    <div class="cg-card-sub"><h5>Grade distribution (all semesters)</h5>${cgDist(CG.semesters.flatMap(s => s.subjects))}</div>
  </div>
  <div class="cg-results" data-cg-results>${cgResultsHTML()}</div>`;
}
function cgPctPanel() {
  const label = (CG_FORMULAS.find(f => f[0] === CG.pctFormula) || [])[1] || "";
  return `
  <div class="cg-card cg-inputs">
    <h4>％ GPA / CGPA → Percentage</h4>
    <p class="cg-help">Different institutions convert differently, so pick the formula your university uses. Default is <b>percentage of scale</b>, which is correct for every scale.</p>
    <div class="cg-field">
      <label for="cg-pctval">GPA or CGPA</label>
      <input id="cg-pctval" class="cg-in" type="number" inputmode="decimal" min="0" step="0.01" data-cg-f="pctVal" value="${esc(CG.pctVal)}" placeholder="e.g. ${CG.max === 100 ? "82" : "3.6"}">
      <button class="cg-btn is-mini" data-cg-act="pct-use">Use my CGPA (${cgFmt(cgAll().cgpa)})</button>
    </div>
    <div class="cg-field">
      <label for="cg-pctf">Conversion formula</label>
      <select id="cg-pctf" class="cg-in" data-cg-f="pctFormula">
        ${CG_FORMULAS.map(([id, l]) => `<option value="${id}"${CG.pctFormula === id ? " selected" : ""}>${esc(l)}</option>`).join("")}
      </select>
    </div>
    ${CG.pctFormula === "custom" ? `<div class="cg-field">
      <label for="cg-pctfactor">Multiplier</label>
      <input id="cg-pctfactor" class="cg-in" type="number" inputmode="decimal" min="0" step="0.1" data-cg-f="pctFactor" value="${esc(CG.pctFactor)}" placeholder="e.g. 9.5">
    </div>` : ""}
    <p class="cg-help cg-formula-note">Current formula: <b>${esc(label)}</b></p>
  </div>
  <div class="cg-results" data-cg-results>${cgResultsHTML()}</div>`;
}
function cgGradePanel() {
  const m = cgNum(CG.gradeIn.marks);
  return `
  <div class="cg-card cg-inputs">
    <h4>🏅 Marks → Grade</h4>
    <p class="cg-help">Enter marks out of 100 to get the letter grade, grade point and result band from <b>your</b> grading system.</p>
    <div class="cg-field">
      <label for="cg-gmarks">Obtained marks (%)</label>
      <input id="cg-gmarks" class="cg-in" type="number" inputmode="decimal" min="0" max="100" step="0.01" data-cg-f="gradeMarks" value="${esc(CG.gradeIn.marks)}" placeholder="e.g. 86">
      ${m === null ? "" : `<span class="cg-inline-err">${m < 0 || m > 100 ? "Marks must be 0 – 100" : ""}</span>`}
    </div>
    <div class="cg-scalemini">
      <h5>Your scale</h5>
      ${CG.grades.map((g, i) => `<span class="cg-scalemini-row" style="--i:${i}"><b>${esc(g.g)}</b><i>${g.gp}</i><em>${g.min}+</em></span>`).join("")}
    </div>
    <p class="cg-help">Need a different system? Edit it in the <b>Grading system</b> tab.</p>
  </div>
  <div class="cg-results" data-cg-results>${cgResultsHTML()}</div>`;
}
function cgTargetPanel() {
  const t = CG.target;
  const field = (k, label, ph, extra = "") => `<div class="cg-field">
    <label for="cg-t-${k}">${label}</label>
    <input id="cg-t-${k}" class="cg-in" type="number" inputmode="decimal" min="0" step="0.01" data-cg-f="t" data-cg-k="${k}" value="${esc(t[k])}" placeholder="${ph}" ${extra}>
  </div>`;
  return `
  <div class="cg-card cg-inputs">
    <h4>🎯 Target CGPA predictor</h4>
    <p class="cg-hint">“I’m at <b>${cgFmt(cgAll().cgpa)}</b> with <b>${cgFmt(cgAll().cr, 0)}</b> credits done — what do I need next?”</p>
    <div class="cg-grid2">
      ${field("cur", "Current CGPA", cgFmt(cgAll().cgpa))}
      ${field("done", "Completed credits", String(cgFmt(cgAll().cr, 0)))}
      ${field("rem", "Remaining credits", "e.g. 45")}
      ${field("want", "Desired final CGPA", `e.g. ${CG.max === 100 ? "85" : "3.5"}`)}
    </div>
    <div class="cg-row-actions">
      <button class="cg-btn" data-cg-act="t-use">Fill from my result</button>
    </div>
    <p class="cg-help">Required GPA = (desired × total credits − current × completed credits) ÷ remaining credits.</p>
  </div>
  <div class="cg-results" data-cg-results>${cgResultsHTML()}</div>`;
}
function cgScalePanel() {
  return `
  <div class="cg-card cg-inputs">
    <div class="cg-card-head">
      <h4>⚙️ Grading system</h4>
      <button class="cg-btn is-ghost" data-cg-act="restore-scale">Restore preset</button>
    </div>
    <p class="cg-hint">Pick a preset, then edit any value — <b>no university’s system is forced on you</b>. Changes apply to every tab instantly.</p>
    <div class="cg-presets">
      ${Object.keys(CG_PRESETS).map(k => `<button class="cg-chip${CG.preset === k ? " is-on" : ""}" data-cg-act="preset" data-cg-p="${k}">${esc(CG_PRESETS[k].label)}</button>`).join("")}
      ${CG.preset === "custom" ? `<span class="cg-chip is-on is-custom">Custom</span>` : ""}
    </div>
    <div class="cg-scale-head"><span>Grade</span><span>Grade point</span><span>Min marks</span><span></span></div>
    <div class="cg-scalerows">
      ${CG.grades.map((g, i) => `<div class="cg-scalerow" style="--i:${i}">
        <input class="cg-in" type="text" data-cg-f="row-g" data-cg-r="${i}" value="${esc(g.g)}" maxlength="6" aria-label="Letter grade">
        <input class="cg-in" type="number" inputmode="decimal" min="0" max="${CG.max}" step="0.1" data-cg-f="row-gp" data-cg-r="${i}" value="${esc(g.gp)}" aria-label="Grade point">
        <input class="cg-in" type="number" inputmode="decimal" min="0" max="100" step="1" data-cg-f="row-min" data-cg-r="${i}" value="${esc(g.min)}" aria-label="Minimum marks">
        <button class="cg-x" data-cg-act="del-grade" data-cg-r="${i}" aria-label="Remove grade">✕</button>
      </div>`).join("")}
    </div>
    <div class="cg-row-actions">
      <button class="cg-btn" data-cg-act="add-grade">＋ Grade row</button>
      <span class="cg-hint">Grade point 0 – ${CG.max} · min marks 0 – 100</span>
    </div>
  </div>
  <div class="cg-results" data-cg-results>${cgResultsHTML()}</div>`;
}

/* ---------- results ---------- */
function cgResultsHTML() {
  switch (CG.tab) {
    case "gpa": return cgGpaRes();
    case "cgpa": return cgCgpaRes();
    case "pct": return cgPctRes();
    case "grade": return cgGradeRes();
    case "target": return cgTargetRes();
    default: return cgScaleRes();
  }
}
function cgResultHead(caption, gpa, letter, cat) {
  const pctOfScale = gpa === null ? 0 : (gpa / CG.max) * 100;
  return `<div class="cg-res-main">
    ${cgGauge(gpa, CG.max, caption)}
    <div class="cg-res-side">
      <span class="cg-letter">${esc(letter)}</span>
      <b class="cg-cat">${cat[1]} ${esc(cat[0])}</b>
      <span class="cg-sub">Grade based on your position on the ${CG.max === 100 ? "percentage" : CG.max + ".0"} scale</span>
      <span class="cg-mini">${cgFmt(pctOfScale, 1)}% of scale</span>
    </div>
  </div>`;
}
function cgStat(label, value, dec = 2, suffix = "") {
  return `<div class="cg-stat"><b data-count="${value}" data-dec="${dec}" data-suf="${esc(suffix)}">${value.toFixed(dec)}${esc(suffix)}</b><span>${esc(label)}</span></div>`;
}
function cgGpaRes() {
  const sem = CG.semesters[Math.min(CG.sel, CG.semesters.length - 1)];
  if (!sem) return cgEmptyBox("Nothing to calculate yet", "Add a subject with credits and a grade.");
  const r = cgSem(sem);
  if (r.gpa === null) return cgEmptyBox("Waiting for your results", "Fill in <b>credits</b> and a <b>grade / marks / point</b> for at least one subject — the GPA appears instantly.");
  const cat = cgCategory(r.gpa / CG.max);
  const pct = cgPercent(r.gpa);
  return `<div class="cg-res">
    ${cgResultHead(`SGPA · ${sem.name || "Semester"}`, r.gpa, cgLetter((r.gpa / CG.max) * 100), cat)}
    <div class="cg-stats">
      ${cgStat("Total credits", r.cr, 1)}
      ${cgStat("Quality points", r.qp, 2)}
      ${cgStat("Subjects counted", r.filled, 0)}
      ${cgStat("Percentage", pct, 1, "%")}
    </div>
    ${r.errs ? `<p class="cg-warn">⚠ ${r.errs} subject${r.errs > 1 ? "s have" : " has"} a problem — fix the highlighted row${r.errs > 1 ? "s" : ""} to include it.</p>` : ""}
    <div class="cg-card-sub"><h5>Grade distribution · ${esc(sem.name || "this semester")}</h5>${cgDist(sem.subjects)}</div>
  </div>`;
}
function cgCgpaRes() {
  const all = cgAll();
  if (all.cgpa === null) return cgEmptyBox("No results yet", "Open a semester, add subjects and grades — the overall CGPA is calculated across all semesters.");
  const cat = cgCategory(all.cgpa / CG.max);
  const pct = cgPercent(all.cgpa);
  return `<div class="cg-res">
    ${cgResultHead("Overall CGPA", all.cgpa, cgLetter((all.cgpa / CG.max) * 100), cat)}
    <div class="cg-stats">
      ${cgStat("Total credits", all.cr, 1)}
      ${cgStat("Quality points", all.qp, 2)}
      ${cgStat("Semesters", all.rows.filter(r => r.gpa !== null).length, 0)}
      ${cgStat("Percentage", pct, 1, "%")}
    </div>
    <p class="cg-formula">CGPA = ${all.qp.toFixed(2)} quality points ÷ ${all.cr.toFixed(1)} credit hours = <b>${all.cgpa.toFixed(3)}</b></p>
    <div class="cg-card-sub"><h5>Performance trend</h5>
      <div class="cg-trend ${cgTrend(all.rows.map(r => r.gpa)).dir}">${cgTrend(all.rows.map(r => r.gpa)).text}</div>
    </div>
  </div>`;
}
function cgPctRes() {
  const v = cgNum(CG.pctVal);
  if (v === null) return cgEmptyBox("Enter a GPA or CGPA", "Type a value above (or press <b>Use my CGPA</b>) to convert it to a percentage.");
  const p = cgPercent(v), back = cgUnpercent(p);
  const label = (CG_FORMULAS.find(f => f[0] === CG.pctFormula) || [])[1] || "";
  const ratio = CG.pctFormula === "scale" ? (v / CG.max) : null;
  return `<div class="cg-res">
    <div class="cg-res-main">
      ${cgGauge(p, 100, "Percentage", 1)}
      <div class="cg-res-side">
        <span class="cg-letter">${esc(ratio === null ? "—" : cgLetter(ratio * 100))}</span>
        <b class="cg-cat">${esc(label)}</b>
        <span class="cg-sub">${CG.pctFormula === "scale" ? "Correct for every grading scale" : "Formula chosen by your institution"}</span>
      </div>
    </div>
    <div class="cg-stats">
      ${cgStat("Input value", v, 2)}
      ${cgStat("Percentage", p, 1, "%")}
      ${cgStat("Back-converts to", back === null ? 0 : back, 2)}
    </div>
    <p class="cg-formula">${v} × ${CG.pctFormula === "scale" ? `100 ÷ ${CG.max}` : (CG.pctFormula === "custom" ? CG.pctFactor : CG.pctFormula === "x95" ? "9.5" : CG.pctFormula === "x9" ? "9" : "10")} = <b>${p.toFixed(2)}%</b> · reverse: ${p.toFixed(2)}% → <b>${back === null ? "—" : back.toFixed(2)}</b></p>
  </div>`;
}
function cgGradeRes() {
  const m = cgNum(CG.gradeIn.marks);
  if (m === null || m < 0 || m > 100) return cgEmptyBox("Enter your marks", "Type marks between 0 and 100 to see the letter grade, grade point and band.");
  const gp = cgMarksGP(m);
  const letter = cgLetter(m);
  const row = cgGradeRow(letter);
  const cat = cgCategory(m / 100);
  const pass = letter !== "F" && gp !== null && gp > 0;
  const band = row ? `${row.min}% and above` : "—";
  return `<div class="cg-res">
    <div class="cg-res-main">
      ${cgGauge(m, 100, "Marks", 1)}
      <div class="cg-res-side">
        <span class="cg-letter">${esc(letter)}</span>
        <b class="cg-cat">${cat[1]} ${esc(cat[0])}</b>
        <span class="cg-sub">Grade point <b>${gp === null ? "—" : gp.toFixed(2)}</b> · band ${esc(band)}</span>
        <span class="cg-mini ${pass ? "is-pass" : "is-fail"}">${pass ? "PASSED ✅" : "FAILED ❌"}</span>
      </div>
    </div>
    <div class="cg-stats">
      ${cgStat("Marks", m, 1, "%")}
      ${cgStat("Grade point", gp === null ? 0 : gp, 2)}
      ${cgStat("Points above pass", Math.max(0, (gp || 0) - (CG.grades.length > 1 ? CG.grades[CG.grades.length - 1].gp : 0)), 2)}
    </div>
    <div class="cg-card-sub"><h5>Full grading scale</h5>${cgScaleTable()}</div>
  </div>`;
}
function cgScaleTable() {
  return `<div class="cg-scaletable">
    <div class="cg-scale-head is-3"><span>Grade</span><span>Grade point</span><span>Marks</span></div>
    ${CG.grades.map((g, i) => {
      const next = CG.grades[i + 1];
      const range = next ? `${g.min} – ${Math.max(g.min, next.min - 0.01)}` : `${g.min}+`;
      return `<div class="cg-scale-row" style="--i:${i}"><b>${esc(g.g)}</b><span>${g.gp}</span><em>${esc(range)}</em></div>`;
    }).join("")}
  </div>`;
}
function cgTargetRes() {
  const t = CG.target;
  const cur = cgNum(t.cur), done = cgNum(t.done), rem = cgNum(t.rem), want = cgNum(t.want);
  const problems = [];
  if (cur === null || cur < 0 || cur > CG.max) problems.push(`Current CGPA must be between 0 and ${CG.max}.`);
  if (done === null || done < 0) problems.push("Completed credits must be 0 or more.");
  if (rem === null || rem <= 0) problems.push("Remaining credits must be greater than 0.");
  if (want === null || want < 0 || want > CG.max) problems.push(`Desired CGPA must be between 0 and ${CG.max}.`);
  if (problems.length) return cgEmptyBox("A few details are missing", problems.map(p => `<br>• ${p}`).join(""));
  const total = done + rem;
  const need = (want * total - cur * done) / rem;
  const best = (cur * done + CG.max * rem) / total;
  const verdict = need <= 0
    ? { cls: "is-ok", title: "Target already secured 🎉", body: `You can stop here — your current result already meets <b>${want.toFixed(2)}</b>.` }
    : need > CG.max
      ? { cls: "is-bad", title: "Not achievable on this scale", body: `You would need <b>${need.toFixed(2)}</b> in the remaining credits, but the maximum is <b>${CG.max}</b>. Best possible final CGPA with perfect scores is <b>${best.toFixed(2)}</b>${best < want ? " — so lower the target or take more credits." : "."}` }
      : { cls: "is-ok", title: "Achievable — here’s your plan", body: `Average <b>${need.toFixed(2)}</b> across the remaining <b>${rem}</b> credits lands you exactly on <b>${want.toFixed(2)}</b>.` };
  const pctOfScale = (need / CG.max) * 100;
  return `<div class="cg-res">
    ${cgResultHead("Required GPA ahead", Math.max(0, Math.min(need, CG.max)), cgLetter(Math.max(0, Math.min(pctOfScale, 100))), cgCategory(Math.max(0, Math.min(pctOfScale, 100)) / 100))}
    <div class="cg-verdict ${verdict.cls}"><b>${verdict.title}</b><p>${verdict.body}</p></div>
    <div class="cg-stats">
      ${cgStat("Current CGPA", cur, 2)}
      ${cgStat("Credits done", done, 1)}
      ${cgStat("Credits left", rem, 1)}
      ${cgStat("Required GPA", Math.max(0, need), 2)}
    </div>
    <div class="cg-card-sub"><h5>What different scores would give you</h5>
      <div class="cg-whatif">
        ${[1, 0.9, 0.75, 0.6].map((f, i) => {
          const score = CG.max * f;
          const final = (cur * done + score * rem) / total;
          return `<div class="cg-whatif-row" style="--i:${i}">
            <span>Score <b>${score.toFixed(2)}</b> (${(f * 100).toFixed(0)}% of scale)</span>
            <i></i>
            <b>→ ${final.toFixed(2)} final CGPA</b>
          </div>`;
        }).join("")}
      </div>
    </div>
  </div>`;
}
function cgScaleRes() {
  const invalid = CG.grades.some(g => g.gp < 0 || g.gp > CG.max || g.min < 0 || g.min > 100 || !String(g.g).trim());
  return `<div class="cg-res">
    <div class="cg-scalepreview">
      <h5>Live preview</h5>
      <div class="cg-chips">${CG.grades.map((g, i) => `<span class="cg-pill" style="--i:${i}">${esc(g.g || "?")} <i>${g.gp}</i> <em>${g.min}+</em></span>`).join("")}</div>
      <p class="cg-help">Scale maximum <b>${CG.max}</b> · ${CG.grades.length} grade rows · ${esc(CG_PRESETS[CG.preset] ? CG_PRESETS[CG.preset].label : "custom system")}</p>
      ${invalid ? `<p class="cg-warn">⚠ Some values are outside the allowed range — grade points 0–${CG.max}, marks 0–100, every grade needs a letter.</p>` : `<p class="cg-ok">✅ Your grading system is valid and applied everywhere.</p>`}
    </div>
    <div class="cg-card-sub"><h5>How your scale maps marks → grade</h5>${cgScaleTable()}</div>
    <div class="cg-card-sub"><h5>Try it</h5>
      <div class="cg-field cg-tryfield">
        <label for="cg-try">Marks</label>
        <input id="cg-try" class="cg-in" type="number" min="0" max="100" step="0.01" data-cg-f="gradeMarks" value="${esc(CG.gradeIn.marks)}" placeholder="e.g. 74">
        <span class="cg-tryres">${(() => { const m = cgNum(CG.gradeIn.marks); return m === null || m < 0 || m > 100 ? "—" : `${cgLetter(m)} · ${cgMarksGP(m) === null ? "—" : cgMarksGP(m)}`; })()}</span>
      </div>
    </div>
  </div>`;
}

/* ---------- chrome: header, actions ---------- */
function cgHeaderHTML() {
  const acts = [
    ["save", "💾 Save"], ["print", "⬇️ PDF / Print"], ["copy", "📋 Copy"], ["share", "📤 Share"], ["reset", "⟲ Reset"]
  ];
  return `<div class="cg-head">
    <div class="cg-logo">🎓</div>
    <div class="cg-head-titles">
      <h4>CGPA · Grade Calculator</h4>
      <p>GPA, SGPA, CGPA, percentage &amp; target predictor — free, offline, no login</p>
    </div>
    <div class="cg-namefield">
      <label class="sr-only" for="cg-name">Student name for the report</label>
      <input id="cg-name" class="cg-in" type="text" data-cg-f="name" value="${esc(CG.name)}" placeholder="Your name (for the PDF report)" maxlength="60">
    </div>
    <div class="cg-acts">${acts.map(([a, l]) => `<button class="cg-btn is-ghost" data-cg-act="${a}">${l}</button>`).join("")}</div>
  </div>`;
}
function cgPanelHTML() {
  const body =
    CG.tab === "gpa" ? cgGpaPanel() :
    CG.tab === "cgpa" ? cgCgpaPanel() :
    CG.tab === "pct" ? cgPctPanel() :
    CG.tab === "grade" ? cgGradePanel() :
    CG.tab === "target" ? cgTargetPanel() : cgScalePanel();
  return `${cgHeaderHTML()}
    ${cgTabsHTML()}
    <div class="cg-body cg-anim" data-cg-body>${body}</div>
    <p class="cg-foot">🔒 Everything is calculated in this browser and saved only on this device (<code>${CG_KEY}</code>). Nothing is uploaded.</p>`;
}

/* ---------- report / sharing ---------- */
function cgSummaryText() {
  const all = cgAll();
  const lines = [];
  lines.push(`Academic result${CG.name ? " — " + CG.name : ""}`);
  lines.push(`Scale: ${CG.max === 100 ? "Percentage" : CG.max + ".0"} · ${CG.grades.length} grades`);
  CG.semesters.forEach((s, i) => {
    const r = cgSem(s);
    if (r.gpa === null) return;
    lines.push(`${s.name || "Semester " + (i + 1)}: SGPA ${r.gpa.toFixed(2)} (${r.cr} credits, ${r.qp.toFixed(2)} QP)`);
  });
  if (all.cgpa !== null) {
    lines.push(`CGPA: ${all.cgpa.toFixed(2)} / ${CG.max} · ${cgFmt(cgPercent(all.cgpa), 1)}% · ${cgLetter((all.cgpa / CG.max) * 100)} · ${cgCategory(all.cgpa / CG.max)[0]}`);
    lines.push(`Total credits: ${all.cr} · Quality points: ${all.qp.toFixed(2)}`);
  }
  return lines.join("\n");
}
function cgReportHTML() {
  const all = cgAll();
  const date = new Date().toLocaleString();
  const pct = cgPercent(all.cgpa);
  return `<div class="cgrep">
    <header><h1>Academic Result Report</h1>
      <p>${CG.name ? `<b>${esc(CG.name)}</b> · ` : ""}Generated ${esc(date)} · Scale ${CG.max === 100 ? "Percentage" : CG.max + ".0"}</p>
    </header>
    ${all.cgpa !== null ? `<section class="cgrep-sum">
      <div><span>CGPA</span><b>${all.cgpa.toFixed(2)} / ${CG.max}</b></div>
      <div><span>Percentage</span><b>${pct.toFixed(1)}%</b></div>
      <div><span>Grade</span><b>${esc(cgLetter((all.cgpa / CG.max) * 100))}</b></div>
      <div><span>Credits</span><b>${all.cr}</b></div>
      <div><span>Quality points</span><b>${all.qp.toFixed(2)}</b></div>
      <div><span>Performance</span><b>${esc(cgCategory(all.cgpa / CG.max)[0])}</b></div>
    </section>` : ""}
    ${CG.semesters.map((s, i) => {
      const r = cgSem(s);
      return `<section><h2>${esc(s.name || "Semester " + (i + 1))}${r.gpa !== null ? ` — SGPA ${r.gpa.toFixed(2)}` : ""}</h2>
        <table><thead><tr><th>#</th><th>Subject</th><th>Credits</th><th>Grade</th><th>Marks</th><th>Grade point</th><th>Quality points</th></tr></thead>
        <tbody>${s.subjects.map((sub, j) => {
          const gp = cgSubjGP(sub), c = cgNum(sub.c);
          const letter = CG.mode === "grade" ? sub.g : (gp === null ? "—" : cgLetter((gp / CG.max) * 100));
          return `<tr><td>${j + 1}</td><td>${esc(sub.n || "Subject " + (j + 1))}</td><td>${c === null ? "—" : c}</td><td>${esc(letter || "—")}</td><td>${sub.marks === "" || sub.marks === undefined ? "—" : esc(sub.marks)}</td><td>${gp === null ? "—" : gp.toFixed(2)}</td><td>${gp === null || c === null ? "—" : (gp * c).toFixed(2)}</td></tr>`;
        }).join("")}</tbody></table>
        ${r.gpa !== null ? `<p class="cgrep-semfoot">Semester total: ${r.cr} credits · ${r.qp.toFixed(2)} quality points · SGPA <b>${r.gpa.toFixed(2)}</b></p>` : ""}
      </section>`;
    }).join("")}
    <section class="cgrep-scale"><h2>Grading system used</h2>
      <table><thead><tr><th>Grade</th><th>Grade point</th><th>Minimum marks</th></tr></thead>
      <tbody>${CG.grades.map(g => `<tr><td>${esc(g.g)}</td><td>${g.gp}</td><td>${g.min}</td></tr>`).join("")}</tbody></table>
    </section>
    <footer>Calculated with the CGPA &amp; Grade Calculator · Aditya Pali Bogati — mydigitalworld</footer>
  </div>`;
}
function cgPrint() {
  let box = document.getElementById("cg-print");
  if (!box) { box = document.createElement("div"); box.id = "cg-print"; document.body.appendChild(box); }
  box.innerHTML = cgReportHTML();
  document.body.classList.add("cg-printing");
  const done = () => document.body.classList.remove("cg-printing");
  window.addEventListener("afterprint", done, { once: true });
  setTimeout(() => { try { window.print(); } catch (e) {} setTimeout(done, 1200); }, 80);
}
async function cgCopy() {
  const txt = cgSummaryText();
  try {
    await navigator.clipboard.writeText(txt);
    toast("Copied", "Your result summary is on the clipboard.", "success");
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast("Copied", "Your result summary is on the clipboard.", "success"); }
    catch (e2) { toast("Could not copy", "Select the results and copy manually.", "error"); }
    ta.remove();
  }
}
function cgShare() {
  const txt = cgSummaryText();
  if (navigator.share) {
    navigator.share({ title: "My academic result", text: txt }).catch(() => {});
  } else cgCopy();
}

/* ---------- render + events ---------- */
function cgRender() {
  const root = document.getElementById("cg-root"); if (!root) return;
  root.innerHTML = cgPanelHTML();
  cgPositionInk(root);
  requestAnimationFrame(() => cgPositionInk(root));
  cgAnimate(root);
}
function cgPositionInk(root) {
  const ink = root.querySelector(".cg-tab-ink"), on = root.querySelector(".cg-tab.is-on");
  if (!ink || !on) return;
  ink.style.left = on.offsetLeft + "px";
  ink.style.width = on.offsetWidth + "px";
}
function cgUpdateResults() {
  const root = document.getElementById("cg-root"); if (!root) return;
  CG.semesters.forEach((sem, si) => sem.subjects.forEach((s, i) => {
    const gpEl = root.querySelector(`[data-cg-gp="${si}:${i}"]`);
    if (gpEl) {
      const v = cgSubjGP(s);
      gpEl.textContent = v === null ? "—" : v.toFixed(2);
      gpEl.classList.toggle("is-none", v === null);
    }
    const errEl = root.querySelector(`[data-cg-err="${si}:${i}"]`);
    if (errEl) {
      const msg = cgRowError(s);
      errEl.textContent = msg;
      errEl.classList.toggle("show", !!msg);
      const row = errEl.closest(".cg-row");
      if (row) row.classList.toggle("has-err", !!msg);
    }
  }));
  const box = root.querySelector("[data-cg-results]");
  if (box) { box.innerHTML = cgResultsHTML(); cgAnimate(box); }
  cgSave();
}
function cgArmReset(btn) {
  if (btn.dataset.armed === "1") {
    CG = cgDefaultState();
    try { localStorage.removeItem(CG_KEY); } catch (e) {}
    cgRender();
    toast("Calculator reset", "All subjects and semesters were cleared.", "success");
    return;
  }
  btn.dataset.armed = "1";
  const old = btn.textContent;
  btn.textContent = "Tap again to reset";
  btn.classList.add("is-armed");
  setTimeout(() => {
    if (btn.dataset.armed === "1") { btn.dataset.armed = "0"; btn.textContent = old; btn.classList.remove("is-armed"); }
  }, 3200);
}
function cgAction(act, el) {
  const si = el && el.dataset.cgS !== undefined ? +el.dataset.cgS : -1;
  const i = el && el.dataset.cgI !== undefined ? +el.dataset.cgI : -1;
  const ri = el && el.dataset.cgR !== undefined ? +el.dataset.cgR : -1;
  switch (act) {
    case "tab": CG.tab = el.dataset.cgT; cgRender(); break;
    case "mode": CG.mode = el.dataset.cgM; cgRender(); break;
    case "preset": {
      const p = CG_PRESETS[el.dataset.cgP];
      CG.preset = el.dataset.cgP; CG.max = p.max;
      CG.grades = p.rows.map(r => ({ g: r[0], gp: r[1], min: r[2] }));
      if (CG.preset === "pct" && CG.mode === "grade") CG.mode = "marks";
      cgRender();
      toast("Grading system applied", `${p.label} is now used in every tab.`, "success");
      break;
    }
    case "restore-scale": {
      const key = CG_PRESETS[CG.preset] ? CG.preset : "4";
      const p = CG_PRESETS[key];
      CG.max = p.max; CG.grades = p.rows.map(r => ({ g: r[0], gp: r[1], min: r[2] }));
      cgRender();
      toast("Preset restored", `${p.label} defaults are back.`, "success");
      break;
    }
    case "add-grade":
      CG.grades.push({ g: "New", gp: 0, min: 0 });
      CG.preset = "custom";
      cgRender();
      break;
    case "del-grade":
      if (CG.grades.length <= 2) { toast("Keep at least two grades", "A scale needs at least a pass and a fail row.", "error"); break; }
      CG.grades.splice(ri, 1); CG.preset = "custom"; cgRender();
      break;
    case "sel-sem": CG.sel = si; CG.tab = "gpa"; cgRender(); break;
    case "edit-sem": CG.sel = si; CG.tab = "gpa"; cgRender(); break;
    case "add-sem": {
      CG.semesters.push({ name: `Semester ${CG.semesters.length + 1}`, subjects: [{ n: "", c: 3, marks: "", g: "", gp: "" }] });
      CG.sel = CG.semesters.length - 1;
      cgRender();
      break;
    }
    case "del-sem":
      if (CG.semesters.length < 2) break;
      CG.semesters.splice(si, 1);
      if (CG.sel > CG.semesters.length - 1) CG.sel = CG.semesters.length - 1;
      cgRender();
      break;
    case "add-sub":
      CG.semesters[si].subjects.push({ n: "", c: 3, marks: "", g: "", gp: "" });
      cgRender();
      break;
    case "del-sub": {
      const subs = CG.semesters[si].subjects;
      subs.splice(i, 1);
      if (!subs.length) subs.push({ n: "", c: 3, marks: "", g: "", gp: "" });
      cgRender();
      break;
    }
    case "pct-use": {
      const v = cgAll().cgpa;
      if (v === null) { toast("Nothing to convert yet", "Calculate a GPA first, or type a value.", "error"); break; }
      CG.pctVal = v.toFixed(2); cgRender();
      break;
    }
    case "t-use": {
      const all = cgAll();
      if (all.cgpa === null) { toast("Nothing to fill yet", "Calculate a GPA first.", "error"); break; }
      CG.target = Object.assign({}, CG.target, { cur: all.cgpa.toFixed(2), done: String(all.cr) });
      cgRender();
      break;
    }
    case "save": cgSaveNow(); toast("Saved", "Your calculation is stored in this browser.", "success"); break;
    case "print": cgPrint(); break;
    case "copy": cgCopy(); break;
    case "share": cgShare(); break;
    case "reset": cgArmReset(el); break;
  }
}
function initCGPA() {
  const root = document.getElementById("cg-root"); if (!root || root.dataset.ready === "1") return;
  root.dataset.ready = "1";
  const handle = e => {
    const el = e.target.closest("[data-cg-act]"); if (!el || !root.contains(el)) return;
    e.preventDefault();
    cgAction(el.dataset.cgAct, el);
  };
  root.addEventListener("click", handle);
  const onField = e => {
    const el = e.target.closest("[data-cg-f]"); if (!el || !root.contains(el)) return;
    const f = el.dataset.cgF, si = +el.dataset.cgS, i = +el.dataset.cgI, ri = +el.dataset.cgR;
    if (f === "name") CG.name = el.value.slice(0, 60);
    else if (f === "sem") { const s = CG.semesters[si]; if (s) s.name = el.value.slice(0, 40); }
    else if (f === "n" || f === "c" || f === "marks" || f === "g" || f === "gp") {
      const s = CG.semesters[si] && CG.semesters[si].subjects[i];
      if (s) s[f] = el.value;
    }
    else if (f === "t") CG.target[el.dataset.cgK] = el.value;
    else if (f === "pctVal") CG.pctVal = el.value;
    else if (f === "pctFactor") CG.pctFactor = el.value;
    else if (f === "pctFormula") { CG.pctFormula = el.value; }
    else if (f === "gradeMarks") CG.gradeIn.marks = el.value;
    else if (f === "row-g" || f === "row-gp" || f === "row-min") {
      const g = CG.grades[ri]; if (!g) return;
      if (f === "row-g") g.g = el.value.slice(0, 6);
      else if (f === "row-gp") g.gp = el.value === "" ? 0 : Math.max(0, Math.min(CG.max, parseFloat(el.value) || 0));
      else g.min = el.value === "" ? 0 : Math.max(0, Math.min(100, parseFloat(el.value) || 0));
      CG.preset = "custom";
    }
    if (f === "pctFormula") { CG.pctFormula = el.value; cgRender(); return; }
    cgUpdateResults();
  };
  root.addEventListener("input", onField);
  root.addEventListener("change", onField);
  window.addEventListener("resize", () => { if (document.contains(root)) cgPositionInk(root); }, { passive: true });
  cgRender();
}
function cgCoverHTML() {
  const bars = [58, 74, 68, 86, 80, 96];
  return `<div class="pf-cover cg-cover" data-cat="programming">
    <div class="cgc-bars" aria-hidden="true">${bars.map((h, i) => `<i style="--i:${i};--h:${h}%"></i>`).join("")}</div>
    <span class="pf-cover-emoji">🎓</span>
    <h5>CGPA · Grade Calculator</h5>
    <div class="pf-cover-tags"><i>GPA</i><i>SGPA</i><i>CGPA</i><i>PDF report</i></div>
  </div>`;
}
function notesCoverHTML() {
  return `<div class="pf-cover notes-cover" data-cat="web">
    <span class="nc-badge">1ST → 8TH SEMESTER</span>
    <span class="pf-cover-emoji">📚</span>
    <h5>Smart Study Notes</h5>
    <div class="pf-cover-tags"><i>Notes</i><i>Past Papers</i><i>${nsCourseCount()} Courses</i><i>FWU · CDCSIT</i></div>
  </div>`;
}

function pushRecent(title) {
  let list = []; try { list = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch (e) {}
  list = [title, ...list.filter(t => t !== title)].slice(0, 6);
  localStorage.setItem(RECENT_KEY, JSON.stringify(list));
  renderRecent();
}
function renderRecent() {
  let list = []; try { list = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch (e) {}
  const wrap = $("#recent-wrap");
  if (!list.length) { wrap.hidden = true; return; }
  wrap.hidden = false;
  $("#recent-chips").innerHTML = list.map(t => `<button data-title="${esc(t)}">${esc(t)}</button>`).join("");
  $$("#recent-chips button").forEach(b => b.addEventListener("click", () => {
    const p = DATA.projects.find(x => x.title === b.dataset.title);
    if (p) openProject(p.id); else toast("Not found", "That project is no longer listed.", "info");
  }));
}

/* ==========================================================================
   8. GALLERY + LIGHTBOX + SLIDESHOW
   ========================================================================== */
let gFilter = "All", lbIndex = 0, lbZoom = 1, slideshowTimer = null;
function renderGallery() {
  const cats = ["All", ...Array.from(new Set(DATA.gallery.map(g => g.category).filter(Boolean)))];
  $("#gallery-filters").innerHTML = cats.map(c =>
    `<button class="filter-btn ${c === gFilter ? "active" : ""}" data-gcat="${esc(c)}">${esc(c)}</button>`).join("");
  $$("#gallery-filters .filter-btn").forEach(b => b.addEventListener("click", () => { gFilter = b.dataset.gcat; renderGallery(); }));

  const list = galleryList();
  $("#gallery-grid").innerHTML = list.length ? list.map((g, i) => g.src
    ? `<figure class="g-item" data-i="${i}">
         <img src="${esc(g.src)}" alt="${esc(g.caption || "Gallery photo")}" loading="lazy">
         <span class="g-cat">${esc(g.category || "Photo")}</span>
         <figcaption class="g-cap">${esc(g.caption || "")}</figcaption>
       </figure>`
    : `<div class="g-item g-placeholder" data-i="${i}"><div><span>📷</span>${esc(g.caption || "Photo slot")}<br><small>Add photos from the admin dashboard</small></div></div>`
  ).join("") : `<div class="empty-state"><b>Gallery is empty</b>Upload photographs from the admin dashboard.</div>`;

  $$("#gallery-grid .g-item").forEach(el => el.addEventListener("click", () => openLightbox(Number(el.dataset.i))));
}
function galleryList() { return DATA.gallery.filter(g => gFilter === "All" || g.category === gFilter); }

function openLightbox(i) {
  const list = galleryList().filter(g => g.src);
  if (!list.length) { toast("No photos", "Add photographs first from the admin dashboard.", "info"); return; }
  lbIndex = ((i % list.length) + list.length) % list.length;
  lbZoom = 1;
  $("#lb-img").src = list[lbIndex].src;
  $("#lb-cap").textContent = list[lbIndex].caption || "";
  $("#lb-count").textContent = `${lbIndex + 1} / ${list.length}`;
  $("#lb-img").style.transform = "scale(1)";
  $("#lightbox").hidden = false;
  document.body.classList.add("no-scroll");
}
function closeLightbox() { $("#lightbox").hidden = true; document.body.classList.remove("no-scroll"); stopSlideshow(); }
function lbMove(d) {
  const list = galleryList().filter(g => g.src); if (!list.length) return;
  lbIndex = (lbIndex + d + list.length) % list.length;
  lbZoom = 1;
  $("#lb-img").src = list[lbIndex].src;
  $("#lb-cap").textContent = list[lbIndex].caption || "";
  $("#lb-count").textContent = `${lbIndex + 1} / ${list.length}`;
  $("#lb-img").style.transform = "scale(1)";
}
function lbSetZoom(z) { lbZoom = Math.max(1, Math.min(4, z)); $("#lb-img").style.transform = `scale(${lbZoom})`; }
function startSlideshow() {
  const list = galleryList().filter(g => g.src);
  if (list.length < 2) { toast("Slideshow", "At least two photos are needed.", "info"); return; }
  openLightbox(0);
  slideshowTimer = setInterval(() => lbMove(1), 3200);
  $("#slideshow-btn").textContent = "⏸ Stop Slideshow";
  toast("Slideshow started", "Photos will advance automatically.", "success", 2600);
}
function stopSlideshow() {
  if (slideshowTimer) { clearInterval(slideshowTimer); slideshowTimer = null; }
  const b = $("#slideshow-btn"); if (b) b.textContent = "▶ Start Slideshow";
}
$("#slideshow-btn").addEventListener("click", () => slideshowTimer ? stopSlideshow() : startSlideshow());
$("#lb-close").addEventListener("click", closeLightbox);
$("#lb-prev").addEventListener("click", () => lbMove(-1));
$("#lb-next").addEventListener("click", () => lbMove(1));
$("#lb-zoom-in").addEventListener("click", () => lbSetZoom(lbZoom + 0.5));
$("#lb-zoom-out").addEventListener("click", () => lbSetZoom(lbZoom - 0.5));
$("#lb-reset").addEventListener("click", () => lbSetZoom(1));
$("#lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") closeLightbox(); });
$("#lb-img").addEventListener("wheel", e => { e.preventDefault(); lbSetZoom(lbZoom + (e.deltaY < 0 ? 0.25 : -0.25)); }, { passive: false });
let touchX = null;
$("#lightbox").addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
$("#lightbox").addEventListener("touchend", e => {
  if (touchX == null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 55) lbMove(dx < 0 ? 1 : -1);
  touchX = null;
});

/* ==========================================================================
   9. MODALS
   ========================================================================== */
function openModal(sel) { const m = $(sel); if (!m) return; m.hidden = false; document.body.classList.add("no-scroll"); }
function closeModals() { $$(".modal").forEach(m => m.hidden = true); document.body.classList.remove("no-scroll"); }
$$("[data-close-modal]").forEach(b => b.addEventListener("click", closeModals));
$$(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m) closeModals(); }));
$$("[data-open-privacy]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); openModal("#privacy-modal"); }));
$$("[data-open-terms]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); openModal("#terms-modal"); }));

/* ==========================================================================
   10. NAVIGATION
   ========================================================================== */
const header = $("#site-header"), navMenu = $("#nav-menu"), navToggle = $("#nav-toggle");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  $("#scroll-progress").style.width = pct + "%";
}, { passive: true });

navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  navToggle.classList.toggle("active", open);
  navToggle.setAttribute("aria-expanded", open);
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("no-scroll", open);
});
function closeMobileNav() {
  navMenu.classList.remove("open"); navToggle.classList.remove("active");
  navToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("no-scroll");
}
$$(".nav-link").forEach(l => l.addEventListener("click", e => {
  const parent = l.parentElement;
  if (parent.classList.contains("has-dropdown") && window.innerWidth <= 960 && !parent.classList.contains("open")) {
    e.preventDefault(); parent.classList.add("open"); return;
  }
  closeMobileNav();
}));
$$(".nav-dropdown a").forEach(a => a.addEventListener("click", () => { closeMobileNav(); $$(".has-dropdown").forEach(d => d.classList.remove("open")); }));

// active section
const sectionEls = $$("main section[id]");
const activeObs = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) {
    $$(".nav-link").forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    trackSection(e.target.id);
  }
}), { rootMargin: "-40% 0px -55% 0px" });
sectionEls.forEach(s => activeObs.observe(s));

// portfolio dropdown filters
$$("#portfolio-filter-menu a").forEach(a => a.addEventListener("click", () => {
  pfFilter = a.dataset.filter; renderPortfolio();
}));

// back to top
$("#to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

// explore button -> search palette
$("#explore-btn").addEventListener("click", () => openSearch());

// notifications
function renderNotifications() {
  const list = DATA.site.notifications || [];
  const dot = $("#notif-dot");
  const seen = JSON.parse(localStorage.getItem("apb:notif_seen") || "[]");
  dot.hidden = !list.some(n => !seen.includes(n.id));
  $("#notif-list").innerHTML = list.length
    ? list.map(n => `<li><b>${esc(n.title)}</b>${esc(n.text || "")}</li>`).join("")
    : `<li class="notif-empty">No notifications right now.</li>`;
}
$("#notif-btn").addEventListener("click", e => {
  e.stopPropagation();
  const p = $("#notif-panel");
  p.hidden = !p.hidden;
  if (!p.hidden) {
    const seen = (DATA.site.notifications || []).map(n => n.id);
    localStorage.setItem("apb:notif_seen", JSON.stringify(seen));
    $("#notif-dot").hidden = true;
  }
});
document.addEventListener("click", e => { if (!e.target.closest("#notif-panel") && !e.target.closest("#notif-btn")) $("#notif-panel").hidden = true; });

/* ==========================================================================
   11. SEARCH / EXPLORE PALETTE
   ========================================================================== */
const searchModal = $("#search-modal"), searchInput = $("#search-input"), searchResults = $("#search-results");
function buildSearchIndex() {
  const items = [];
  sectionEls.forEach(s => {
    const title = s.querySelector(".section-title");
    items.push({ kind: "Section", icon: "🧭", title: title ? title.textContent.trim() : s.id, sub: "Jump to section", action: () => scrollToId(s.id) });
  });
  DATA.projects.forEach(p => items.push({ kind: "Project", icon: "🚀", title: p.title, sub: catLabel(p.category), action: () => openProject(p.id) }));
  DATA.skills.forEach(s => items.push({ kind: "Skill", icon: "⚡", title: s.name, sub: "Skill · " + (s.category || ""), action: () => scrollToId("skills") }));
  DATA.socials.filter(s => s.url).forEach(s => items.push({ kind: "Social", icon: "🔗", title: s.name, sub: "Open profile", action: () => window.open(s.url, "_blank", "noopener") }));
  items.push({ kind: "Page", icon: "🛡", title: "Privacy Policy", sub: "Legal", action: () => openModal("#privacy-modal") });
  items.push({ kind: "Page", icon: "📄", title: "Terms & Conditions", sub: "Legal", action: () => openModal("#terms-modal") });
  items.push({ kind: "Page", icon: "✦", title: "Ask Aditya's AI Assistant", sub: "Chat about this portfolio", action: () => openAI() });
  items.push({ kind: "Page", icon: "📄", title: "Resume & CV Builder", sub: "Career Docs Studio · resumes, CVs, letters", action: () => window.open("student-resume-builder/builder.html", "_blank", "noopener") });
  items.push({ kind: "Page", icon: "🧠", title: "Quiz & Flashcard Trainer", sub: "Quizzes · flashcards · mock tests", action: () => window.open("quiz-flashcard-trainer/quiz.html", "_blank", "noopener") });
  items.push({ kind: "Page", icon: "⚙", title: "Admin Dashboard", sub: "Manage this website", action: () => window.open("admin.html", "_blank", "noopener") });
  items.push({ kind: "Page", icon: "404", title: "Custom 404 Page", sub: "See the not-found experience", action: () => window.open("404.html", "_blank", "noopener") });
  return items;
}
function openSearch() {
  searchModal.hidden = false; document.body.classList.add("no-scroll");
  searchInput.value = ""; renderSearch(""); setTimeout(() => searchInput.focus(), 60);
}
function closeSearch() { searchModal.hidden = true; document.body.classList.remove("no-scroll"); }
function renderSearch(q) {
  const items = buildSearchIndex();
  const ql = q.trim().toLowerCase();
  const list = ql ? items.filter(i => (i.title + " " + i.sub).toLowerCase().includes(ql)) : items.slice(0, 8);
  searchResults.innerHTML = list.length ? list.map((i, idx) => `
    <li data-idx="${idx}" class="${idx === 0 ? "selected" : ""}">
      <span class="sr-ic">${i.icon}</span>
      <span class="sr-main"><b>${esc(i.title)}</b><span>${esc(i.sub)}</span></span>
      <span class="sr-kind">${i.kind}</span>
    </li>`).join("") : `<li class="search-empty">No results — try "projects", "skills", "gallery"…</li>`;
  $$("#search-results li[data-idx]").forEach(li => li.addEventListener("click", () => { closeSearch(); list[Number(li.dataset.idx)].action(); }));
  searchResults._list = list;
}
function scrollToId(id) { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }
searchInput.addEventListener("input", () => renderSearch(searchInput.value));
searchModal.addEventListener("click", e => { if (e.target === searchModal) closeSearch(); });
$("#search-btn").addEventListener("click", openSearch);
searchInput.addEventListener("keydown", e => {
  const items = $$("#search-results li[data-idx]");
  let sel = items.findIndex(li => li.classList.contains("selected"));
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    if (!items.length) return;
    items[sel]?.classList.remove("selected");
    sel = e.key === "ArrowDown" ? (sel + 1) % items.length : (sel - 1 + items.length) % items.length;
    items[sel].classList.add("selected");
    items[sel].scrollIntoView({ block: "nearest" });
  } else if (e.key === "Enter") {
    e.preventDefault();
    const list = searchResults._list || [];
    if (list[sel >= 0 ? sel : 0]) { closeSearch(); list[sel >= 0 ? sel : 0].action(); }
  }
});
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); searchModal.hidden ? openSearch() : closeSearch(); }
  if (e.key === "Escape") {
    if (!searchModal.hidden) closeSearch();
    closeModals();
    if (!$("#lightbox").hidden) closeLightbox();
    if (!$("#ai-panel").hidden) closeAI();
  }
  if (!$("#lightbox").hidden) {
    if (e.key === "ArrowLeft") lbMove(-1);
    if (e.key === "ArrowRight") lbMove(1);
  }
});

/* ==========================================================================
   12. AI ASSISTANT (local knowledge base — no external API, no keys)
   ========================================================================== */
const aiPanel = $("#ai-panel"), aiMsgs = $("#ai-msgs");
function openAI() { aiPanel.hidden = false; if (!aiMsgs.children.length) aiGreet(); setTimeout(() => $("#ai-text").focus(), 80); }
function closeAI() { aiPanel.hidden = true; }
$("#ai-float").addEventListener("click", () => aiPanel.hidden ? openAI() : closeAI());
$("#ai-close").addEventListener("click", closeAI);
$$("[data-open-ai]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); closeMobileNav(); openAI(); }));

const AI_CHIPS = ["Who is Aditya?", "His skills", "Show projects", "Contact him", "Social links", "Take me to the gallery"];
function aiGreet() {
  aiMsgs.innerHTML = "";
  aiPush("bot", "Hi! I'm <b>Aditya's AI Assistant</b> 🤖 — ask me anything about this portfolio: skills, projects, gallery, contact or how to navigate.");
  $("#ai-chips").innerHTML = AI_CHIPS.map(c => `<button data-chip="${esc(c)}">${esc(c)}</button>`).join("");
  $$("#ai-chips button").forEach(b => b.addEventListener("click", () => aiSend(b.dataset.chip)));
}
function aiPush(who, html) {
  const el = document.createElement("div");
  el.className = "msg " + who;
  el.innerHTML = html;
  aiMsgs.appendChild(el);
  aiMsgs.scrollTop = aiMsgs.scrollHeight;
  return el;
}
function aiTyping() { return aiPush("bot", `<span class="typing"><i></i><i></i><i></i></span>`); }

function aiAnswer(qRaw) {
  const q = qRaw.toLowerCase();
  const p = DATA.profile;
  const has = (...words) => words.some(w => q.includes(w));

  if (has("hello", "hi ", "hey", "namaste", "who are you", "what are you"))
    return `I'm <b>Aditya's AI Assistant</b>, a guide to this website. I can tell you about <b>Aditya Pali Bogati</b>, his skills, projects, gallery and how to get in touch.`;

  if (has("who is", "about aditya", "about you", "introduce", "aditya who", "yourself", "bio"))
    return `<b>${esc(p.fullName)}</b> is a creator from <b>${esc(p.location)}</b>. ${esc(p.intro)}<br><br>👉 <a href="#about" data-nav="about">Read the full About section</a>`;

  if (has("skill", "can do", "ability", "technolog", "stack"))
    return `Aditya is currently working with: <b>${esc(DATA.skills.map(s => s.name).join(", "))}</b>.<br><br>Levels are self-assessed and honest — see <a href="#skills" data-nav="skills">My Skills</a> for details.`;

  if (has("project", "portfolio", "work", "built", "made"))
    return `There ${DATA.projects.length === 1 ? "is 1 project" : "are " + DATA.projects.length + " projects"} listed: <b>${esc(DATA.projects.map(x => x.title).join(", "))}</b>.<br><br>👉 <a href="#projects" data-nav="projects">View all projects</a>`;

  if (has("photo", "gallery", "picture", "image"))
    return `The photo gallery has ${DATA.gallery.filter(g => g.src).length} photo(s) so far. <a href="#gallery" data-nav="gallery">Open the gallery</a> — you can click any photo to zoom, or start a slideshow.`;

  if (has("social", "instagram", "facebook", "tiktok", "youtube", "follow", "linkedin", "twitter", "github"))
    return `Aditya's connected platforms are listed in <a href="#social" data-nav="social">My Social World</a>.<br><br>${DATA.socials.filter(s => s.url).length ? "Active: <b>" + esc(DATA.socials.filter(s => s.url).map(s => s.name).join(", ")) + "</b>" : "Profile links haven't been published yet — they will appear here as soon as they're added."}`;

  if (has("whatsapp", "chat"))
    return p.whatsapp
      ? `You can chat on WhatsApp: <a href="https://wa.me/${esc(p.whatsapp.replace(/\D/g, ""))}?text=${encodeURIComponent(p.whatsappMessage || "")}" target="_blank" rel="noopener">open WhatsApp chat</a>, or use the floating green button.`
      : `Aditya's WhatsApp number isn't public right now — the best way to reach him is the <a href="#contact" data-nav="contact">contact form</a>.`;

  if (has("contact", "email", "reach", "hire", "message", "talk"))
    return `You can reach Aditya through the <a href="#contact" data-nav="contact">contact form</a> (name, email, subject, message).${p.email ? `<br>Or email directly: <b>${esc(p.email)}</b>` : " His email is not published publicly."}`;

  if (has("location", "where", "live", "nepal"))
    return `Aditya is based in <b>${esc(p.location)}</b> 🇳🇵 and works with people worldwide online.`;

  if (has("notes", "syllabus", "csit", "past paper", "question paper", "semester", "study material"))
    return `Aditya keeps a <b>BSc CSIT Study Drive</b> with <b>notes and past papers</b> for the Central Department of Computer Science &amp; Information Technology, Farwestern University of Sudurpashim — all <b>8 semesters (66 courses)</b>, each with its own <b>Notes</b> and <b>Past Papers</b> folder. Open the <a href="#projects" data-nav="projects">Smart Study Notes</a> project to browse it, and press <b>Request</b> on any file to ask him for it on WhatsApp. The official syllabus PDF is linked right inside the drive.`;

  if (has("countdown", "timetable", "class schedule", "exam date", "when is the exam"))
    return `Aditya's exam starts on <b>${esc(EXAM.bsDate)}</b> (${esc(EXAM.adDate)}) 📅 — and there's a <b>live animated countdown</b> plus his weekly class timetable (<b>Math, English, C-Programming, IT, Physics</b>) inside the <a href="#projects" data-nav="projects">Class Timetable &amp; Exam Countdown</a> project. Open it from the Projects section!`;

  if (has("student", "exam", "study tips", "how to study", "revision", "scholarship", "internship"))
    return `There's a whole <b><a href="#students" data-nav="students">For Students</a></b> section on this site: study methods that work (Pomodoro, active recall, spaced repetition), free learning resources, essential tools, a semester-by-semester skill roadmap, opportunities &amp; student income, and an exam-season survival checklist.<br><br>🌱 Tip from Aditya: start with one method, one resource, one skill — consistency beats intensity.`;

  if (has("education", "study", "school", "college", "degree"))
    return p.education
      ? `Aditya's education: ${esc(p.education)}`
      : `Education details haven't been published yet. They'll appear in <a href="#about" data-nav="about">About Me</a> once added.`;

  if (has("card", "identity", "qr", "business"))
    return `Grab his <a href="#identity" data-nav="identity">Digital Identity card</a> — you can download it as an image, share it, or scan its QR code to open this website.`;

  if (has("navigate", "where is", "how do i", "find", "go to", "section"))
    return `Quick map of this site:<br>• <a href="#home" data-nav="home">Home</a> — welcome<br>• <a href="#about" data-nav="about">About Me</a><br>• <a href="#skills" data-nav="skills">My Skills</a><br>• <a href="#portfolio" data-nav="portfolio">Portfolio</a><br>• <a href="#projects" data-nav="projects">Projects</a><br>• <a href="#gallery" data-nav="gallery">Gallery</a><br>• <a href="#social" data-nav="social">Social Hub</a><br>• <a href="#identity" data-nav="identity">Digital Identity</a><br>• <a href="#contact" data-nav="contact">Contact</a><br><br>Tip: press <b>Ctrl+K</b> to search anything.`;

  if (has("download", "share"))
    return `You can download his <a href="#identity" data-nav="identity">digital card</a>, share the profile, or copy the website link from the Digital Identity section. There's also a "Share This Website" link in the footer.`;

  if (has("achievement", "award", "certificate"))
    return DATA.achievements.length
      ? `Achievements: <b>${esc(DATA.achievements.map(a => a.title).join(", "))}</b>`
      : `No achievements have been published yet — Aditya only lists real ones. They'll show up in <a href="#skills" data-nav="skills">Skills &amp; Achievements</a>.`;

  if (has("thanks", "thank you", "cool", "nice", "awesome"))
    return `Thank you! 😊 Feel free to explore — press <b>Ctrl+K</b> anytime to jump anywhere, or open the <a href="#contact" data-nav="contact">contact form</a> to say hello.`;

  // fuzzy: find best matching knowledge
  const kb = [
    { words: ["about", "bio", "intro", "who"], nav: "about", text: "About section" },
    { words: ["skill", "learn"], nav: "skills", text: "Skills section" },
    { words: ["student", "study tips", "exam", "resources", "study smarter"], nav: "students", text: "For Students toolkit" },
    { words: ["countdown", "timetable", "class schedule", "exam date", "when is exam"], nav: "projects", text: "Exam countdown & class timetable" },
    { words: ["portfolio", "gallery of work"], nav: "portfolio", text: "Portfolio" },
    { words: ["project", "code", "build"], nav: "projects", text: "Projects section" },
    { words: ["photo", "picture", "image"], nav: "gallery", text: "Gallery" },
    { words: ["social", "follow", "link"], nav: "social", text: "Social Hub" },
    { words: ["card", "qr", "identity"], nav: "identity", text: "Digital Identity" },
    { words: ["contact", "email", "message"], nav: "contact", text: "Contact section" }
  ];
  const hit = kb.find(k => k.words.some(w => q.includes(w)));
  if (hit) return `That sounds like the <a href="#${hit.nav}" data-nav="${hit.nav}">${hit.text}</a> — let's go there! You can also press <b>Ctrl+K</b> to search the whole site.`;

  return `I'm not sure about that one yet 🤔 Try asking about <b>skills</b>, <b>projects</b>, <b>gallery</b>, <b>social links</b>, <b>contact</b> or how to <b>navigate</b> the site.`;
}
function aiSend(text) {
  const t = (text || "").trim(); if (!t) return;
  aiPush("user", esc(t));
  const typing = aiTyping();
  setTimeout(() => {
    typing.remove();
    const answer = aiAnswer(t);
    const el = aiPush("bot", answer);
    el.querySelectorAll("a[data-nav]").forEach(a => a.addEventListener("click", ev => { ev.preventDefault(); closeAI(); scrollToId(a.dataset.nav); }));
  }, 500 + Math.random() * 500);
}
$("#ai-form").addEventListener("submit", e => { e.preventDefault(); const v = $("#ai-text").value; $("#ai-text").value = ""; aiSend(v); });

/* ==========================================================================
   13. CONTACT FORM (validation + honeypot + rate limit)
   ========================================================================== */
const contactForm = $("#contact-form");
const formOpenedAt = Date.now();
function setErr(id, msg) {
  const input = $("#" + id); if (!input) return;
  const small = $(`.field-err[data-for="${id}"]`);
  input.closest(".form-group").classList.toggle("invalid", !!msg);
  if (small) small.textContent = msg || "";
}
function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
function validPhone(v) { return /^[+\d][\d\s\-()]{5,19}$/.test(v); }

/* ==========================================================================
   13b. EMAIL DELIVERY — EmailJS sends every message straight to your inbox.
   Only the *public* frontend key is ever used here (EmailJS's design), never
   a secret. The owner pastes their keys in Admin → Settings → Email delivery;
   they are stored in localStorage only, never committed to these files.
   ========================================================================== */
const EMAILJS_DEFAULTS = {
  publicKey: "", serviceId: "", templateId: "", confirmTemplateId: "",
  toEmail: "aadityapalibogati@gmail.com"
};
function emailjsCfg() {
  return Object.assign({}, EMAILJS_DEFAULTS, (DATA.site && DATA.site.emailjs) || {});
}
function emailjsReady() {
  const c = emailjsCfg();
  return !!(c.publicKey && c.serviceId && c.templateId);
}
let emailjsLoading = null;
function loadEmailJS() {
  if (window.emailjs) return Promise.resolve(window.emailjs);
  if (emailjsLoading) return emailjsLoading;
  emailjsLoading = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    s.onload = () => resolve(window.emailjs || null);
    s.onerror = () => { emailjsLoading = null; reject(new Error("sdk-load-failed")); };
    document.head.appendChild(s);
  });
  return emailjsLoading;
}
function prettyWhen(d) {
  try {
    return new Date(d).toLocaleString(undefined, { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch (e) { return new Date(d).toISOString(); }
}
async function sendContactEmail(msg) {
  const cfg = emailjsCfg();
  if (!cfg.publicKey || !cfg.serviceId || !cfg.templateId) {
    const err = new Error("Email delivery not configured");
    err.code = "NOT_CONFIGURED";
    throw err;
  }
  const sdk = await loadEmailJS();
  if (!sdk || typeof sdk.send !== "function") throw new Error("sdk-unavailable");
  const params = {
    to_email: cfg.toEmail || EMAILJS_DEFAULTS.toEmail,
    title: "New Message Received From Your Website",
    from_name: msg.name,
    from_email: msg.email,
    visitor_email: msg.email,
    phone: msg.phone || "Not provided",
    subject: msg.subject,
    message: msg.message,
    submitted_at: prettyWhen(msg.date || Date.now()),
    reply_to: msg.email,
    site_name: "Aditya Pali Bogati — My Digital World",
    site_url: location.href.split("#")[0]
  };
  const opts = { publicKey: cfg.publicKey };
  await sdk.send(cfg.serviceId, cfg.templateId, params, opts);
  // Optional: automatic confirmation email to the visitor
  if (cfg.confirmTemplateId) {
    try {
      await sdk.send(cfg.serviceId, cfg.confirmTemplateId, Object.assign({}, params, { to_email: msg.email }), opts);
    } catch (e) { /* confirmation is a nice-to-have; never fails the main send */ }
  }
  return true;
}
function mailtoFallback(msg) {
  const body = `Name: ${msg.name}\nEmail: ${msg.email}\nPhone: ${msg.phone || "-"}\nSubject: ${msg.subject}\n\n${msg.message}`;
  return `mailto:${EMAILJS_DEFAULTS.toEmail}?subject=${encodeURIComponent("New Message Received From Your Website — " + msg.subject)}&body=${encodeURIComponent(body)}`;
}

contactForm.addEventListener("submit", async e => {
  e.preventDefault();
  const name = $("#cf-name").value.trim(), email = $("#cf-email").value.trim(),
        phone = $("#cf-phone").value.trim(), subject = $("#cf-subject").value.trim(),
        message = $("#cf-message").value.trim();
  let ok = true;
  setErr("cf-name", name.length < 2 ? "Please enter your name (min 2 characters)." : "");
  if (name.length < 2) ok = false;
  setErr("cf-email", !validEmail(email) ? "Please enter a valid email address." : "");
  if (!validEmail(email)) ok = false;
  setErr("cf-phone", phone && !validPhone(phone) ? "Enter a valid phone number (digits, +, −, spaces) or leave it empty." : "");
  if (phone && !validPhone(phone)) ok = false;
  setErr("cf-subject", subject.length < 3 ? "Please add a subject (min 3 characters)." : "");
  if (subject.length < 3) ok = false;
  setErr("cf-message", message.length < 10 ? "Please write at least 10 characters." : "");
  if (message.length < 10) ok = false;
  if (!ok) { $("#form-status").textContent = "Please fix the highlighted fields."; $("#form-status").className = "form-status error"; return; }

  // spam protection: honeypot (hidden field only bots fill)
  if ($("#website-field").value) { $("#form-status").textContent = "Thank you! Your message was received."; $("#form-status").className = "form-status success"; contactForm.reset(); return; }
  // spam protection: too-fast submission
  if (Date.now() - formOpenedAt < 2500) { $("#form-status").textContent = "Please take a moment and try again."; $("#form-status").className = "form-status error"; return; }
  // spam protection: rate limit (3 per 10 minutes)
  let rate = []; try { rate = JSON.parse(localStorage.getItem(RATE_KEY) || "[]"); } catch (err) {}
  rate = rate.filter(t => Date.now() - t < 10 * 60 * 1000);
  if (rate.length >= 3) { $("#form-status").textContent = "Too many messages sent recently — please try again in a few minutes."; $("#form-status").className = "form-status error"; return; }
  rate.push(Date.now()); localStorage.setItem(RATE_KEY, JSON.stringify(rate));

  const record = { id: uid(), name, email, phone, subject, message, date: new Date().toISOString(), read: false };
  DATA.messages.unshift(record);
  saveData();

  const status = $("#form-status"), btn = $("#cf-submit");
  const prevLabel = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Sending…";
  status.className = "form-status";
  status.textContent = "Sending your message…";

  try {
    await sendContactEmail(record);
    status.textContent = "Thank you for contacting me! Your message has been sent successfully.";
    status.className = "form-status success";
    toast("Message sent", "Your message has reached Aditya's inbox.", "success");
    contactForm.reset();
    trackEvent("contact_form_submit");
    trackEvent("contact_email_sent");
  } catch (err) {
    status.className = "form-status error";
    if (err && err.code === "NOT_CONFIGURED") {
      status.innerHTML = `Your message has been saved. Automatic email delivery isn't switched on yet — the owner can enable it in <b>Admin → Settings</b>, or you can <a href="${mailtoFallback(record)}">send it by email instead</a>.`;
      toast("Saved — email not configured yet", "Owner: add your EmailJS keys in Admin → Settings → Email delivery.", "info", 5000);
    } else {
      status.innerHTML = `Your message is saved, but the email service couldn't be reached. You can <a href="${mailtoFallback(record)}">send it by email instead</a>.`;
      toast("Delivery failed", "Message saved — please retry or use the email link.", "error", 4200);
    }
    trackEvent("contact_form_submit");
  } finally {
    btn.disabled = false;
    btn.textContent = prevLabel;
  }
});

/* ==========================================================================
   14. WHATSAPP FLOAT
   ========================================================================== */
$("#wa-float").addEventListener("click", e => {
  const p = DATA.profile;
  if (p.whatsapp) {
    e.preventDefault();
    window.open(`https://wa.me/${p.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(p.whatsappMessage || "Hello!")}`, "_blank", "noopener");
    trackEvent("whatsapp_click");
  } else {
    e.preventDefault();
    toast("WhatsApp not configured", "The number is kept private until it's added in the admin dashboard.", "info");
    scrollToId("contact");
  }
});

/* ==========================================================================
   15. SHARE / COPY / DIGITAL CARD
   ========================================================================== */
function copyText(text, label) {
  const done = () => toast(label || "Copied", text.length > 60 ? text.slice(0, 57) + "…" : text, "success", 2600);
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  else fallbackCopy(text, done);
}
function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); cb(); } catch (e) { toast("Copy failed", "Please copy manually.", "error"); }
  ta.remove();
}
$("#copy-site-btn").addEventListener("click", () => copyText(DATA.profile.website || location.href.split("#")[0], "Website link copied"));

$("#share-profile-btn").addEventListener("click", async () => {
  const p = DATA.profile;
  const data = { title: p.fullName, text: `${p.fullName} — ${p.tagline}`, url: p.website || location.href.split("#")[0] };
  if (navigator.share) { try { await navigator.share(data); trackEvent("share"); } catch (e) {} }
  else copyText(data.url, "Profile link copied — share it anywhere!");
});
$("#footer-share").addEventListener("click", e => { e.preventDefault(); $("#share-profile-btn").click(); });

$("#download-card-btn").addEventListener("click", async () => {
  const card = $("#id-card");
  if (window.html2canvas) {
    toast("Rendering card", "Preparing your downloadable image…", "info", 2200);
    try {
      const canvas = await html2canvas(card, { backgroundColor: "#0d1430", scale: 2, useCORS: true });
      const a = document.createElement("a");
      a.download = `${DATA.profile.fullName.replace(/\s+/g, "-")}-digital-card.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      toast("Downloaded", "Digital card saved as PNG.", "success");
      trackEvent("card_download");
      return;
    } catch (e) {}
  }
  toast("Unavailable offline", "Card rendering needs the internet connection for the first load. Try again.", "error");
});

/* QR codes */
function renderQRs() {
  try {
    const url = DATA.profile.website || location.href.split("#")[0];
    ["#id-qr-mini", "#id-qr-lg"].forEach(sel => {
      const el = $(sel); if (!el) return;
      el.innerHTML = "";
      if (window.QRCode) {
        new QRCode(el, { text: url, width: sel === "#id-qr-lg" ? 152 : 62, height: sel === "#id-qr-lg" ? 152 : 62, correctLevel: QRCode.CorrectLevel.M });
      } else {
        el.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}" alt="QR code to this website">`;
      }
    });
  } catch (e) { console.warn("QR render skipped:", e); }
}
$("#download-qr-btn").addEventListener("click", () => {
  const url = DATA.profile.website || location.href.split("#")[0];
  const canvas = $("#id-qr-lg canvas"), img = $("#id-qr-lg img");
  if (canvas) {
    const a = document.createElement("a");
    a.download = "aditya-digital-world-qr.png";
    a.href = canvas.toDataURL("image/png"); a.click();
    toast("QR downloaded", "Save it, print it, share it!", "success");
  } else if (img) {
    window.open(img.src, "_blank", "noopener");
    toast("QR opened", "Right-click the image and choose 'Save image as…'.", "info");
  } else {
    window.open(`https://api.qrserver.com/v1/create-qr-code/?size=600x600&data=${encodeURIComponent(url)}`, "_blank", "noopener");
  }
});
window.addEventListener("load", () => setTimeout(renderQRs, 400));

/* ==========================================================================
   16. CLOCK / DATE / COUNTERS / REVEALS
   ========================================================================== */
function tickClock() {
  const now = new Date();
  $("#live-clock").textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  $("#live-date").textContent = now.toLocaleDateString([], { weekday: "short", year: "numeric", month: "short", day: "numeric" });
}
setInterval(tickClock, 1000); tickClock();
$("#current-year").textContent = new Date().getFullYear();

const revealObs = new IntersectionObserver(entries => {
  const entering = entries.filter(e => e.isIntersecting);
  entering.forEach((e, i) => {
    const el = e.target;
    if (!reduceMotion) {
      // choreography: stagger everything entering in the same batch
      const delay = Math.min(i * 90, 540);
      el.style.transitionDelay = delay + "ms";
      setTimeout(() => { el.style.transitionDelay = ""; }, delay + 950);
    }
    el.classList.add("show");
    revealObs.unobserve(el);
  });
}, { threshold: 0.12 });
function observeReveals() { $$(".reveal:not(.show)").forEach(el => revealObs.observe(el)); }

/* ==========================================================================
   17. PARTICLES / CURSOR / TILT
   ========================================================================== */
function initParticles() {
  if (reduceMotion) return;
  const canvas = $("#hero-particles"), ctx = canvas.getContext("2d");
  let w, h, dots = [];
  function resize() {
    w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight;
    const n = Math.min(70, Math.floor(w / 22));
    dots = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.6
    }));
  }
  function loop() {
    ctx.clearRect(0, 0, w, h);
    dots.forEach(d => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > w) d.vx *= -1;
      if (d.y < 0 || d.y > h) d.vy *= -1;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7);
      ctx.fillStyle = "rgba(120,160,255,0.5)"; ctx.fill();
    });
    for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
      const a = dots[i], b = dots[j], dx = a.x - b.x, dy = a.y - b.y, dist = Math.hypot(dx, dy);
      if (dist < 120) {
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(120,160,255,${0.16 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.7; ctx.stroke();
      }
    }
    requestAnimationFrame(loop);
  }
  resize(); window.addEventListener("resize", resize); loop();
}
function initCursor() {
  if (!window.matchMedia("(pointer: fine)").matches || reduceMotion) return;
  const dot = $("#cursor-dot"), ring = $("#cursor-ring");
  document.body.classList.add("cursor-on");
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener("mousemove", e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx - 3.5}px, ${my - 3.5}px)`;
  });
  (function follow() {
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx - 17}px, ${ry - 17}px)`;
    requestAnimationFrame(follow);
  })();
  document.addEventListener("mouseover", e => {
    ring.classList.toggle("hovering", !!e.target.closest("a, button, input, textarea, .g-item, .pf-item"));
  });
}
function initTilt() {
  const frame = $("#photo-frame"); if (!frame || reduceMotion) return;
  const visual = frame.closest(".hero-visual");
  visual.addEventListener("mousemove", e => {
    const r = visual.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    frame.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
  });
  visual.addEventListener("mouseleave", () => { frame.style.transform = ""; });
}
function initOrbParallax() {
  if (reduceMotion) return;
  const orbs = $$(".hero-orbs .orb");
  document.addEventListener("mousemove", e => {
    const x = (e.clientX / innerWidth - 0.5), y = (e.clientY / innerHeight - 0.5);
    orbs.forEach((o, i) => {
      const depth = (i + 1) * 9;
      o.style.marginLeft = `${x * depth}px`;
      o.style.marginTop = `${y * depth}px`;
    });
  });
}

/* ==========================================================================
   18. BACKGROUND MUSIC (WebAudio ambient pad — no audio files needed)
   ========================================================================== */
let audioCtx = null, musicNodes = [], musicOn = false;
function startMusic() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const master = audioCtx.createGain();
    master.gain.value = 0.0;
    master.connect(audioCtx.destination);
    const freqs = [130.81, 164.81, 196.00, 246.94]; // C3 E3 G3 B3 — soft pad
    freqs.forEach((f, i) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = i % 2 ? "sine" : "triangle";
      osc.frequency.value = f;
      g.gain.value = 0.05 / (i + 1);
      const lfo = audioCtx.createOscillator();
      const lfoG = audioCtx.createGain();
      lfo.frequency.value = 0.06 + i * 0.03;
      lfoG.gain.value = 0.02;
      lfo.connect(lfoG); lfoG.connect(g.gain);
      osc.connect(g); g.connect(master);
      osc.start(); lfo.start();
      musicNodes.push(osc, lfo);
    });
    master.gain.linearRampToValueAtTime(0.5, audioCtx.currentTime + 2);
    musicNodes.push(master);
    musicOn = true;
    $("#music-btn").classList.add("playing");
    const amb = $("#mh-ambient"); if (amb) amb.classList.add("active");
    toast("Music on", "Ambient background pad playing.", "success", 2600);
  } catch (e) { toast("Audio unavailable", "Your browser blocked audio playback.", "error"); }
}
function stopMusic(silent) {
  musicNodes.forEach(n => { try { n.stop ? n.stop() : n.disconnect(); } catch (e) {} });
  musicNodes = []; musicOn = false;
  $("#music-btn").classList.remove("playing");
  const amb = $("#mh-ambient"); if (amb) amb.classList.remove("active");
  if (!silent) toast("Music off", "Ambient pad stopped.", "info", 2200);
}
$("#music-btn").addEventListener("click", () => { openModal("#music-modal"); mhOpen(); });

/* ==========================================================================
   18b. MUSIC HUB — thousands of free tracks (iTunes previews + Internet Archive)
   ========================================================================== */
const MH = {
  queue: [], pool: [], shown: 60, index: -1, playingKey: null, statusText: "",
  pane: "discover", loaded: false, loading: false, built: false, tradLoaded: false,
  favs: [], vol: 0.8, listening: false, rec: null, errs: 0, micTimer: null
};
const MH_GENRES = [
  ["Trending", "top hits"], ["Pop", "pop"], ["Rock", "rock"], ["Hip-Hop", "hip hop"],
  ["R&B", "r and b"], ["Dance", "dance"], ["Country", "country"], ["Jazz", "jazz"],
  ["Classical", "classical"], ["Latin", "latin"], ["Reggae", "reggae"], ["K-Pop", "k pop"],
  ["Bollywood", "bollywood"], ["Folk", "folk music"], ["Indie", "indie"], ["Metal", "metal"],
  ["Ambient", "ambient music"], ["World", "world music"]
];
const MH_TRAD_CATS = [
  ["Nepali Folk", "nepali folk songs"],
  ["Nepali Traditional", "nepali traditional music"],
  ["Dohori & Geet", "dohori nepali song"],
  ["Indian Classical", "indian classical music"],
  ["Himalayan / Tibetan", "tibetan music"],
  ["Devotional Bhajan", "bhajan songs"],
  ["World Folk", "world folk music"],
  ["Traditional Instrumental", "traditional instrumental music"]
];
const MH_TRAD_SONGS = ["Resham Firiri", "Phool Ko Aankhama", "Kumari", "Jhyaure Geet",
  "Dohori Geet", "Sindoor", "Raghupati Raghav", "Vaishnav Jan To", "Bhajan", "Raag Bhairavi"];

const $mh = id => document.getElementById(id);
function mhTime(s) {
  s = Math.max(0, Math.round(s || 0));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
function mhPrefsSave() {
  try { localStorage.setItem(MUSIC_KEY, JSON.stringify({ favs: MH.favs, vol: MH.vol })); } catch (e) {}
}
function mhPrefsLoad() {
  try {
    const d = JSON.parse(localStorage.getItem(MUSIC_KEY) || "null");
    if (d) {
      MH.favs = Array.isArray(d.favs) ? d.favs : [];
      if (typeof d.vol === "number" && d.vol >= 0 && d.vol <= 1) MH.vol = d.vol;
    }
  } catch (e) {}
}
function mhArt(u) { return String(u || "").replace("100x100bb", "300x300bb"); }
function mhStatus(t) { const el = $mh("mh-status"); if (el) { el.hidden = false; el.textContent = t; } }
function mhDedupe(list) {
  const seen = new Set();
  return list.filter(t => { if (!t || !t.key || seen.has(t.key)) return false; seen.add(t.key); return true; });
}
function mhLen(str) {
  if (!str) return 0;
  const s = String(str);
  if (s.indexOf(":") > -1) {
    const p = s.split(":").map(Number);
    if (p.some(isNaN)) return 0;
    return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
  }
  const n = parseFloat(s);
  if (isNaN(n)) return 0;
  return n > 100000 ? Math.round(n / 1000) : Math.round(n);
}

/* ---- sources ---- */
async function mhItunes(q, limit) {
  try {
    const r = await fetch("https://itunes.apple.com/search?term=" + encodeURIComponent(q) +
      "&media=music&entity=song&limit=" + (limit || 60));
    if (!r.ok) return [];
    const j = await r.json();
    return (j.results || []).filter(x => x.previewUrl).map(x => ({
      key: "it_" + x.trackId,
      title: x.trackName || "Unknown title",
      artist: x.artistName || "Unknown artist",
      art: mhArt(x.artworkUrl100),
      src: x.previewUrl,
      dur: Math.round((x.trackTimeMillis || 0) / 1000),
      source: "Preview"
    }));
  } catch (e) { return []; }
}
async function mhArchive(q, rows) {
  try {
    const u = "https://archive.org/advancedsearch.php?q=" + encodeURIComponent(q) +
      "&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=creator&rows=" + (rows || 40) + "&page=1&output=json";
    const r = await fetch(u);
    if (!r.ok) return [];
    const j = await r.json();
    const docs = (j.response && j.response.docs) || [];
    return docs.filter(d => d.identifier).map(d => ({
      key: "ia_" + d.identifier,
      title: Array.isArray(d.title) ? d.title[0] : (d.title || "Untitled recording"),
      artist: Array.isArray(d.creator) ? d.creator.join(", ") : (d.creator || "Internet Archive"),
      art: "https://archive.org/services/img/" + d.identifier,
      src: "", dur: 0, source: "Full track",
      identifier: d.identifier
    }));
  } catch (e) { return []; }
}
async function mhResolveArchive(t) {
  try {
    const r = await fetch("https://archive.org/metadata/" + t.identifier);
    const j = await r.json();
    const files = (j.files || []).filter(f => /\.(mp3|ogg|m4a)$/i.test(f.name || ""));
    if (!files.length) return "";
    const pick = files.find(f => /mp3/i.test(f.name) && !/vbr/i.test(f.name)) ||
                 files.find(f => /mp3/i.test(f.name)) || files[0];
    if (!t.dur) t.dur = mhLen(pick.length);
    return "https://archive.org/download/" + t.identifier + "/" + encodeURI(pick.name);
  } catch (e) { return ""; }
}

/* ---- rendering ---- */
function mhRender(list, statusText, resetShown) {
  if (resetShown) MH.shown = 60;
  MH.queue = list;
  MH.statusText = statusText || (list.length + " tracks");
  const ul = $mh("mh-list");
  if (!ul) return;
  ul.innerHTML = "";
  $mh("mh-more").hidden = list.length <= MH.shown;
  if (!list.length) { mhStatus(MH.statusText); return; }
  mhStatus(MH.statusText + " · " + list.length + " total");
  const frag = document.createDocumentFragment();
  list.slice(0, MH.shown).forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "mh-item" + (t.key === MH.playingKey ? " active" : "");
    const thumb = t.art
      ? `<img class="mh-thumb" src="${esc(t.art)}" alt="" loading="lazy" onerror="this.style.opacity=0">`
      : `<span class="mh-thumb mh-thumb--ph">♪</span>`;
    li.innerHTML = `<span class="mh-num">${i + 1}</span>${thumb}
      <span class="mh-info"><b>${esc(t.title)}</b><i>${esc(t.artist)}</i></span>
      <span class="mh-src${t.source === "Full track" ? " full" : ""}">${esc(t.source)}</span>
      <span class="mh-len">${t.dur ? mhTime(t.dur) : "–"}</span>
      <span class="mh-playhint">▶</span>`;
    li.addEventListener("click", () => mhPlay(i));
    frag.appendChild(li);
  });
  ul.appendChild(frag);
}
function mhHighlight() {
  $$("#mh-list .mh-item").forEach((el, i) =>
    el.classList.toggle("active", !!MH.queue[i] && MH.queue[i].key === MH.playingKey));
}

/* ---- player ---- */
function mhShowMeta(t) {
  $mh("mh-title").textContent = t.title;
  $mh("mh-artist").textContent = t.artist;
  const art = $mh("mh-art");
  if (t.art) { art.src = t.art; art.hidden = false; } else { art.hidden = true; }
  $mh("mh-dur").textContent = t.dur ? mhTime(t.dur) : "--:--";
  $mh("mh-cur").textContent = "0:00";
  mhFavSync();
}
async function mhPlay(i) {
  if (i < 0 || i >= MH.queue.length) return;
  const t = MH.queue[i];
  MH.index = i;
  MH.playingKey = t.key;
  MH.errs = 0;
  if (musicOn) stopMusic(true);
  mhShowMeta(t);
  let url = t.src;
  if (!url && t.identifier) {
    $mh("mh-artist").textContent = "Loading full track from the Internet Archive…";
    url = await mhResolveArchive(t);
    if (!url) {
      MH.playingKey = null;
      mhShowMeta(t);
      toast("Stream unavailable", "This recording can't be streamed right now — try another.", "error");
      mhHighlight();
      return;
    }
    t.src = url;
    if (t.dur) $mh("mh-dur").textContent = mhTime(t.dur);
  }
  if (!url) { toast("No audio source", "No playable file for this track.", "error"); return; }
  const a = $mh("mh-audio");
  a.src = url;
  a.volume = MH.vol;
  mhHighlight();
  try { await a.play(); } catch (e) { mhStatus("Press ▶ to start playback."); }
}
function mhToggle() {
  const a = $mh("mh-audio");
  if (!a.src) {
    if (MH.queue.length) mhPlay(MH.index >= 0 ? MH.index : 0);
    else toast("Pick a track", "Choose a song from the list first.", "info");
    return;
  }
  if (a.paused) a.play().catch(() => {}); else a.pause();
}
function mhNext() {
  if (MH.queue.length) mhPlay((Math.max(MH.index, 0) + 1) % MH.queue.length);
}
function mhPrev() {
  if (MH.queue.length) mhPlay(MH.index <= 0 ? MH.queue.length - 1 : MH.index - 1);
}

/* ---- favorites ---- */
function mhFavCount() { const el = $mh("mh-fav-count"); if (el) el.textContent = MH.favs.length; }
function mhFavSync() {
  const btn = $mh("mh-fav");
  if (!btn) return;
  const t = MH.queue[MH.index];
  const on = !!(t && MH.favs.some(f => f.key === t.key));
  btn.textContent = on ? "♥" : "♡";
  btn.classList.toggle("on", on);
}
function mhFavToggle() {
  const t = MH.queue[MH.index];
  if (!t) { toast("Nothing playing", "Play a track first, then tap ♡.", "info"); return; }
  const i = MH.favs.findIndex(f => f.key === t.key);
  if (i >= 0) { MH.favs.splice(i, 1); toast("Removed from favorites", t.title, "info", 2000); }
  else { MH.favs.push(t); toast("Added to favorites", t.title, "success", 2000); }
  mhFavCount(); mhFavSync(); mhPrefsSave();
  if (MH.pane === "favorites") mhShowFavorites();
}
function mhShowFavorites() {
  mhRender(MH.favs.slice(), MH.favs.length
    ? "Your favorites"
    : "No favorites yet — play a track and tap ♡ to keep it here.");
}

/* ---- loaders ---- */
async function mhLoadDiscover() {
  if (MH.loaded) { mhRender(MH.pool, "The library", true); return; }
  if (MH.loading) return;
  MH.loading = true;
  mhStatus("Loading thousands of tracks — first visit only…");
  $mh("mh-more").hidden = true;
  const results = await Promise.all(MH_GENRES.map(g => mhItunes(g[1], 100)));
  MH.loading = false;
  MH.pool = mhDedupe([].concat.apply([], results));
  MH.loaded = true;
  try { sessionStorage.setItem("apb:music_cache", JSON.stringify({ t: Date.now(), pool: MH.pool })); } catch (e) {}
  const c = $mh("mh-count");
  if (c) c.textContent = MH.pool.length ? MH.pool.length.toLocaleString() : "1,000+";
  if (!MH.pool.length) { mhRender([], "Couldn't reach the music sources — check your internet connection and reopen the hub."); return; }
  mhRender(MH.pool, "Tap any song to play", true);
}
async function mhLoadQuery(q, archiveFirst, label) {
  mhStatus("Loading “" + q + "”…");
  $mh("mh-more").hidden = true;
  const results = await Promise.all([mhArchive(q, 40), mhItunes(q, 40)]);
  const ia = results[0], it = results[1];
  const list = mhDedupe(archiveFirst ? ia.concat(it) : it.concat(ia));
  if (!list.length) { mhRender([], "No free tracks found for “" + q + "” — try another search."); return; }
  mhRender(list, (label || "Results") + " for “" + q + "”", true);
}
async function mhSearch(q) {
  q = String(q || "").trim();
  if (!q) return;
  await mhLoadQuery(q, false, "Results");
}

/* ---- chips & tabs ---- */
function mhMarkChip(container, btn) {
  $$("#" + container + " .mh-chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
}
function mhBuildChips() {
  if (MH.built) return;
  MH.built = true;
  const g = $mh("mh-genres");
  MH_GENRES.forEach(([label, q]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mh-chip" + (q === "top hits" ? " active" : "");
    b.textContent = label;
    b.addEventListener("click", async () => {
      mhMarkChip("mh-genres", b);
      mhStatus("Loading " + label + "…");
      const list = mhDedupe(await mhItunes(q, 100));
      if (!list.length) { mhRender([], "Couldn't load " + label + " — check your connection."); return; }
      mhRender(list, label, true);
    });
    g.appendChild(b);
  });
  const c = $mh("mh-trad-cats");
  MH_TRAD_CATS.forEach(([label, q], idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mh-chip" + (idx === 0 ? " active" : "");
    b.textContent = label;
    b.addEventListener("click", () => { mhMarkChip("mh-trad-cats", b); mhLoadQuery(q, true, label); });
    c.appendChild(b);
  });
  const s = $mh("mh-trad-songs");
  MH_TRAD_SONGS.forEach(name => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mh-chip";
    b.textContent = name;
    b.addEventListener("click", () => { mhMarkChip("mh-trad-songs", b); mhLoadQuery(name, true, "Song"); });
    s.appendChild(b);
  });
}

/* ---- voice search ---- */
function mhVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    toast("Voice search unavailable", "Your browser doesn't support speech recognition — try Chrome or Edge, or just type.", "info", 4200);
    return;
  }
  if (MH.listening) { try { MH.rec.stop(); } catch (e) {} return; }
  try {
    const rec = new SR();
    MH.rec = rec;
    rec.lang = (localStorage.getItem(LANG_KEY) === "np") ? "ne-NP" : "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => {
      MH.listening = true;
      $mh("mh-mic").classList.add("listening");
      $mh("mh-listening").hidden = false;
    };
    rec.onend = () => {
      MH.listening = false;
      $mh("mh-mic").classList.remove("listening");
      $mh("mh-listening").hidden = true;
    };
    rec.onerror = e => {
      const msg = e && e.error === "not-allowed"
        ? "Microphone permission was denied."
        : "Couldn't hear that — please try again.";
      toast("Voice search", msg, "error");
    };
    rec.onresult = e => {
      const said = e && e.results && e.results[0] && e.results[0][0]
        ? e.results[0][0].transcript : "";
      if (!said) return;
      $mh("mh-q").value = said;
      mhSearch(said);
    };
    rec.start();
    // If the permission prompt hangs (or nothing happens), give feedback anyway
    clearTimeout(MH.micTimer);
    MH.micTimer = setTimeout(() => {
      if (!MH.listening) {
        toast("Voice search", "Waiting for microphone permission — allow it in your browser, or just type your search.", "info", 5000);
      }
    }, 5000);
  } catch (e) {
    toast("Voice search unavailable", "Speech recognition failed to start.", "info");
  }
}

/* ---- open ---- */
function mhOpen() {
  try {
    mhPrefsLoad();
    const v = $mh("mh-vol"); if (v) v.value = MH.vol;
    const a = $mh("mh-audio"); if (a && !a.src) a.volume = MH.vol;
    mhFavCount(); mhFavSync();
    mhBuildChips();
    mhInitPlayer();
    if (!MH.queue.length && !MH.loading) mhLoadDiscover();
    setTimeout(() => { const q = $mh("mh-q"); if (q) q.focus(); }, 320);
  } catch (e) { console.warn("Music hub:", e); }
}

/* ---- wiring ---- */
function mhInitPlayer() {
  const a = $mh("mh-audio");
  if (!a || a.dataset.bound) return;
  a.dataset.bound = "1";
  a.volume = MH.vol;
  $mh("mh-play").addEventListener("click", mhToggle);
  $mh("mh-next").addEventListener("click", mhNext);
  $mh("mh-prev").addEventListener("click", mhPrev);
  $mh("mh-fav").addEventListener("click", mhFavToggle);
  $mh("mh-vol").addEventListener("input", e => {
    MH.vol = parseFloat(e.target.value);
    a.volume = MH.vol;
    mhPrefsSave();
  });
  $mh("mh-seek").addEventListener("input", e => {
    if (a.duration) a.currentTime = (parseInt(e.target.value, 10) / 1000) * a.duration;
  });
  a.addEventListener("timeupdate", () => {
    const d = a.duration || 0;
    $mh("mh-seek").value = d ? Math.round((a.currentTime / d) * 1000) : 0;
    $mh("mh-cur").textContent = mhTime(a.currentTime);
  });
  a.addEventListener("loadedmetadata", () => {
    if (a.duration && isFinite(a.duration)) $mh("mh-dur").textContent = mhTime(a.duration);
  });
  a.addEventListener("play", () => {
    $mh("mh-play").textContent = "⏸";
    $mh("mh-play").setAttribute("aria-label", "Pause");
    $("#music-btn").classList.add("playing");
    MH.errs = 0;
  });
  a.addEventListener("pause", () => {
    $mh("mh-play").textContent = "▶";
    $mh("mh-play").setAttribute("aria-label", "Play");
    if (!musicOn) $("#music-btn").classList.remove("playing");
  });
  a.addEventListener("ended", mhNext);
  a.addEventListener("error", () => {
    if (!a.src || !MH.playingKey) return;
    MH.errs++;
    if (MH.errs >= 3) {
      toast("Playback stopped", "Several streams failed — check your connection.", "error");
      return;
    }
    toast("Track skipped", "That stream couldn't load.", "error", 2200);
    mhNext();
  });

  $mh("mh-search-btn").addEventListener("click", () => mhSearch($mh("mh-q").value));
  $mh("mh-q").addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); mhSearch($mh("mh-q").value); }
  });
  $mh("mh-mic").addEventListener("click", mhVoice);
  $mh("mh-more").addEventListener("click", () => { MH.shown += 60; mhRender(MH.queue, MH.statusText); });
  $mh("mh-ambient").addEventListener("click", () => {
    if (musicOn) { stopMusic(); return; }
    if (!a.paused) a.pause();
    startMusic();
  });
  $$(".mh-tabs .mh-tab[data-mh]").forEach(btn => btn.addEventListener("click", () => {
    $$(".mh-tabs .mh-tab[data-mh]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    MH.pane = btn.dataset.mh;
    ["discover", "traditional", "favorites"].forEach(p => { $mh("mh-pane-" + p).hidden = p !== MH.pane; });
    if (MH.pane === "discover") {
      MH.loaded ? mhRender(MH.pool, "Tap any song to play", true) : mhLoadDiscover();
    } else if (MH.pane === "traditional") {
      if (!MH.tradLoaded) {
        MH.tradLoaded = true;
        mhLoadQuery(MH_TRAD_CATS[0][1], true, MH_TRAD_CATS[0][0]);
      }
    } else {
      mhShowFavorites();
    }
  }));
}

(function initMusicHub() {
  try {
    mhPrefsLoad();
    const cached = JSON.parse(sessionStorage.getItem("apb:music_cache") || "null");
    if (cached && Array.isArray(cached.pool) && cached.pool.length && Date.now() - cached.t < 864e5) {
      MH.pool = cached.pool;
      MH.loaded = true;
      const c = $mh("mh-count");
      if (c) c.textContent = MH.pool.length.toLocaleString();
    }
    mhInitPlayer();
  } catch (e) { console.warn("Music hub init:", e); }
})();

/* ==========================================================================
   19. ANALYTICS (local, privacy-friendly — no third parties)
   ========================================================================== */
function loadAnalytics() {
  try { return JSON.parse(localStorage.getItem(ANALYTICS_KEY)) || null; } catch (e) { return null; }
}
function saveAnalytics(a) { try { localStorage.setItem(ANALYTICS_KEY, JSON.stringify(a)); } catch (e) {} }
function deviceType() {
  const w = innerWidth;
  return w < 768 ? "Mobile" : w < 1024 ? "Tablet" : "Desktop";
}
function trackInit() {
  let a = loadAnalytics() || { visits: 0, pageviews: 0, sections: {}, devices: {}, referrers: {}, events: {}, first: null, last: null, perf: null };
  a.visits += 1; a.pageviews += 1;
  a.first = a.first || new Date().toISOString();
  a.last = new Date().toISOString();
  a.devices[deviceType()] = (a.devices[deviceType()] || 0) + 1;
  const ref = document.referrer ? new URL(document.referrer).hostname : "Direct";
  a.referrers[ref] = (a.referrers[ref] || 0) + 1;
  window.addEventListener("load", () => {
    try {
      const nav = performance.getEntriesByType("navigation")[0];
      if (nav) a.perf = { loadMs: Math.round(nav.loadEventEnd || 0), domMs: Math.round(nav.domContentLoadedEventEnd || 0) };
    } catch (e) {}
    saveAnalytics(a);
  });
  window._apbAnalytics = a;
}
function trackSection(id) {
  const a = window._apbAnalytics; if (!a) return;
  a.sections[id] = (a.sections[id] || 0) + 1;
  saveAnalytics(a);
}
function trackEvent(name) {
  const a = window._apbAnalytics; if (!a) return;
  a.events[name] = (a.events[name] || 0) + 1;
  saveAnalytics(a);
}
trackInit();

/* ==========================================================================
   20. COOKIE CONSENT
   ========================================================================== */
if (!localStorage.getItem("apb:consent")) setTimeout(() => { $("#cookie-bar").hidden = false; }, 4500);
$("#cookie-accept").addEventListener("click", () => { localStorage.setItem("apb:consent", "accepted"); $("#cookie-bar").hidden = true; });
$("#cookie-decline").addEventListener("click", () => { localStorage.setItem("apb:consent", "dismissed"); $("#cookie-bar").hidden = true; });

/* ==========================================================================
   21. TYPING EFFECT / ENTRANCE SEQUENCE
   ========================================================================== */
function typeName() {
  const el = $("#typed-name");
  const name = el.dataset.name || DATA.profile.fullName;
  if (reduceMotion) { el.textContent = name; return; }
  let i = 0;
  (function type() {
    el.textContent = name.slice(0, ++i);
    if (i < name.length) setTimeout(type, 65);
  })();
}
const LOADER_MSGS = ["Preparing your experience…", "Loading portfolio…", "Arranging the gallery…", "Connecting my world…", "Almost ready…"];
function runLoader() {
  return new Promise(resolve => {
    const loader = $("#loader"), fill = $("#loader-bar-fill"), pct = $("#loader-percent"), msg = $("#loader-msg");
    let p = 0, mi = 0;
    const msgTimer = setInterval(() => { mi = (mi + 1) % LOADER_MSGS.length; msg.textContent = LOADER_MSGS[mi]; }, 700);
    const step = () => {
      p += Math.random() * 16 + 7;
      if (p >= 100) p = 100;
      fill.style.width = p + "%"; pct.textContent = Math.round(p) + "%";
      if (p < 100) setTimeout(step, 130 + Math.random() * 140);
      else {
        clearInterval(msgTimer);
        msg.textContent = "Welcome, Aditya's Digital World ✨";
        setTimeout(() => { loader.classList.add("done"); resolve(); }, 650);
      }
    };
    setTimeout(step, 300);
  });
}
let welcomeFinish = null;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function prettyName(email) {
  const base = String(email).split("@")[0].replace(/[._\-]+/g, " ").trim();
  return base.split(" ").filter(Boolean).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ") || "Friend";
}
function showWelcome() {
  return new Promise(resolve => {
    const w = $("#welcome");
    w.classList.remove("hide");
    w.hidden = false;
    requestAnimationFrame(() => w.classList.add("show"));
    welcomeFinish = (identity) => {
      const rec = Object.assign({ done: true, first: Date.now(), name: "", email: "", via: "guest" }, identity || {});
      try { localStorage.setItem(VISITOR_KEY, JSON.stringify(rec)); } catch (e) { /* private mode */ }
      if (rec.name) showVisitorChip(rec.name, rec.via);
      w.classList.add("hide");
      setTimeout(() => { w.hidden = true; resolve(); }, 700);
    };
    // Bind once so replaying the entrance never stacks duplicate listeners
    if (!w.dataset.bound) {
      w.dataset.bound = "1";
      $("#welcome-form").addEventListener("submit", e => {
        e.preventDefault();
        const input = $("#visitor-email"), err = $("#welcome-email-err");
        const email = (input.value || "").trim().toLowerCase();
        if (!EMAIL_RE.test(email)) {
          if (err) err.hidden = false;
          input.classList.add("input-err");
          input.focus();
          return;
        }
        if (err) err.hidden = true;
        input.classList.remove("input-err");
        welcomeFinish({ name: prettyName(email), email: email, via: "email" });
      });
      $("#fb-login").addEventListener("click", () => fbLogin());
      $("#welcome-skip").addEventListener("click", () => { if (welcomeFinish) welcomeFinish(null); });
    }
  });
}

/* ---- Facebook sign-in (client-side; needs an App ID from admin → Settings) ---- */
function loadFbSdk() {
  return new Promise((resolve, reject) => {
    if (window.FB && window.FB.api) return resolve();
    const s = document.createElement("script");
    s.src = "https://connect.facebook.net/en_US/sdk.js";
    s.async = true; s.defer = true;
    let settled = false;
    s.onload = () => { if (!settled) { settled = true; resolve(); } };
    s.onerror = () => { if (!settled) { settled = true; reject(new Error("sdk-blocked")); } };
    document.head.appendChild(s);
    setTimeout(() => { if (!settled) { settled = true; reject(new Error("sdk-timeout")); } }, 9000);
  });
}
function fbHint(msg) {
  const h = $("#fb-hint");
  if (h) { h.hidden = false; h.textContent = msg; }
}
function fbLogin() {
  try {
    const appId = String((DATA.site && DATA.site.fbAppId) || "").trim();
    if (!appId) {
      fbHint("Facebook sign-in isn't configured yet. Add your Facebook App ID in admin → Settings.");
      toast("Facebook not set up", "Add your Facebook App ID in the admin dashboard → Settings.", "info");
      return;
    }
    if (location.protocol === "file:") {
      fbHint("Facebook sign-in needs the site hosted on HTTPS, with your domain added in the Facebook app settings.");
      toast("Deployment needed", "Facebook login only works on a hosted HTTPS site.", "error");
      return;
    }
    const hint = $("#fb-hint");
    if (hint) hint.hidden = true;
    loadFbSdk().then(() => {
      window.FB.init({ appId: appId, cookie: true, xfbml: false, version: "v19.0", autoLogAppEvents: false });
      window.FB.login(resp => {
        if (!resp || !resp.authResponse) {
          toast("Facebook sign-in cancelled", "You can also enter with your email.", "info");
          return;
        }
        window.FB.api("/me", { fields: "name,email" }, prof => {
          if (welcomeFinish) welcomeFinish({
            name: (prof && prof.name) || "Friend",
            email: (prof && prof.email) || "",
            via: "facebook"
          });
        });
      }, { scope: "public_profile,email" });
    }).catch(() => {
      fbHint("Couldn't load Facebook (blocked or offline). Try entering with your email instead.");
      toast("Facebook unavailable", "The Facebook SDK could not load.", "error");
    });
  } catch (e) { console.warn("FB login error:", e); }
}
function showVisitorChip(name, via) {
  const chip = $("#visitor-chip");
  if (!chip) return;
  const label = name
    ? `✨ Welcome back, <b>${esc(name)}</b>!`
    : via === "facebook" ? "✨ Signed in with Facebook"
    : "✨ Visiting as a guest";
  chip.innerHTML = `${label}<button type="button" class="chip-x" aria-label="Log out" title="Log out">×</button>`;
  chip.hidden = false;
}
function restoreVisitor() {
  try {
    const v = JSON.parse(localStorage.getItem(VISITOR_KEY) || "null");
    if (v && (v.name || v.done)) showVisitorChip(v.name || "", v.via || "guest");
    return v;
  } catch (e) { return null; }
}

/* ==========================================================================
   22. EASTER EGGS
   ========================================================================== */
const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let konamiPos = 0, typedBuf = "";
document.addEventListener("keydown", e => {
  if (e.key === KONAMI[konamiPos]) {
    konamiPos++;
    if (konamiPos === KONAMI.length) {
      konamiPos = 0;
      document.body.classList.add("party");
      toast("🎉 Secret unlocked!", "You found the hidden party mode. Konami code champion!", "success", 5000);
      setTimeout(() => document.body.classList.remove("party"), 8000);
    }
  } else konamiPos = 0;

  if (e.key.length === 1) {
    typedBuf = (typedBuf + e.key.toLowerCase()).slice(-8);
    if (typedBuf.endsWith("aditya")) {
      typedBuf = "";
      toast("✦ You found me", "Thanks for typing my name — you're a true explorer!", "success", 5000);
    }
  }
});
let logoClicks = 0;
$("#nav-logo").addEventListener("click", e => {
  logoClicks++;
  setTimeout(() => { logoClicks = 0; }, 900);
  if (logoClicks >= 3) {
    e.preventDefault();
    const accents = ["blue", "purple", "cyan", "amber", "rose"];
    const next = accents[(accents.indexOf(DATA.site.accent) + 1) % accents.length];
    applyAccent(next);
    toast("🎨 Theme reshuffled", `Accent colour: ${next}`, "success");
    logoClicks = 0;
  }
});
$("#footer-replay").addEventListener("click", e => {
  e.preventDefault();
  localStorage.removeItem(VISITOR_KEY);
  location.reload();
});

/* ==========================================================================
   23. WIRING MISC UI
   ========================================================================== */
// [data-open-ai] buttons are wired once in the navigation section above.

// Visitor chip: click × to log out and see the sign-in screen again
const chipEl = $("#visitor-chip");
if (chipEl) chipEl.addEventListener("click", e => {
  if (e.target && e.target.closest && e.target.closest(".chip-x")) {
    try { localStorage.removeItem(VISITOR_KEY); } catch (err) { /* ignore */ }
    location.reload();
  }
});

/* ==========================================================================
   24. BOOT
   ========================================================================== */
function renderAll() {
  // Each step is isolated so one failure can never blank out the rest of the site
  const steps = [
    () => applyTheme(DATA.site.theme || "dark"),
    () => applyAccent(DATA.site.accent || "blue"),
    () => applyLang(localStorage.getItem(LANG_KEY) || DATA.site.language || "en"),
    renderProfile, renderSocials, renderSkills, renderFilters, renderPortfolio,
    renderProjects, renderGallery, renderNotifications, updateCounters, observeReveals
  ];
  steps.forEach(fn => { try { fn(); } catch (e) { console.error("Render step failed:", fn.name || "anon", e); } });
}

async function boot() {
  renderAll();
  initParticles();
  initCursor();
  initTilt();
  initOrbParallax();
  const visitor = restoreVisitor();

  await runLoader();

  const signedIn = visitor && (visitor.done || visitor.name);
  if (!signedIn) await showWelcome();
  else if (visitor.name) {
    // returning visitor: quick personalised greeting toast
    setTimeout(() => toast(`Welcome back, ${visitor.name}! 👋`, "Great to see you again.", "success", 3200), 800);
  }
  typeName();
  animateCounters();
  trackEvent("site_enter");

  // live-update when the admin dashboard saves changes in another tab
  window.addEventListener("storage", e => {
    if (e.key === DATA_KEY) { DATA = loadData(); renderAll(); toast("Content updated", "Changes from the admin dashboard are now live.", "info", 3000); }
  });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

})();
