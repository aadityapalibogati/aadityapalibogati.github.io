import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BedDouble, UtensilsCrossed, CalendarDays, Users, User, Phone, Mail, CheckCircle2,
  XCircle, AlertTriangle, MessageCircle, Copy, Info, ArrowRight,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { useSite } from '../context/SiteContext';
import { useToast } from '../context/ToastContext';
import {
  formatNPR, uid, todayISO, addDaysISO, nightsBetween, formatDate, normalizePhone, isConfigured, cn,
} from '../lib/utils';
import { buildReservationMessage, buildWhatsAppUrl, whatsappConfigured } from '../lib/whatsapp';

const MEALS = ['Breakfast', 'Lunch', 'Dinner'];
const TIME_SLOTS = {
  Breakfast: ['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM'],
  Lunch: ['12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM'],
  Dinner: ['6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'],
};

const EMPTY_ROOM = {
  roomId: '', checkIn: '', checkOut: '', adults: 2, children: 0, rooms: 1,
  name: '', phone: '', email: '', requests: '',
};
const EMPTY_TABLE = {
  date: '', meal: 'Dinner', time: '7:00 PM', guests: 2,
  name: '', phone: '', email: '', requests: '',
};

function Field({ label, error, children, className = '' }) {
  return (
    <div className={className}>
      <label className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Success card                                                        */
/* ------------------------------------------------------------------ */
function SuccessCard({ reservation, settings, onReset }) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);
  const wa = whatsappConfigured(settings);
  const message = buildReservationMessage({ reservation, settings });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      toast.info('Reservation details copied.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <Reveal className="mx-auto max-w-2xl rounded-3xl bg-white p-7 text-center shadow-card ring-1 ring-espresso-950/8 sm:p-9">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-600">
        <CheckCircle2 className="h-9 w-9" />
      </span>
      <h2 className="mt-5 font-display text-2xl font-bold text-espresso-950">
        {reservation.kind === 'room' ? 'Room reservation requested' : 'Table reservation requested'}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-espresso-950/65">
        Your request has been saved to the hotel’s reservation book with reference{' '}
        <span className="font-mono font-bold text-caramel-dark">{reservation.reference}</span>.
      </p>

      <div className="mt-5 rounded-2xl bg-cream p-4 text-left text-sm ring-1 ring-espresso-950/8">
        {reservation.kind === 'room' ? (
          <ul className="flex flex-col gap-1.5 text-espresso-950/75">
            <li><strong>Room:</strong> {reservation.roomName}</li>
            <li><strong>Dates:</strong> {formatDate(reservation.checkIn)} → {formatDate(reservation.checkOut)} ({nightsBetween(reservation.checkIn, reservation.checkOut)} nights)</li>
            <li><strong>Guests:</strong> {reservation.adults} adult(s), {reservation.children} child(ren) · {reservation.rooms} room(s)</li>
          </ul>
        ) : (
          <ul className="flex flex-col gap-1.5 text-espresso-950/75">
            <li><strong>Date:</strong> {formatDate(reservation.date)}</li>
            <li><strong>Slot:</strong> {reservation.meal} at {reservation.time}</li>
            <li><strong>Guests:</strong> {reservation.guests}</li>
          </ul>
        )}
        <li className="mt-1.5"><strong>Name:</strong> {reservation.name} · {reservation.phone}</li>
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-amber-50 px-4 py-3 text-left text-xs leading-relaxed text-amber-800 ring-1 ring-amber-200">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          This is a <strong>request, not a confirmed booking</strong>. The hotel confirms availability by
          phone, e-mail or WhatsApp. Nothing has been charged.
        </span>
      </div>

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        {wa ? (
          <a
            href={buildWhatsAppUrl(settings.whatsapp, message)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary flex-1"
          >
            <MessageCircle className="h-4 w-4" /> Send to the hotel on WhatsApp
          </a>
        ) : (
          <div className="flex-1 rounded-2xl bg-espresso-950/5 px-4 py-3 text-xs text-espresso-950/60">
            WhatsApp is not configured yet — the hotel will contact you using the number you provided.
          </div>
        )}
        <button type="button" className="btn-outline flex-1" onClick={copy}>
          {copied ? <CheckCircle2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Copied!' : 'Copy details'}
        </button>
      </div>

      <button type="button" className="btn-ghost mt-4" onClick={onReset}>
        Make another reservation
      </button>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/*  Room tab                                                            */
/* ------------------------------------------------------------------ */
function RoomForm({ settings, seed, onDone }) {
  const { rooms, roomAvailability, addReservation } = useSite();
  const toast = useToast();
  const today = todayISO();

  const [form, setForm] = useState(() => ({
    ...EMPTY_ROOM,
    roomId: seed.room || rooms[0]?.id || '',
    checkIn: seed.in || '',
    checkOut: seed.out || '',
  }));
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [sending, setSending] = useState(false);

  const room = rooms.find((r) => r.id === form.roomId);
  const nights = nightsBetween(form.checkIn, form.checkOut);
  const availability =
    room && form.checkIn && form.checkOut && nights > 0
      ? roomAvailability(room.id, form.checkIn, form.checkOut, Number(form.rooms) || 1)
      : null;
  const estimate = nights * Number(room?.price || 0) * (Number(form.rooms) || 1);

  const set = (key) => (e) => {
    const value = e.target.value;
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'checkIn' && next.checkOut && next.checkOut <= value) next.checkOut = '';
      return next;
    });
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.roomId) next.roomId = 'Please choose a room category.';
    if (!form.checkIn) next.checkIn = 'Please choose a check-in date.';
    if (!form.checkOut) next.checkOut = 'Please choose a check-out date.';
    if (form.checkIn && form.checkOut && nights < 1) next.checkOut = 'Check-out must be after check-in.';
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (normalizePhone(form.phone).length < 7) next.phone = 'Please enter a valid phone number.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid e-mail.';
    if (availability && !availability.ok) next.checkIn = 'Not enough rooms free for these dates.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // double-booking guard — re-check at the moment of submission
    const fresh = roomAvailability(room.id, form.checkIn, form.checkOut, Number(form.rooms) || 1);
    if (!fresh.ok) {
      toast.error('Those dates were just taken — please choose different dates.', 'Availability changed');
      setErrors({ checkIn: 'These dates are no longer available.' });
      return;
    }
    setSending(true);
    const record = {
      id: uid('res'),
      reference: `HHP-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      kind: 'room',
      roomId: room.id,
      roomName: room.name,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      adults: Number(form.adults) || 1,
      children: Number(form.children) || 0,
      rooms: Number(form.rooms) || 1,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      requests: form.requests.trim(),
      status: 'pending',
      at: Date.now(),
    };
    addReservation(record);
    window.setTimeout(() => {
      setSending(false);
      setResult(record);
      toast.success('Reservation request saved — the hotel will confirm shortly.', 'Request received');
      onDone?.();
    }, 500);
  };

  if (result) {
    return <SuccessCard reservation={result} settings={settings} onReset={() => { setResult(null); setForm({ ...EMPTY_ROOM, roomId: rooms[0]?.id || '' }); }} />;
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-espresso-950/8 sm:p-7">
      <h2 className="font-display text-2xl font-bold text-espresso-950">Reserve a room</h2>
      <p className="mt-1 text-sm text-espresso-950/60">
        Live availability is checked twice — when you pick the dates and again when you submit — so a room
        can never be double booked.
      </p>

      {/* dates */}
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <Field label="Room category *" error={errors.roomId}>
          <select className="field" value={form.roomId} onChange={set('roomId')}>
            <option value="">Choose a room…</option>
            {rooms.map((r) => (
              <option key={r.id} value={r.id} disabled={!r.available}>
                {r.name} — {formatNPR(r.price)}/night{!r.available ? ' (unavailable)' : ''}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Check-in *" error={errors.checkIn}>
          <input type="date" className="field" min={today} value={form.checkIn} onChange={set('checkIn')} />
        </Field>
        <Field label="Check-out *" error={errors.checkOut}>
          <input
            type="date"
            className="field"
            min={form.checkIn ? addDaysISO(form.checkIn, 1) : today}
            value={form.checkOut}
            onChange={set('checkOut')}
          />
        </Field>
      </div>

      {/* live availability */}
      <AnimatePresence>
        {availability && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div
              className={cn(
                'mt-4 flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm',
                availability.ok
                  ? 'bg-green-50 text-green-800 ring-1 ring-green-200'
                  : 'bg-red-50 text-red-700 ring-1 ring-red-200',
              )}
            >
              {availability.ok ? <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 h-5 w-5 shrink-0" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0" />}
              <span>
                <strong>
                  {availability.free} of {availability.capacity}
                </strong>{' '}
                {room.name.toLowerCase()}s free for {nights} {nights === 1 ? 'night' : 'nights'} — you asked for{' '}
                {form.rooms}.
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* occupancy */}
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Field label="Rooms">
          <input type="number" min={1} max={10} className="field" value={form.rooms} onChange={set('rooms')} />
        </Field>
        <Field label="Adults">
          <input type="number" min={1} max={12} className="field" value={form.adults} onChange={set('adults')} />
        </Field>
        <Field label="Children">
          <input type="number" min={0} max={10} className="field" value={form.children} onChange={set('children')} />
        </Field>
      </div>

      {/* estimate */}
      {room && nights > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-espresso-950 px-5 py-4 text-cream">
          <div>
            <p className="text-xs text-cream/55">
              {formatNPR(room.price)} × {nights} {nights === 1 ? 'night' : 'nights'} × {form.rooms} room(s)
            </p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-gold-light">Sample estimate</p>
          </div>
          <p className="font-display text-2xl font-bold text-gold-light">{formatNPR(estimate)}</p>
        </div>
      )}

      {/* guest details */}
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <Field label="Full name *" error={errors.name}>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
            <input className="field !pl-10" placeholder="Guest name" value={form.name} onChange={set('name')} autoComplete="name" />
          </div>
        </Field>
        <Field label="Phone *" error={errors.phone}>
          <div className="relative">
            <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
            <input className="field !pl-10" placeholder="98XXXXXXXX" inputMode="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
          </div>
        </Field>
        <Field label="E-mail (optional)" error={errors.email}>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
            <input className="field !pl-10" placeholder="you@example.com" value={form.email} onChange={set('email')} autoComplete="email" />
          </div>
        </Field>
      </div>

      <Field label="Special requests" className="mt-4">
        <textarea
          rows={3}
          className="field resize-none"
          placeholder="Early check-in, high floor, extra bed, airport pickup…"
          value={form.requests}
          onChange={set('requests')}
        />
      </Field>

      <button type="submit" className="btn-gold mt-5 w-full" disabled={sending}>
        {sending ? 'Saving your request…' : (<><CalendarDays className="h-4 w-4" /> Request this reservation</>)}
      </button>

      <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-espresso-950/50">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        No payment is taken here. The hotel confirms your stay and the final rate by phone, e-mail or WhatsApp.
      </p>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  Table tab                                                           */
/* ------------------------------------------------------------------ */
function TableForm({ settings, onDone }) {
  const { tableAvailability, settings: site, addReservation } = useSite();
  const toast = useToast();
  const today = todayISO();

  const [form, setForm] = useState({ ...EMPTY_TABLE, date: addDaysISO(today, 1) });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [sending, setSending] = useState(false);

  const availability = form.date
    ? tableAvailability(form.date, form.meal, form.time, Number(form.guests) || 1)
    : null;

  const set = (key) => (e) => {
    setForm((prev) => {
      const next = { ...prev, [key]: e.target.value };
      if (key === 'meal') next.time = TIME_SLOTS[e.target.value][0];
      return next;
    });
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.date) next.date = 'Please choose a date.';
    if (form.date && form.date < today) next.date = 'Please choose a future date.';
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (normalizePhone(form.phone).length < 7) next.phone = 'Please enter a valid phone number.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid e-mail.';
    if (availability && !availability.ok) next.date = 'No tables free for this slot.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const fresh = tableAvailability(form.date, form.meal, form.time, Number(form.guests) || 1);
    if (!fresh.ok) {
      toast.error('That slot just filled up — please pick another time.', 'Availability changed');
      setErrors({ date: 'This slot is no longer available.' });
      return;
    }
    setSending(true);
    const record = {
      id: uid('tbl'),
      reference: `HHP-T-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      kind: 'table',
      date: form.date,
      meal: form.meal,
      time: form.time,
      guests: Number(form.guests) || 1,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      requests: form.requests.trim(),
      status: 'pending',
      at: Date.now(),
    };
    addReservation(record);
    window.setTimeout(() => {
      setSending(false);
      setResult(record);
      toast.success('Table request saved — the restaurant will confirm shortly.', 'Request received');
      onDone?.();
    }, 500);
  };

  if (result) {
    return <SuccessCard reservation={result} settings={settings} onReset={() => { setResult(null); setForm({ ...EMPTY_TABLE, date: addDaysISO(today, 1) }); }} />;
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-espresso-950/8 sm:p-7">
      <h2 className="font-display text-2xl font-bold text-espresso-950">Reserve a table</h2>
      <p className="mt-1 text-sm text-espresso-950/60">
        Tables are held per meal slot — the restaurant confirms every request personally.
        {site.tableCapacity ? ` Up to ${site.tableCapacity} tables per slot.` : ''}
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Date *" error={errors.date}>
          <input type="date" className="field" min={today} value={form.date} onChange={set('date')} />
        </Field>
        <Field label="Meal *">
          <select className="field" value={form.meal} onChange={set('meal')}>
            {MEALS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </Field>
        <Field label="Time *">
          <select className="field" value={form.time} onChange={set('time')}>
            {TIME_SLOTS[form.meal].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Number of guests *">
          <input type="number" min={1} max={40} className="field" value={form.guests} onChange={set('guests')} />
        </Field>
      </div>

      <AnimatePresence>
        {availability && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div
              className={cn(
                'mt-4 flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm',
                availability.ok
                  ? 'bg-green-50 text-green-800 ring-1 ring-green-200'
                  : 'bg-red-50 text-red-700 ring-1 ring-red-200',
              )}
            >
              {availability.ok ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0" />}
              <span>
                Needs <strong>{availability.needed}</strong> table(s) ·{' '}
                <strong>{availability.free}</strong> of {availability.capacity} free at {form.meal.toLowerCase()}{' '}
                on {formatDate(form.date)}.
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <Field label="Full name *" error={errors.name}>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
            <input className="field !pl-10" placeholder="Guest name" value={form.name} onChange={set('name')} autoComplete="name" />
          </div>
        </Field>
        <Field label="Phone *" error={errors.phone}>
          <div className="relative">
            <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
            <input className="field !pl-10" placeholder="98XXXXXXXX" inputMode="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
          </div>
        </Field>
        <Field label="E-mail (optional)" error={errors.email}>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
            <input className="field !pl-10" placeholder="you@example.com" value={form.email} onChange={set('email')} autoComplete="email" />
          </div>
        </Field>
      </div>

      <Field label="Occasion / special requests" className="mt-4">
        <textarea
          rows={3}
          className="field resize-none"
          placeholder="Birthday, window table, high chair, dietary needs…"
          value={form.requests}
          onChange={set('requests')}
        />
      </Field>

      <button type="submit" className="btn-gold mt-5 w-full" disabled={sending}>
        {sending ? 'Saving your request…' : (<><UtensilsCrossed className="h-4 w-4" /> Request this table</>)}
      </button>

      <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-espresso-950/50">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Your table is held once the restaurant replies to confirm. Requests are never auto-accepted.
      </p>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                                */
/* ------------------------------------------------------------------ */
export default function Reservations() {
  const { settings } = useSite();
  const [params] = useSearchParams();
  const [tab, setTab] = useState('room');
  const seed = { room: params.get('room') || '', in: params.get('in') || '', out: params.get('out') || '' };

  const TABS = [
    { id: 'room', label: 'Room Reservation', icon: BedDouble },
    { id: 'table', label: 'Table Reservation', icon: UtensilsCrossed },
  ];

  return (
    <main>
      <PageHeader
        eyebrow="Book With Us"
        title="Reservations"
        subtitle="Two simple forms — one for a room, one for a table — both protected by live availability so nothing is ever double booked."
        crumbs={[{ label: 'Reservations' }]}
      />

      <div className="container-x py-14 sm:py-20">
        {/* tabs */}
        <Reveal className="mx-auto mb-9 flex w-full max-w-lg gap-2 rounded-full bg-white p-2 shadow-soft ring-1 ring-espresso-950/8">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                'relative flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition',
                tab === t.id ? 'text-espresso-950' : 'text-espresso-950/55 hover:text-espresso-950',
              )}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="res-tab"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-gold-light/80 to-caramel/40 ring-1 ring-gold/50"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            {tab === 'room' ? (
              <RoomForm settings={settings} seed={seed} />
            ) : (
              <TableForm settings={settings} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* help strip */}
        <Reveal delay={0.15} className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
          {[
            { title: 'Need help?', text: 'Call or WhatsApp the front desk — details are on our Contact page.', to: '/contact', cta: 'Contact us' },
            { title: 'Planning a table?', text: 'Browse the restaurant menu before you reserve your slot.', to: '/menu', cta: 'Food menu' },
            { title: 'Group bookings', text: 'For 10+ guests or events, send a message and we will arrange it.', to: '/contact', cta: 'Enquire' },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl bg-white p-5 shadow-soft ring-1 ring-espresso-950/8">
              <p className="font-display text-base font-bold text-espresso-950">{c.title}</p>
              <p className="mt-1.5 text-sm text-espresso-950/60">{c.text}</p>
              <Link to={c.to} className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-caramel-dark hover:underline">
                {c.cta} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </Reveal>
      </div>
    </main>
  );
}
