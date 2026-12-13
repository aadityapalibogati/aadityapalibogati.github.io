# ADITYA PALI BOGATI — MY DIGITAL WORLD

A premium, futuristic personal website: portfolio, social hub, gallery, digital identity card, AI assistant and a full admin dashboard — built with plain **HTML, CSS and JavaScript**. No build step, no framework, no server required.

---

## 📁 Files

| File | Purpose |
|---|---|
| `index.html` | The main website (homepage, all sections, chatbot, modals) |
| `style.css` | Complete design system (dark/light themes, 5 accent colours) |
| `script.js` | Core engine: data layer, rendering, sign-in, gallery, AI assistant, security |
| `syllabus.js` | All 66 BSc CSIT (2079) course syllabi — loaded on demand by the study drive |
| `student-resume-builder/builder.html` | **All-in-One AI Resume, CV & Career Document Builder** (separate app page) |
| `student-resume-builder/builder.css` | Builder UI + the A4 document design system (39 templates, letters, print rules) |
| `student-resume-builder/builder-data.js` | Template/kind/letter/AI data — 6 categories · 52 document kinds · 39 designs |
| `student-resume-builder/builder.js` | Builder engine: editor, letters, dashboard, exports, autosave |
| `quiz-flashcard-trainer/quiz.html` | **Quiz, Flashcard & Exam Preparation Platform** (separate app page) |
| `quiz-flashcard-trainer/quiz.css` | Quiz app design system + the whole animation language |
| `quiz-flashcard-trainer/quiz-data.js` | 8 categories · 71 subjects · class levels · chapters · modes · mocks |
| `quiz-flashcard-trainer/bank-*.js` | Question banks (science, math, CS, GK, competitive, driving, language, hospitality) |
| `quiz-flashcard-trainer/flashcards.js` | 200+ flashcards across 36 subjects |
| `quiz-flashcard-trainer/quiz.js` | Core engine: storage, question selection, SRS, streaks, results, CSV import |
| `quiz-flashcard-trainer/quiz-app.js` | UI layer: router, wizard, quiz runner, dashboard, admin panel |
| `admin.html` | Admin dashboard (separate, gated page) |
| `admin.css` / `admin.js` | Dashboard styling and logic |
| `assets/profile.jpg` | Your square avatar photo (hero, About, digital card) |
| `assets/portrait.jpg` | Full portrait used in the gallery |
| `assets/bg.jpg` | The animated full-screen background picture |
| `404.html` | Custom not-found page |
| `emailjs-template.html` | Ready-to-paste HTML email templates (notification + confirmation) |
| `README.md` | This file |

---

## 🚀 How to view the site

**Easiest:** double-click `index.html` (works in Chrome/Edge/Firefox).

**Recommended** (needed for reliable shared storage between the site and admin on some browsers):

```bash
# any static server works, for example:
npx serve .
# or the Live Server extension in VS Code
```

Then open the shown address (e.g. `http://localhost:3000`).

---

## 📸 1. Add your real photograph

There is **no AI-generated person** anywhere on this site — until you upload your photo, an elegant `AP` monogram placeholder is shown instead.

1. Open **`admin.html`** → create your admin password (first visit only).
2. Go to **Personal** → *Profile photograph* → **Choose file** → pick your real photo.
3. It is automatically resized/compressed and stored in your browser.
4. Click **Save**, then refresh `index.html` — your photo now appears in the hero, About, digital card and footer.

> Tip: for a square crop that looks best in the circular frame, crop the photo to a square first (face centred).

## 🔗 2. Your social links

All **8 platforms** (WhatsApp, Facebook, Instagram, TikTok, YouTube, Snapchat, Telegram, Messenger) appear with their official icons, brand colours and **Visit Profile** buttons. (X/Twitter, LinkedIn, Pinterest, Discord, GitHub, Threads and Reddit were removed at your request — they can be re-added by restoring them in `SOCIAL_DEFAULTS` in `script.js`/`admin.js`.)

Fourteen links are pre-filled from your handle **`aditya_pali`** (the YouTube channel `youtube.com/@aditya_pali` was verified live; other platforms use each site's standard URL format). **Check them** and correct any that differ from your real account:

Admin → **Social** → paste each real profile URL (and optional follower count) → Save.

**WhatsApp** is intentionally blank — `wa.me` links need your phone number, not a username (Admin → Social → WhatsApp URL, or Admin → Personal → WhatsApp for the floating button).

## 🚪 Sign-in entrance (email / Facebook)

On first visit, the entrance screen asks the visitor to sign in:

- **Enter with Email** — validated email address, converted to a friendly display name (e.g. `aditya.pali@…` → *Aditya Pali*).
- **Continue with Facebook** — requires a free Facebook App ID: create one at [developers.facebook.com](https://developers.facebook.com) → *My Apps* → *Create App* → add **Facebook Login** and your site URL under Settings → Basic → App Domains, then paste the App ID in **Admin → Site settings → Facebook sign-in**. Without an App ID the button shows setup instructions instead.
- **Just visiting? Enter as guest** — skips sign-in.

Sign-in state is stored **only in the visitor's browser** (nothing is sent anywhere) and remembered for the next visit; the ✨ chip in the hero has a **×** to log out and see the gate again. Facebook login only works on a **deployed HTTPS site** with your domain registered in the Facebook app — never on `file://`.

> Honest note: this is an *entrance screen*, not server authentication. It personalises the visit; it cannot protect page content on a static site (see Security notes below).

Same for your **WhatsApp number** (Admin → Personal): once set, the floating green button opens a real `wa.me` chat with your pre-filled welcome message. Until then it politely says the number is private.

## 📬 Contact form → your inbox (email notifications)

The contact form (Full name · Email · **Phone (optional)** · Subject · Message) validates every field, traps bots (honeypot + minimum fill time + rate limiting) and **emails each message straight to your inbox** through [EmailJS](https://www.emailjs.com/) — a free, serverless service made exactly for static sites (200 emails/month free).

**One-time setup (~5 minutes):**

1. Sign up free at [dashboard.emailjs.com](https://dashboard.emailjs.com).
2. **Email Services → Add New Service → Gmail** → connect your Gmail → copy the **Service ID**.
3. **Email Templates → Create New Template** → paste the HTML from **`emailjs-template.html`** → set the subject to **`New Message Received From Your Website`**, *To Email* = `{{to_email}}`, *From Name* = `{{from_name}}`, *Reply To* = `{{reply_to}}` → copy the **Template ID**.
4. **Account → General** → copy your **Public Key** (this key is public by design — never share your *Private Key*).
5. Open **Admin → Settings → Email delivery** → paste the three keys + your email → **Save** → click **Send test email** and confirm it arrives.
6. *Optional:* create a second template from the same file (visitor confirmation) and paste its ID into *Visitor confirmation Template ID* — visitors then get an automatic "thank you" email too.

**What visitors see on submit:** *"Thank you for contacting me! Your message has been sent successfully."* — and you receive a styled HTML email with their name, email, phone, subject, message and the submission date/time, with a one-click **Reply** button.

**Honest notes:**
- Until the keys are added, the form still works but **saves messages in the dashboard only** (Admin → Messages) and offers the visitor a `mailto:` link — it never falsely claims an email was sent.
- The EmailJS **public** key lives in browser storage, not in these files; your Gmail password is never used (EmailJS talks to Gmail via OAuth on *its* servers).
- Delivery requires the visitor to be online; messages are always also saved locally as a backup.

## 🌐 3. Your domain

The brief says "my registered personal domain" but no URL was provided, so the site uses the current address as its canonical link (QR code, digital card, share buttons). When you have your domain:

- Admin → **Personal** → *Website* → enter `https://yourdomain.com` → Save.
- Everything (QR code, digital card, copy-link, share) updates automatically.

---

## 🧮 CGPA & Grade Calculator

The **CGPA calculator** project on the homepage opens a real, working widget (not a mock-up): GPA, CGPA, Percentage, Grade, Target and Grading-system tabs, four grading presets (4.0 / 5.0 / 10.0 / percentage) plus a custom scale, marks **or** grade/points input, credit-weighted CGPA with a live subject table (add/remove subjects and semesters), a target-GPA predictor, animated stats you can copy, a two-step reset and print/PDF of the sheet. It runs entirely in the browser — no data leaves the device.

---

## 📄 Resume, CV & Career Document Builder (`student-resume-builder/`)

A complete second app inside the same site, living in its own **`student-resume-builder/`** folder — linked from the navbar (**Resume Builder**), the **More** dropdown and the Ctrl+K search palette. Open it directly at `student-resume-builder/builder.html`.

**What it makes** — 6 document families, 52 kinds: Resume (12), CV (10), Cover Letter (8), Application Letter (7), Career documents (9), Student documents (6). Every kind loads honest sample content that you replace with your own.

**39 real templates** — each one is a *rendered* design (header style × column layout × heading style × colour × typeface × background × density), not a picture. The gallery has **search + 10 filters** (Most Popular, Modern, Professional, Creative, Minimalist, Student, Fresh Graduate, Internship, ATS-Friendly), a large **preview modal** with the design's spec, and two buttons: *Customize This Template* and *Use This Template*. Nothing is locked, watermarked or premium.

**Two-panel editor** — left side: accordion forms for Design, Personal, Summary, every content section, plus a section manager with **drag-and-drop reorder**, show/hide, sidebar placement, rename and delete. Right side: a live **A4 preview** you can click and type into directly; edits sync back to the forms instantly. Zoom / fit, add-section picker (11 types), photo upload, 20+ colours, 8 typefaces, font size, margins, section spacing, header & heading styles, 1-column / 2-column, A4 portrait.

**Letter designer** — 29 letter kinds × 7 letter designs, with sender, recipient, date, subject, greeting, body paragraphs, closing and signature all editable in the form or straight on the page.

**“Smart Writer” (offline “AI”)** — career objective, professional summary, skill suggestions, ideal structure, improve and grammar pass. It is **rule-based and runs in your browser**: it only recombines the facts you typed and never invents an employer, date, grade or achievement. Every suggestion lands as editable text.

**Personal dashboard** — a local account (name + password, stored as a salted SHA-256 hash) with tabs for All / Resumes / CVs / Cover Letters / Application Letters / Career / Student / Saved Templates / Recently Edited / Download History, plus open, duplicate, rename and delete. Guest documents are claimed by the account when you sign in.

**Exports** — Print / **PDF** (browser *Save as PDF*, exact design), **Word (.doc)** (editable, simplified layout), and copy-as-plain-text for online application forms. Everything **autosaves** to this browser (`apb:rbdocs_v1`).

**Honest limits:** documents live in *this browser only* — export a copy before clearing site data; the dashboard login is local, not server authentication; the Smart Writer is a rule-based helper, not an LLM; Word export uses a simplified `.doc` layout while PDF/print keep the exact design.

---

## 🧠 Quiz, Flashcard & Exam Preparation Platform (`quiz-flashcard-trainer/`)

A complete second app inside the same site, living in its own **`quiz-flashcard-trainer/`** folder — linked from the navbar (**Quiz & Flashcards**), the **More** dropdown, the Ctrl+K search palette and the *Quiz & Flashcard Trainer* project card. Open it directly at `quiz-flashcard-trainer/quiz.html`.

**The journey (works for every subject):** Select Subject → Select Class / Level (Class 6 → Bachelor → Competitive → Custom) → Select one or many Chapters → choose **Formula Practice**, **Theory Practice** or **Both (mixed)** → choose question count (5–100 or custom 1–200) and difficulty (Easy / Medium / Hard / Mixed) → **Start Quiz** → answer with **instant green-tick / red-cross validation**, the correct answer highlighted and a written explanation → finish → **detailed result dashboard** (total, correct, wrong, unanswered, marks, %, accuracy, time, performance level, visual chart, per-chapter breakdown) → **Review All Answers / Retry Wrong Questions / Retake / Practice Similar / Download Result**.

**8 categories · 71 subjects** — Science, Mathematics, Computer & IT, General Knowledge, Competitive Exams (Lok Sewa, Banking, Army, Police, APF, Teaching License, PSC, Entrance, Scholarship), Driving License, Language Learning and Hospitality & Management — each with its own icon, colour, chapters and level mapping.

**Question bank** — hundreds of hand-authored MCQ / True-False / Fill-in / Numerical questions, every one with an explanation; banks are split into `bank-*.js` files so they load fast.

**Smart flashcard trainer** — subject → class → chapter → card type (formula, definition, theory, facts, vocabulary, Q&A, GK, exam). 3D flip cards, shuffle, previous/next, mark **learned / difficult / bookmark**, a **spaced-repetition** scheduler (SM-2 lite) that shows when each card is due again.

**Mock examination mode** — 6 ready mock tests plus a *build your own* (subject, level, question count, duration). Real exam chrome: countdown timer with auto-submit at zero, question palette, mark-for-review, previous/next, submit confirmation.

**Specialised prep zones** — Army, Police, Driving License, Lok Sewa and Teaching License, each listing its focus areas and linking straight into the right subjects.

**Personal student dashboard** — My Learning tiles, quiz history, wrong-answer review, saved flashcards, achievements (12), 7-day learning streak, recently practised subjects, resume-where-you-stopped, and JSON export/reset of progress.

**Administrator panel** (navbar → Admin, default password `admin123` — change it in Settings) — add subjects, chapters, questions, flashcards and mock exams; filter and delete content; **bulk CSV import** with a downloadable sample; platform analytics. Built-in content is read-only from the panel, custom content is editable.

**Honest limits:** this is a static site — accounts, progress, streaks and admin content live in *this browser's* localStorage (export before clearing site data); the panel password is hashed client-side with SHA-256 and protects against casual visitors only; there is no server, no cloud sync and no real user authentication.

---

## ⚙️ Admin dashboard (`admin.html`)

**First visit:** create an administrator password (min 8 chars). It is stored only as a **SHA-256 hash with a random salt** — the plaintext never touches storage.

| Tab | What you can do |
|---|---|
| Dashboard | Visits, pageviews, top sections, devices, referrers, events, load performance |
| Personal | Name, tagline, headline, subtitle, location, website, email, WhatsApp, intro, education, interests, ambitions, achievements, footer text, **photo upload** |
| Social | Add/edit all 8 profile URLs + follower counts |
| Projects | Full CRUD: title, category, description, preview image, tech tags, live/GitHub links |
| Skills | Skills with categories + level sliders, achievements, journey timeline entries |
| Gallery | Multi-photo upload with captions & categories, delete |
| Site settings | Theme, accent colour, logo text, **notifications**, reset-to-defaults |
| Messages | Contact-form inbox: read, reply (mailto), delete, export JSON |
| Backup | Export / import a full JSON backup of all site content |

Everything you save in the admin is instantly used by the public site (same browser storage).

---

## 🤖 AI assistant

**"Ask Aditya's AI Assistant"** runs on a **local knowledge base** built from your live site data — it answers questions about skills, projects, gallery, contact, social links and can navigate the site for you.

- ✅ No API keys — nothing secret can leak in frontend code
- ✅ Works offline, sends **zero data** to external AI services
- ⚠️ It is a rule-based assistant, not an LLM. To upgrade to a real model later, add a small server proxy that keeps your key server-side (never in `script.js`).

---

## 🔒 Security & privacy — honest notes

**What is implemented:**

- Password stored as salted SHA-256 hash (`crypto.subtle`), never in plaintext
- Session token with 30-minute sliding expiry + auto-lock
- All output escaped (`esc()`) → **XSS-safe** rendering of user content
- Contact form: inline validation, **honeypot** spam trap, time-trap, **rate limiting** (3 msgs / 10 min) — no server, so no SQL injection surface at all
- Privacy policy + terms pages, cookie-preference consent bar
- Fully local analytics — **no third-party trackers**
- `prefers-reduced-motion` support, keyboard navigation, focus styles, ARIA labels

**What a static site cannot do (be aware):**

- ⚠️ A client-side login protects against *casual* access only — someone who opens browser DevTools can read local data. For real protection of the admin area, host the site behind server authentication (e.g. HTTP basic auth on your host, or deploy the admin on a password-protected path). The entrance sign-in (email/Facebook) is likewise cosmetic: it remembers the visitor, it does not verify identity or hide page content.
- ⚠️ HTTPS is provided by **your hosting provider** (GitHub Pages, Netlify, Vercel all serve HTTPS by default). Serve over HTTPS in production.
- ⚠️ localStorage is per-browser: content you add in admin on *your* computer won't appear on visitors' computers until you deploy the data. For a shared production site, either hard-code the content or add a small backend/CMS later. The **Backup** tab lets you export/import your content anywhere.

---

## 🎨 Customisation

- **Colours:** edit the `:root` variables at the top of `style.css` (`--accent`, `--grad`, …) or use the 5 built-in accents (Admin → Site settings, or triple-click the logo).
- **Language:** English ⇄ नेपाली toggle in the navbar (nav, hero and buttons translate).
- **Entrance:** loading screen → sign-in screen (email, Facebook or guest). "Replay Entrance" in the footer resets it.
- **Background picture:** `assets/bg.jpg` is the full-screen picture behind the site; it slowly drifts (ken-burns) for a dynamic feel. Replace the file with any wide photo (1920px+ recommended, keep it dark) to re-skin the whole site. Current image: *“Dark clouds and a starry night sky”* © ESO/J. Rodrigues, CC BY 4.0 — keep the credit in the footer if you keep the image.
- **Easter eggs:** Konami code (↑↑↓↓←→←→BA) unlocks party mode · type `aditya` anywhere · triple-click the logo to reshuffle the accent colour.
- **Background music:** ♪ button in the navbar (ambient pad generated with WebAudio — no audio file needed).

## ✅ Feature checklist

Loading screen · **email / Facebook / guest sign-in entrance** (no unnecessary 18+ gate) · animated drifting background picture with readability veil · sticky glass nav with dropdowns, search (Ctrl+K), notifications, language · animated hero with glowing photo frame, particles, 3D tilt, live clock · about + journey timeline · skills with animated bars, achievement badges, animated stats · **“For Students” toolkit** (study methods, free resources, essential tools, semester skill roadmap, opportunities, exam survival) · filterable portfolio + project cards with detail modal — **“Smart Study Notes” is a real BSc CSIT study drive** (Central Dept. of CSIT, Farwestern University of Sudurpashim): 8 semester folders → Notes + Past Papers folders → 66 official courses, with live search, breadcrumbs, staggered folder animations and a one-tap WhatsApp **Request** button for any file — and **every course opens its own full syllabus view** (description, objectives, animated unit accordion with hours, lab works, text/reference books), extracted from the official *2079* syllabus into `syllabus.js` (480 units, loaded on demand so the homepage stays fast; subjects not in the official document — e.g. English — honestly say so instead of inventing content) (7 student-focused projects: study notes, CGPA calculator, **a live animated exam countdown + weekly class timetable** (Math, English, C-Programming, IT, Physics — flip counter to Falgun 11, 2083 BS), resume builder, quiz trainer, budget tracker) — with **live-count filter pills, animated category cover art and a fully animated mini-website preview** inside the “My Personal Website” card (typing hero, skill bars, shine sweep) · masonry gallery with lightbox, zoom, keyboard & swipe, slideshow · 8-platform social hub with official icons, brand glows, copy-link · WhatsApp float · digital identity card with QR, download, share · contact form with validation, spam protection & **automatic EmailJS inbox delivery** (test button in admin) · AI assistant · dark/light + 5 accents · scroll progress · custom cursor · back-to-top · recently viewed · share · cookie consent · privacy & terms · custom 404 · multi-column footer with photo credit · local analytics · full admin dashboard · export/import backups.

---

*Built for Aditya Pali Bogati · Mahendranagar, Nepal · © <span>2026</span>*
