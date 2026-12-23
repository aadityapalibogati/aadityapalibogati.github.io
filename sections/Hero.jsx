import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, BedDouble, UtensilsCrossed, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { GoldDust } from '../components/Effects';
import { img } from '../data/menu';

const HEADLINE = 'WELCOME TO HOTEL HIMALAYAN PALACE'.split(' ');

const STATS = [
  { value: '5', label: 'Room categories' },
  { value: '12', label: 'Menu categories' },
  { value: '24/7', label: 'Front desk' },
  { value: '1 km', label: 'To Phewa Lake (approx.)' },
];

const MARQUEE = [
  'Lakeside Road, Pokhara',
  'Rooms & Suites',
  'In-House Restaurant',
  'Online Food Ordering',
  'Room & Table Reservations',
  'Warm Nepali Hospitality',
];

export default function Hero() {
  const { settings, rooms } = useSite();
  const from = rooms[0]?.images?.[0] || img('1566073771259-6a8506099945', 1800);

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden pt-24 sm:pt-28">
      {/* ---------- background ---------- */}
      <div className="absolute inset-0 bg-espresso-950">
        <img
          src={from}
          alt="Hotel Himalayan Palace — Lakeside, Pokhara"
          className="h-full w-full object-cover"
          fetchpriority="high"
          onError={(e) => {
            const el = e.currentTarget;
            if (!el.dataset.fallback) {
              el.dataset.fallback = '1';
              el.src = img('1566073771259-6a8506099945', 1800);
            } else {
              el.style.display = 'none';
            }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950/96 via-espresso-950/90 to-espresso-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-transparent to-espresso-950/70" />
        <div className="absolute inset-0 grain opacity-60" />
      </div>
      <GoldDust count={18} />

      <div className="container-x relative z-10 flex min-h-[calc(100svh-7rem)] flex-col justify-center py-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* ---------- copy ---------- */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="eyebrow !text-gold-light"
            >
              <span className="h-px w-10 bg-gold/70" />
              Lakeside Road · Pokhara, Kaski, Nepal
            </motion.p>

            <h1 className="mt-5 font-display text-[2.4rem] font-bold leading-[1.05] text-cream sm:text-6xl lg:text-[4.2rem]">
              {HEADLINE.map((word, i) => (
                <motion.span
                  key={`${word}-${i}`}
                  className="mr-3 inline-block"
                  initial={{ opacity: 0, y: 34, rotateX: -40 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.75, delay: 0.4 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word === 'PALACE.' || word === 'PALACE' ? (
                    <span className="bg-gradient-to-r from-gold-light via-gold to-caramel bg-clip-text text-transparent">
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.95 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg"
            >
              {settings.heroSub}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.08 }}
              className="mt-3 max-w-xl text-sm leading-relaxed text-cream/55"
            >
              {settings.heroText}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className="mt-9 flex flex-wrap gap-3.5"
            >
              <Link to="/reservations" className="btn-gold">
                <CalendarCheck className="h-4 w-4" /> Book Now
              </Link>
              <Link
                to="/rooms"
                className="btn border-2 border-cream/35 bg-cream/10 text-cream backdrop-blur transition hover:border-cream hover:bg-cream hover:text-espresso-950"
              >
                <BedDouble className="h-4 w-4" /> Explore Rooms &amp; Suites
              </Link>
              <Link to="/menu" className="btn border-2 border-gold/50 text-gold-light transition hover:bg-gold hover:text-espresso-950">
                <UtensilsCrossed className="h-4 w-4" /> Order Food Online
              </Link>
            </motion.div>

            {/* stats */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.35 }}
              className="mt-10 grid max-w-2xl grid-cols-2 gap-3 rounded-3xl bg-white/8 p-4 ring-1 ring-white/15 backdrop-blur-xl sm:grid-cols-4 sm:gap-4 sm:p-5"
            >
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-display text-xl font-bold text-gold-light sm:text-2xl">{s.value}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-cream/55 sm:text-[11px]">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ---------- emblem card ---------- */}
          <div className="relative mx-auto hidden h-[430px] w-full max-w-md lg:col-span-5 lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative grid h-72 w-72 place-items-center rounded-full bg-gradient-to-br from-gold/25 to-caramel/10 ring-1 ring-gold/40 backdrop-blur-xl animate-float-slow">
                <div className="absolute inset-4 rounded-full border border-dashed border-gold/40" />
                <svg viewBox="0 0 120 120" className="h-44 w-44" aria-hidden="true">
                  <defs>
                    <linearGradient id="hhpHero" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#ecd27e" />
                      <stop offset="1" stopColor="#b0824a" />
                    </linearGradient>
                  </defs>
                  {/* peaks */}
                  <path d="M14 84l22-34 13 19 12-22 19 37z" fill="url(#hhpHero)" opacity="0.95" />
                  {/* crown */}
                  <path d="M34 44l9 11 17-24 17 24 9-11-5 15H39z" fill="url(#hhpHero)" stroke="#ecd27e" strokeWidth="1.2" strokeLinejoin="round" />
                  <circle cx="60" cy="26" r="4" fill="#ecd27e" />
                  <circle cx="32" cy="42" r="3" fill="#ecd27e" />
                  <circle cx="88" cy="42" r="3" fill="#ecd27e" />
                  <path d="M18 96h84" stroke="#fbf5ec" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
                </svg>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.15 }}
              className="absolute -left-2 bottom-16 animate-float sm:-left-6"
            >
              <div className="flex items-center gap-3 rounded-2xl bg-white/12 p-3 pr-5 shadow-card ring-1 ring-white/25 backdrop-blur-xl">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-espresso-950">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-cream">Heart of Lakeside</p>
                  <p className="text-[11px] text-gold-light">Steps from Phewa Lake (approx. 1 km)</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.4 }}
              className="absolute -right-2 top-16 animate-float sm:-right-6"
              style={{ animationDelay: '1.2s' }}
            >
              <div className="flex items-center gap-3 rounded-2xl bg-white/12 p-3 pr-5 shadow-card ring-1 ring-white/25 backdrop-blur-xl">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-espresso-950">
                  <UtensilsCrossed className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-cream">Restaurant On-Site</p>
                  <p className="text-[11px] text-gold-light">Dine in · Delivery · Pickup</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ---------- marquee ---------- */}
      <div className="relative z-10 overflow-hidden border-y border-white/10 bg-espresso-950/60 py-3 backdrop-blur">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-10">
              {[...MARQUEE, ...MARQUEE].map((t, i) => (
                <span
                  key={`${k}-${i}-${t}`}
                  className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-cream/55"
                >
                  {t} <span className="text-gold">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
