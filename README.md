# DR CHETAN NOTES — The Ultimate CEE Preparation Platform

A complete, production-ready educational platform for CEE (Common Entrance Examination)
preparation: subject folders, chapter-wise MCQ practice, two practice modes with instant
tick/cross feedback, timed mock tests, performance analytics, a motivation zone and a full
administrator panel.

**No login system:** the app opens straight into the dashboard. A single local user owns all
progress (tests, bookmarks, goals, streaks), and the admin panel is open to anyone using the
app — nothing is gated behind accounts.

## Tech stack

| Layer      | Technology                                             |
| ---------- | ------------------------------------------------------ |
| Frontend   | React 18 + Vite 6 + Tailwind CSS 3 (SPA, dark/light)   |
| Backend    | Node.js + Express 4 (REST API)                         |
| Database   | SQLite via Node's built-in `node:sqlite` (zero native modules) |
| Identity   | Single implicit local user — no login, no tokens       |
| Charts     | Hand-rolled animated SVG (no heavy chart dependency)   |

## Quick start

```bash
npm install          # install dependencies
npm run seed         # create syllabus, accounts, quotes, mock tests & question bank
npm run dev          # API on :4000 + Vite dev server on :5173
```

Open **http://localhost:5173**

Production:

```bash
npm run build        # builds the frontend into dist/
npm start            # Express serves the API + dist/ on http://localhost:4000
```

No accounts to create — everything works immediately for the single local user.

## Scripts

| Script              | Purpose                                              |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Run API + frontend dev server together               |
| `npm run dev:server`| API only (auto-restarts on changes)                  |
| `npm run dev:client`| Vite dev server only                                 |
| `npm run seed`      | Idempotent seed — fills only chapters that are empty |
| `npm run seed -- --fresh` | **Wipes and regenerates the entire question bank** |
| `npm run validate`  | Validates the whole question bank (schema, uniqueness, enums) |
| `npm run build`     | Production frontend build                            |
| `npm start`         | Production server (serves `dist/` + API)             |

## Feature map

- **Home (`/`)** — hero with animated educational glyphs, CEE PREPARATION branding,
  subject folders, progress overview (streak, attempted, correct/incorrect, accuracy), quote of the day.
- **Subjects (`/subjects`, `/subject/:slug`)** — 11 subject folders → 127 chapters with per-chapter
  question counts and personal accuracy.
- **Practice setup (`/practice/:subject/:chapter`)** — question counts (10–200, custom, unlimited),
  4 question categories, 4 difficulty levels, instant-feedback vs exam mode, optional timer.
- **Test player (`/test/:id`)** — timer, question navigation panel, remaining counter, keyboard
  shortcuts (1–4, ←/→), instant ✓/✗ with green/red highlighting and explanations, or hidden
  answers until submission. Unanswered questions are recorded as **skipped**, never incorrect.
- **Results (`/results/:id`)** — score cards, animated donut/bars, subject-wise and chapter-wise
  breakdown, review-all-answers, retry-incorrect, practice-weak-chapters, take-another-test.
- **Mock tests (`/mock-tests`)** — full-length and subject-wise timed papers, balanced across
  subjects, randomised, no repeats.
- **Motivation zone (`/motivation`)** — quote of the day, daily goals with celebration animation,
  30-day streak heatmap, weekly challenge, achievement badges, milestones, weekly activity chart.
- **Student dashboard (`/dashboard`)** — study time, accuracy, chapter completion, weak areas,
  saved questions / revision / difficult lists, incorrect-question history, recent results.
- **Search (`/search`)** — keyword + subject + category + difficulty filtering over the whole bank.
- **Admin (`/admin`)** — overview statistics, subject/chapter CRUD, question CRUD with editor,
  CSV bulk import, mock-test configuration, student performance table.

## Question bank integrity policy

- Questions are **generated from verified academic templates** (computed answers, checked
  distractors) and validated by `npm run validate` (schema, unique stems, unique options,
  valid answer index, enum checks).
- **`pyq` (Previous-Year) is a protected tag.** It may only be used together with
  `verified=yes` and a source year — the API rejects unverified PYQ submissions. The seed bank
  contains **no** fabricated past-paper questions; use the CSV importer to add genuinely
  source-verified ones.
- **`expected` questions are labelled predictions** derived from syllabus weightage — the UI
  explicitly states they are *not* actual examination questions.
- **Logical & conceptual mathematics pack** — 2,000 reasoning-driven maths questions (100 per
  chapter across all 20 mathematics chapters) built from computed-answer templates and tagged
  `logical` (analysis) or `new` (conceptual practice). Full-length mocks draw **balanced across
  subjects**, so the larger maths bank can never dominate a paper.

### CSV import format

```
subject,chapter,category,difficulty,topic,stem,opt1,opt2,opt3,opt4,answer,explanation,year,verified
Physics,Kinematics,new,medium,Equation of motion,"A body starts from rest…",10 m,25 m,15 m,50 m,B,"s = ½at²…",,no
```

`answer` accepts `A–D` or `0–3`. Missing subjects/chapters are created automatically.
Download the template from **Admin → CSV Import**.

## Project structure

```
dr-chetan-notes/
├── server/
│   ├── index.js              # Express app (API + static frontend)
│   ├── db.js                 # SQLite schema & helpers (node:sqlite)
│   ├── auth.js               # single local user + request middleware (no login)
│   ├── syllabus.js           # 11 subjects · 127 chapters (single source of truth)
│   ├── routes/               # auth, catalog, test, progress, admin
│   └── seed/
│       ├── run.js            # idempotent seeder
│       ├── validate.js       # question bank validator
│       ├── lib.js            # RNG + makeQ validation helpers
│       ├── quotes.js         # motivation zone quotes
│       └── generators/*.js   # per-subject question generators
├── src/
│   ├── pages/                # Home, Subjects, PracticeSetup, TestPlayer, Results…
│   ├── components/           # Navbar, charts, icons, modals, toasts…
│   ├── context/              # Auth & theme contexts
│   └── lib/                  # api client, formatters
└── dist/                     # production build (npm run build)
```

## Environment variables

```
PORT=4000
DB_PATH=./data/drchetan.db
```

## Note on this machine

Windows Application Control blocks native `.node` addons here, so `package.json` overrides
`rollup` with the official `@rollup/wasm-node` build (pure WASM, identical API). Keep this
override if you deploy on the same machine; it is safe everywhere else too.
