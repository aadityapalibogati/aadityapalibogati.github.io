import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Package, Tags, ClipboardList, Inbox, CalendarCheck, BedDouble, Star,
  Wallet, Settings as SettingsIcon, LogOut, ExternalLink, Lock, KeyRound, ShieldCheck, Eye, EyeOff, Loader2,
} from 'lucide-react';
import { LogoMark } from '../components/Logo';
import { useSite } from '../context/SiteContext';
import { cn } from '../lib/utils';
import {
  credentialExists, createCredential, verifyCredential, validatePin, sessionValid,
  openSession, endSession, lockedFor,
} from '../lib/auth';

import OverviewPanel from '../admin/OverviewPanel';
import OrdersPanel from '../admin/OrdersPanel';
import ReservationsPanel from '../admin/ReservationsPanel';
import RoomsPanel from '../admin/RoomsPanel';
import ProductsPanel from '../admin/ProductsPanel';
import PaymentsPanel from '../admin/PaymentsPanel';
import OffersPanel from '../admin/OffersPanel';
import InboxPanel from '../admin/InboxPanel';
import ReviewsPanel from '../admin/ReviewsPanel';
import SettingsPanel from '../admin/SettingsPanel';

const NAV = [
  { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', Icon: ClipboardList },
  { id: 'reservations', label: 'Reservations', Icon: CalendarCheck },
  { id: 'rooms', label: 'Rooms', Icon: BedDouble },
  { id: 'products', label: 'Menu', Icon: Package },
  { id: 'payments', label: 'Payments', Icon: Wallet },
  { id: 'reviews', label: 'Reviews', Icon: Star },
  { id: 'inbox', label: 'Inbox', Icon: Inbox },
  { id: 'offers', label: 'Offers', Icon: Tags },
  { id: 'settings', label: 'Settings', Icon: SettingsIcon },
];

/* ------------------------------------------------------------------ auth -- */
function AuthGate({ onAuthed }) {
  const [mode, setMode] = useState(credentialExists() ? 'login' : 'create');
  const [pin, setPin] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');

    if (mode === 'create') {
      const invalid = validatePin(pin);
      if (invalid) {
        setBusy(false);
        return setError(invalid);
      }
      if (pin !== confirm) {
        setBusy(false);
        return setError('PINs do not match.');
      }
      const res = await createCredential(pin);
      setBusy(false);
      if (!res.ok) return setError(res.error || 'Could not create the PIN.');
      onAuthed();
      return;
    }

    const res = await verifyCredential(pin);
    setBusy(false);
    if (!res.ok) {
      setError(res.error || 'Incorrect PIN.');
      setPin('');
      return;
    }
    onAuthed();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-espresso-950 px-4 py-10">
      <div className="absolute inset-0 grain opacity-40" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md rounded-3xl bg-cream p-7 shadow-card sm:p-9"
      >
        <div className="flex items-center gap-3">
          <LogoMark size={48} />
          <div>
            <p className="font-display text-lg font-bold text-espresso-950">Owner Dashboard</p>
            <p className="text-xs uppercase tracking-[0.2em] text-caramel-dark">
              {mode === 'create' ? 'First-time setup' : 'Secure login'}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-cream-deep p-3.5 text-xs leading-relaxed text-espresso-950/70">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
          <span>
            Only a salted hash of your PIN is stored — the plain PIN is never written into the
            website code. For public hosting, connect Firebase Authentication for server-side login.
          </span>
        </div>

        <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
          <div>
            <label className="label" htmlFor="admin-pin">
              {mode === 'create' ? 'Create an admin PIN (6+ characters)' : 'Enter your admin PIN'}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
              <input
                id="admin-pin"
                type={show ? 'text' : 'password'}
                className="field !pl-10 !pr-11"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError('');
                }}
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? 'Hide PIN' : 'Show PIN'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso-950/40 hover:text-espresso-950"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mode === 'create' && (
            <div>
              <label className="label" htmlFor="admin-pin2">Repeat PIN</label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
                <input
                  id="admin-pin2"
                  type={show ? 'text' : 'password'}
                  className="field !pl-10"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="new-password"
                />
              </div>
            </div>
          )}

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-600 ring-1 ring-red-200"
            >
              {error}
            </motion.p>
          )}

          <button type="submit" className="btn-primary w-full" disabled={busy}>
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Verifying…
              </>
            ) : mode === 'create' ? (
              <>
                <ShieldCheck className="h-4 w-4" /> Create admin PIN
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" /> Unlock dashboard
              </>
            )}
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between text-xs text-espresso-950/55">
          {!credentialExists() ? (
            <button
              type="button"
              className="underline underline-offset-4 hover:text-espresso-950"
              onClick={() => {
                setMode(mode === 'create' ? 'login' : 'create');
                setError('');
              }}
            >
              {mode === 'create' ? 'I already have a PIN' : 'Create the first admin PIN'}
            </button>
          ) : (
            <span className="max-w-[58%] leading-relaxed">
              Forgot your PIN? Clear this site’s browser data to set a new one — export a backup from
              Admin → Settings first.
            </span>
          )}
          <Link to="/" className="inline-flex items-center gap-1 hover:text-espresso-950">
            <ExternalLink className="h-3.5 w-3.5" /> Back to website
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

/* ----------------------------------------------------------------- shell -- */
export default function Admin() {
  const { orders, reservations, messages, reviews, products } = useSite();
  const [authed, setAuthed] = useState(() => sessionValid());
  const [tab, setTab] = useState('overview');
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    if (authed) openSession();
  }, [authed]);

  const unlock = () => {
    setAuthed(true);
    setTab('overview');
  };

  const logout = () => {
    endSession();
    setAuthed(false);
  };

  if (!authed) return <AuthGate onAuthed={unlock} />;

  const go = setTab;

  const badges = {
    orders: orders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled').length,
    reservations: reservations.filter((r) => r.status === 'pending').length,
    inbox: messages.filter((m) => m.status === 'new').length,
    reviews: reviews.filter((r) => r.approved === false).length,
    products: products.filter((p) => !p.available).length,
  };

  const panels = {
    overview: <OverviewPanel go={go} />,
    orders: <OrdersPanel />,
    reservations: <ReservationsPanel />,
    rooms: <RoomsPanel />,
    products: <ProductsPanel />,
    payments: <PaymentsPanel />,
    reviews: <ReviewsPanel />,
    inbox: <InboxPanel />,
    offers: <OffersPanel />,
    settings: <SettingsPanel />,
  };

  return (
    <div className="min-h-screen bg-cream-soft lg:flex">
      {/* ---------- sidebar ---------- */}
      <aside className="hidden w-64 shrink-0 flex-col bg-espresso-950 px-4 py-6 lg:flex">
        <div className="flex items-center gap-3 px-2">
          <LogoMark size={42} />
          <div>
            <p className="font-display text-sm font-bold text-cream">Hotel Himalayan Palace</p>
            <p className="text-[9px] uppercase tracking-[0.22em] text-gold-light">Admin Dashboard</p>
          </div>
        </div>

        <nav className="mt-8 flex flex-col gap-1.5">
          {NAV.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => go(id)}
              className={cn(
                'relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
                tab === id ? 'bg-gold text-espresso-950' : 'text-cream/65 hover:bg-white/8 hover:text-cream',
              )}
            >
              <Icon className="h-4.5 w-4.5 h-5 w-5" />
              {label}
              {badges[id] > 0 && (
                <span
                  className={cn(
                    'ml-auto grid h-5 min-w-[1.25rem] place-items-center rounded-full px-1 text-[10px] font-bold',
                    tab === id ? 'bg-espresso-950 text-gold-light' : 'bg-caramel text-white',
                  )}
                >
                  {badges[id]}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-2 pt-6">
          <Link to="/" className="btn border border-white/15 text-cream hover:bg-white/10">
            <ExternalLink className="h-4 w-4" /> View website
          </Link>
          <button type="button" className="btn bg-white/8 text-cream/75 hover:bg-white/15" onClick={logout}>
            <LogOut className="h-4 w-4" /> Lock dashboard
          </button>
        </div>
      </aside>

      {/* ---------- main ---------- */}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-40 border-b border-espresso-950/8 bg-cream/90 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-xl bg-espresso-950 text-cream lg:hidden"
                onClick={() => setMobileNav((v) => !v)}
                aria-label="Toggle navigation"
              >
                <LayoutDashboard className="h-5 w-5" />
              </button>
              <div>
                <h1 className="font-display text-lg font-bold text-espresso-950">
                  {NAV.find((n) => n.id === tab)?.label}
                </h1>
                <p className="text-[11px] uppercase tracking-wider text-espresso-950/45">
                  Hotel Himalayan Palace
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link to="/" className="btn-ghost !px-3 !py-2 !text-xs">
                <ExternalLink className="h-4 w-4" /> <span className="hidden sm:inline">View site</span>
              </Link>
              <button type="button" className="btn-ghost !px-3 !py-2 !text-xs" onClick={logout}>
                <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Lock</span>
              </button>
            </div>
          </div>

          {/* mobile tabs */}
          {mobileNav && (
            <div className="flex gap-2 overflow-x-auto border-t border-espresso-950/8 px-4 py-3 no-scrollbar lg:hidden">
              {NAV.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    go(id);
                    setMobileNav(false);
                  }}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition',
                    tab === id ? 'bg-espresso-950 text-cream' : 'bg-white text-espresso-950/65',
                  )}
                >
                  {label}
                  {badges[id] > 0 && ` (${badges[id]})`}
                </button>
              ))}
            </div>
          )}
        </header>

        <main className="p-4 sm:p-6 lg:p-8">{panels[tab]}</main>
      </div>
    </div>
  );
}
