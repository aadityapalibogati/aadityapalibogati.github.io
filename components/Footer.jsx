import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Facebook, Instagram, Youtube, MessageCircle, Phone, Mail, MapPin, Clock,
  CheckCircle2, Send, ArrowUpRight, Map,
} from 'lucide-react';
import Logo from './Logo';
import { useSite } from '../context/SiteContext';
import { isConfigured, cn } from '../lib/utils';

const SOCIALS = [
  { key: 'facebook', label: 'Facebook', Icon: Facebook },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
  { key: 'tiktok', label: 'TikTok', Icon: null },
  { key: 'youtube', label: 'YouTube', Icon: Youtube },
  { key: 'messenger', label: 'Messenger', Icon: MessageCircle },
  { key: 'whatsapp', label: 'WhatsApp', Icon: MessageCircle },
];

function TikTokIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.85-2.48V9.75a5.68 5.68 0 1 0 4.94 5.62V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.24-1.48z" />
    </svg>
  );
}

const EXPLORE = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Rooms & Suites', '/rooms'],
  ['Restaurant', '/restaurant'],
  ['Food Menu', '/menu'],
  ['Gallery', '/gallery'],
  ['Facilities', '/facilities'],
];

const STAY = [
  ['Book a Room', '/reservations'],
  ['Reserve a Table', '/reservations'],
  ['Order Online', '/menu'],
  ['Track My Order', '/orders'],
  ['Local Area Guide', '/area-guide'],
  ['FAQ', '/faq'],
  ['Contact Us', '/contact'],
];

const POLICIES = [
  ['Privacy Policy', 'privacy'],
  ['Terms & Conditions', 'terms'],
  ['Cancellation Policy', 'cancellation'],
  ['Refund Policy', 'refund'],
  ['Hotel Rules', 'rules'],
];

export default function Footer() {
  const { settings, addSubscriber } = useSite();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const contactReady = isConfigured(settings.phone) || isConfigured(settings.email);
  const configuredSocials = SOCIALS.filter((s) => isConfigured(settings.social[s.key]));

  const subscribe = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;

    if (isConfigured(settings.newsletterEndpoint)) {
      try {
        await fetch(settings.newsletterEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
      } catch {
        /* network failure — still keep a local record for the owner */
      }
    }
    addSubscriber(email);
    setSubscribed(true);
    setEmail('');
    window.setTimeout(() => setSubscribed(false), 4000);
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    settings.mapQuery || settings.address,
  )}`;

  return (
    <footer className="relative overflow-hidden bg-espresso-950 text-cream">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="container-x grid gap-12 py-14 lg:grid-cols-12 lg:py-18">
        {/* ---------- brand ---------- */}
        <div className="lg:col-span-4">
          <Logo light size={52} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60">
            {settings.tagline}. Comfortable rooms and suites, an on-site restaurant and warm
            Nepali hospitality — right in the heart of Lakeside, Pokhara.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {SOCIALS.map(({ key, label, Icon }) => {
              const href = settings.social[key];
              const ready = isConfigured(href);
              const Glyph = key === 'tiktok' ? TikTokIcon : Icon;
              if (!Glyph) return null;
              return ready ? (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Visit our ${label}`}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/8 text-cream/80 ring-1 ring-white/12 transition hover:-translate-y-1 hover:bg-gold hover:text-espresso-950"
                >
                  <Glyph className="h-5 w-5" />
                </a>
              ) : (
                <span
                  key={key}
                  title={`${label} link not configured yet — owner can add it in Admin → Settings`}
                  className="grid h-10 w-10 cursor-not-allowed place-items-center rounded-full bg-white/5 text-cream/30 ring-1 ring-white/8"
                >
                  <Glyph className="h-5 w-5" />
                  <span className="sr-only">{label} (not configured yet)</span>
                </span>
              );
            })}
          </div>
          {configuredSocials.length === 0 && (
            <p className="mt-3 text-[11px] uppercase tracking-wider text-cream/35">
              Social links activate once the owner adds them
            </p>
          )}
        </div>

        {/* ---------- explore ---------- */}
        <nav className="lg:col-span-2" aria-label="Explore">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold-light">Explore</h3>
          <ul className="flex flex-col gap-2.5 text-sm text-cream/65">
            {EXPLORE.map(([label, to]) => (
              <li key={to + label}>
                <Link to={to} className="transition hover:text-gold-light">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* ---------- stay ---------- */}
        <nav className="lg:col-span-2" aria-label="Stay with us">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold-light">Stay</h3>
          <ul className="flex flex-col gap-2.5 text-sm text-cream/65">
            {STAY.map(([label, to]) => (
              <li key={to + label}>
                <Link to={to} className="transition hover:text-gold-light">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* ---------- visit ---------- */}
        <div className="lg:col-span-2">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold-light">Visit Us</h3>
          <ul className="flex flex-col gap-3 text-sm text-cream/65">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
              <span>
                {isConfigured(settings.address) ? (
                  settings.address
                ) : (
                  <span className="text-cream/40">Address — add in Admin → Settings</span>
                )}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
              {isConfigured(settings.phone) ? (
                <a href={`tel:${settings.phone.replace(/\s/g, '')}`} className="hover:text-gold-light">
                  {settings.phone}
                </a>
              ) : (
                <span className="text-cream/40">Phone number — add in Admin → Settings</span>
              )}
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
              {isConfigured(settings.email) ? (
                <a href={`mailto:${settings.email}`} className="hover:text-gold-light">
                  {settings.email}
                </a>
              ) : (
                <span className="text-cream/40">Email — add in Admin → Settings</span>
              )}
            </li>
            <li className="flex gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
              <span>
                {settings.hours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days}: {h.open}
                    {h.close ? ` – ${h.close}` : ''}
                  </span>
                ))}
              </span>
            </li>
            <li>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-gold-light transition hover:underline"
              >
                <Map className="h-4 w-4" /> Open in Google Maps
              </a>
            </li>
          </ul>
        </div>

        {/* ---------- newsletter + policies ---------- */}
        <div className="lg:col-span-2">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold-light">
            Stay Updated
          </h3>
          <p className="text-sm text-cream/60">Offers, seasonal menus and travel tips — no spam.</p>

          <form onSubmit={subscribe} className="mt-4">
            <div className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address"
                className="min-w-0 flex-1 rounded-full border border-white/12 bg-white/8 px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-light to-caramel text-espresso-950 transition hover:scale-105"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-2 min-h-[1.25rem] text-xs">
              {subscribed && (
                <motion.span
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-1.5 text-green-400"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Thank you — you're on the list!
                </motion.span>
              )}
            </div>
          </form>

          <ul className="mt-5 flex flex-col gap-2 text-[13px] text-cream/55">
            {POLICIES.map(([label, key]) => (
              <li key={key}>
                <Link to={`/policies/${key}`} className="transition hover:text-gold-light">
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {contactReady && (
            <a
              href={
                isConfigured(settings.whatsapp)
                  ? `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`
                  : `tel:${(settings.phone || '').replace(/\s/g, '')}`
              }
              target={isConfigured(settings.whatsapp) ? '_blank' : undefined}
              rel="noreferrer"
              className="btn mt-4 w-full border border-gold/40 text-gold-light hover:bg-gold hover:text-espresso-950"
            >
              <MessageCircle className="h-4 w-4" /> Chat with us
            </a>
          )}
        </div>
      </div>

      {/* ---------- bottom bar ---------- */}
      <div className="border-t border-white/8">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/45 sm:flex-row">
          <p>© 2026 Hotel Himalayan Palace. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/policies/privacy" className="transition hover:text-gold-light">
              Privacy
            </Link>
            <Link to="/policies/terms" className="transition hover:text-gold-light">
              Terms
            </Link>
            <Link to="/payments" className="transition hover:text-gold-light">
              Payments
            </Link>
            <Link to="/admin" className="inline-flex items-center gap-1 transition hover:text-gold-light">
              Admin <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
