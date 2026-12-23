# Hotel Himalayan Palace — Website

Premium multi-page website for **Hotel Himalayan Palace**, Lakeside Road, Pokhara, Kaski, Nepal
(Founder: **Ashwin Bist**). Rooms & suites, an on-site restaurant with online food ordering,
room **and** table reservations with live availability, gallery, facilities, local area guide,
reviews, secure admin dashboard — built with React 18 + Vite + Tailwind CSS + Framer Motion.

---

## Quick start

```bash
npm install          # also runs scripts/patch-rollup.cjs (WASM fallback for Rollup)
npm run dev          # http://localhost:5173
npm run build        # production build → dist/
npm run preview      # serve the production build
```

No backend, no API keys, no environment variables are required to run the site.

---

## Design language

| Token | Value | Use |
| --- | --- | --- |
| Navy | `#0b1728` (`espresso-950…`) | Hero, footer, dark sections |
| Gold | `#d4af37` / `#ecd27e` | Accents, CTAs, badges |
| Bronze | `#b0824a` (`caramel`) | Secondary accents |
| Ivory | `#faf6ef` (`cream`) | Page background |
| Display font | Playfair Display | Headings |
| Body font | Inter | Copy |

Animations: branded loader, scroll reveals, counters, gold-dust particles, marquee,
floating **Book Now** button, WhatsApp/call button, back-to-top with scroll progress.
Everything respects `prefers-reduced-motion`.

---

## Pages & routes

| Route | Page |
| --- | --- |
| `/` | Home — hero, highlights, featured rooms, dining preview, gallery strip, offers, founder, reviews, area guide, CTA |
| `/about` | About + founder Ashwin Bist |
| `/rooms` | Rooms & Suites — details modal, month availability calendar, sample rates |
| `/restaurant` | Restaurant — atmosphere, 12 categories, signature dishes |
| `/menu` | Food Menu — search, category filters, veg toggle, dish modal, add to cart |
| `/gallery` | Gallery — 10 categories, masonry, lightbox |
| `/facilities` | Facilities (only services the hotel has confirmed) |
| `/reservations` | **Room** and **Table** reservation forms with double-booking prevention |
| `/contact` | Contact form + honest contact/map cards |
| `/faq` | FAQ accordion |
| `/policies/:key` | Privacy, Terms, Cancellation, Refund, Hotel Rules |
| `/area-guide` | Local area guide (approx. distances only) |
| `/orders` | Order tracking — six status steps, lookup by reference |
| `/payments` | Scan & Pay / payment methods (no fake QR codes) |
| `/login`, `/account` | Guest sign-in (local mode) + account page |
| `/admin` | PIN-protected admin dashboard |

---

## Admin dashboard (`/admin`)

On first visit the hotel creates a **private PIN** (only a salted SHA-256 hash is stored,
never the plain PIN). 5 wrong attempts trigger a lockout; sessions expire after 2 hours.

Panels: **Overview** (stats, recent orders/reservations, moderation queue, setup checklist) ·
**Orders** (7 statuses: Order Received → Confirmed → Preparing → Ready for Pickup → Out for
Delivery → Delivered / Cancelled) · **Reservations** (rooms + tables, confirm/cancel) ·
**Rooms** (rates, inventory `count`, amenities, photos) · **Menu** (12 categories, 72 sample
dishes, availability toggles) · **Payments** (verify guest references) · **Reviews**
(moderation — nothing is published automatically) · **Inbox** · **Offers** · **Settings**
(contact, hours, delivery zones, VAT/service %, coupons, QR, founder bio, legal text,
import/export/reset).

> Local mode: all data lives in the browser's `localStorage` under the `hhp:` namespace.
> For a public multi-device deployment, swap the data/auth layer for Firebase — slots are
> in `.env.example`. See “Production hardening” below.

---

## Honesty rules built into the code

This site never fabricates business information:

- **No invented phone numbers, e-mails, QR codes or account numbers.** Empty fields render a
  friendly *“not configured yet — add it in Admin → Settings”* state instead of a fake button.
- **No fake payment QR.** `/payments` shows an “official QR not uploaded” tile until the owner
  uploads the real bank/wallet QR.
- **Sample prices are labelled.** All room rates and menu prices are editable samples in NPR
  and are marked as such; the hotel confirms the final amount.
- **No fake testimonials.** Seeded review cards are flagged `isSample` and displayed with a
  “Sample” badge; real submissions are stored as `approved: false` until moderated.
- **Placeholder photos.** Unsplash images are labelled placeholders (gallery ribbons,
  “Sample portrait” on the founder) until the hotel supplies its own photographs.
- **Verified-only distances.** Area-guide entries keep the “Approx.” prefix and are editable.
- **WhatsApp hand-off instead of fake success.** Orders/reservations are only claimed as
  delivered when WhatsApp actually opened with the message; otherwise the UI says so plainly.

---

## Environment variables (optional)

Copy `.env.example` → `.env` if you prefer file-based configuration:

```
VITE_CONTACT_PHONE=      # front-desk number
VITE_WHATSAPP_NUMBER=    # international, no "+", e.g. 97798XXXXXXXX
VITE_CONTACT_EMAIL=      # reservations e-mail
VITE_FIREBASE_*          # optional Firebase slots for production
```

---

## Production hardening (before going live)

1. **Auth**: the admin PIN gate and guest accounts are *browser-local*. Replace
   `src/lib/auth.js` + `src/lib/account.js` with Firebase Authentication (or any server-side
   auth). Never hardcode a password in frontend code — anything shipped to the browser can be read.
2. **Data**: replace `src/lib/storage.js` reads/writes with Firestore (or your API). The rest
   of the app only talks to `SiteContext`, so the swap is contained.
3. **Contact form**: currently stored in the dashboard inbox. Point it at Formspree/Brevo/
   your API, or keep the WhatsApp hand-off.
4. **SEO**: `index.html` carries meta, Open Graph and Hotel JSON-LD. Add a sitemap and your
   production domain when deploying.
5. **Images**: replace every placeholder photo with real hotel photographs via Admin.

---

## Project structure

```
src/
├── App.jsx                 # routes
├── main.jsx                # providers (Site, Cart, Account, Toast)
├── config/site.js          # owner-editable defaults (settings + legal)
├── context/                # SiteContext (all data), CartContext, AccountContext, ToastContext
├── data/                   # rooms, menu (12 cats/72 items), gallery (10 cats/30 photos),
│                           # attractions, facilities, faqs, reviews, offers
├── pages/                  # one file per route (incl. Admin)
├── sections/               # Home page sections
├── components/             # Navbar, Footer, Logo, PageHeader, CartDrawer,
│                           # CheckoutModal, Lightbox, SmartImage, Effects, Loader…
├── admin/                  # dashboard panels + shared ui.jsx
└── lib/                    # utils, status vocabularies, storage, auth, account,
                            # hash, whatsapp builders, image optimiser
```

---

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server (port 5173) |
| `npm run build` | Production build |
| `npm run preview` | Preview the build (port 4173) |
| `postinstall` | `scripts/patch-rollup.cjs` — WASM Rollup fallback (do not remove) |

---

© 2026 Hotel Himalayan Palace. All Rights Reserved.
