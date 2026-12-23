import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, BedDouble, Users, Maximize, Eye, CalendarCheck, ChevronLeft, ChevronRight,
  CheckCircle2, XCircle, ArrowRight, Wifi, BadgeCheck, Info,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';
import { useSite } from '../context/SiteContext';
import { formatNPR, todayISO, addDaysISO, nightsBetween, formatDate, cn } from '../lib/utils';

/* ------------------------------------------------------------------ */
/*  Availability calendar (month grid, marks booked nights)            */
/* ------------------------------------------------------------------ */
function AvailabilityCalendar({ roomId, checkIn, checkOut, onPick }) {
  const { bookedNights } = useSite();
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const booked = useMemo(() => new Set(bookedNights(roomId)), [bookedNights, roomId]);
  const today = todayISO();

  const year = month.getFullYear();
  const m = month.getMonth();
  const firstDay = new Date(year, m, 1).getDay(); // 0 = Sun
  const daysInMonth = new Date(year, m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(`${year}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
  }

  const isPast = (iso) => iso < today;
  const isBooked = (iso) => booked.has(iso);
  const isSelected = (iso) => iso === checkIn || iso === (checkOut ? addDaysISO(checkOut, -1) : '');
  const inRange = (iso) => checkIn && checkOut && iso > checkIn && iso < checkOut;

  const step = (dir) => setMonth(new Date(year, m + dir, 1));

  const minMonth = (() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1).getTime();
  })();

  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-espresso-950/8">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={month.getTime() <= minMonth}
          aria-label="Previous month"
          className="grid h-8 w-8 place-items-center rounded-full bg-espresso-950/5 transition hover:bg-espresso-950/10 disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <p className="font-display text-sm font-bold text-espresso-950">
          {month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
        </p>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next month"
          className="grid h-8 w-8 place-items-center rounded-full bg-espresso-950/5 transition hover:bg-espresso-950/10"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-wider text-espresso-950/40">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <span key={`${d}-${i}`}>{d}</span>
        ))}
      </div>

      <div className="mt-1.5 grid grid-cols-7 gap-1">
        {cells.map((iso, i) => {
          if (!iso) return <span key={`pad-${i}`} />;
          const past = isPast(iso);
          const bookedDay = isBooked(iso);
          const disabled = past || bookedDay;
          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              onClick={() => onPick(iso)}
              title={
                bookedDay
                  ? 'Already booked'
                  : past
                    ? 'Past date'
                    : 'Available — click to set as check-in / check-out'
              }
              className={cn(
                'aspect-square rounded-lg text-xs font-medium transition',
                disabled && 'cursor-not-allowed',
                past && 'text-espresso-950/20',
                bookedDay && 'bg-red-100 text-red-500 line-through',
                !disabled && !isSelected(iso) && !inRange(iso) && 'bg-cream-soft text-espresso-950/75 hover:bg-gold/25',
                inRange(iso) && 'bg-gold/20 text-espresso-950',
                isSelected(iso) && 'bg-espresso-950 font-bold text-cream',
              )}
            >
              {Number(iso.slice(-2))}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap gap-3 border-t border-espresso-950/8 pt-3 text-[10px] font-medium text-espresso-950/55">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-cream-soft ring-1 ring-espresso-950/10" /> Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-red-100" /> Booked
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-espresso-950" /> Selected
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Room details modal                                                 */
/* ------------------------------------------------------------------ */
function RoomModal({ room, onClose }) {
  const navigate = useNavigate();
  const { roomAvailability, settings } = useSite();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [imgIndex, setImgIndex] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const nights = nightsBetween(checkIn, checkOut);
  const availability = checkIn && checkOut && nights > 0 ? roomAvailability(room.id, checkIn, checkOut, 1) : null;
  const estimate = nights * Number(room.price || 0);

  const pick = (iso) => {
    setTouched(true);
    if (!checkIn || (checkIn && checkOut) || iso <= checkIn) {
      setCheckIn(iso);
      setCheckOut('');
    } else {
      setCheckOut(iso);
    }
  };

  const book = () => {
    if (!availability?.ok) return;
    const params = new URLSearchParams({ room: room.id, in: checkIn, out: checkOut });
    onClose();
    navigate(`/reservations?${params.toString()}`);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[88] flex items-end justify-center bg-espresso-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${room.name} details`}
    >
      <motion.div
        className="max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-cream shadow-card sm:rounded-3xl"
        initial={{ y: 60, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-espresso-950/10 bg-cream/95 px-5 py-4 backdrop-blur">
          <div>
            <h2 className="font-display text-xl font-bold text-espresso-950">{room.name}</h2>
            <p className="text-xs text-espresso-950/55">
              {formatNPR(room.price)} / night · sample rate, confirmed by the hotel
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close room details"
            className="grid h-10 w-10 place-items-center rounded-full bg-espresso-950/5 transition hover:bg-espresso-950/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-2">
          {/* gallery + copy */}
          <div>
            <div className="relative overflow-hidden rounded-2xl">
              <SmartImage
                src={room.images?.[imgIndex]}
                alt={`${room.name} photo ${imgIndex + 1}`}
                ratio="aspect-[4/3]"
              />
              {room.images?.length > 1 && (
                <div className="absolute inset-x-3 bottom-3 flex justify-center gap-1.5">
                  {room.images.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setImgIndex(i)}
                      aria-label={`Show photo ${i + 1}`}
                      className={cn(
                        'h-2 rounded-full transition-all',
                        i === imgIndex ? 'w-6 bg-gold' : 'w-2 bg-white/70',
                      )}
                    />
                  ))}
                </div>
              )}
              <span className="absolute left-3 top-3 rounded-full bg-espresso-950/75 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-cream ring-1 ring-white/15">
                Placeholder photo
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-espresso-950/70">{room.description}</p>

            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
              {[
                { icon: BedDouble, label: room.bed },
                { icon: Users, label: `Up to ${room.occupancy} guests` },
                { icon: Maximize, label: room.size },
                { icon: Eye, label: room.view },
              ].map((s) => (
                <span
                  key={s.label}
                  className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 font-medium text-espresso-950/75 ring-1 ring-espresso-950/8"
                >
                  <s.icon className="h-4 w-4 shrink-0 text-caramel-dark" /> {s.label}
                </span>
              ))}
            </div>

            <div className="mt-4">
              <p className="label">Amenities</p>
              <div className="flex flex-wrap gap-1.5">
                {room.amenities?.map((a) => (
                  <span
                    key={a}
                    className="inline-flex items-center gap-1 rounded-full bg-gold/12 px-3 py-1.5 text-[11px] font-semibold text-caramel-dark ring-1 ring-gold/35"
                  >
                    <CheckCircle2 className="h-3 w-3" /> {a}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* availability */}
          <div>
            <p className="label">Check live availability</p>
            <AvailabilityCalendar roomId={room.id} checkIn={checkIn} checkOut={checkOut} onPick={pick} />

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white px-3.5 py-3 ring-1 ring-espresso-950/8">
                <p className="text-[10px] font-bold uppercase tracking-wider text-espresso-950/45">Check-in</p>
                <p className="mt-0.5 text-sm font-semibold text-espresso-950">
                  {checkIn ? formatDate(checkIn) : 'Select a date'}
                </p>
              </div>
              <div className="rounded-xl bg-white px-3.5 py-3 ring-1 ring-espresso-950/8">
                <p className="text-[10px] font-bold uppercase tracking-wider text-espresso-950/45">Check-out</p>
                <p className="mt-0.5 text-sm font-semibold text-espresso-950">
                  {checkOut ? formatDate(checkOut) : 'Select a date'}
                </p>
              </div>
            </div>

            {availability && (
              <div
                className={cn(
                  'mt-3 flex items-start gap-2.5 rounded-xl px-3.5 py-3 text-xs',
                  availability.ok
                    ? 'bg-green-50 text-green-800 ring-1 ring-green-200'
                    : 'bg-red-50 text-red-700 ring-1 ring-red-200',
                )}
              >
                {availability.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <XCircle className="mt-0.5 h-4 w-4 shrink-0" />}
                <span>
                  <strong>
                    {availability.free} of {availability.capacity}
                  </strong>{' '}
                  {room.name.toLowerCase()}s free for {nights} {nights === 1 ? 'night' : 'nights'}.
                  {availability.ok ? ' You can request this stay.' : ' Please try different dates.'}
                </span>
              </div>
            )}

            {checkIn && checkOut && nights > 0 && availability?.ok && (
              <div className="mt-3 rounded-xl bg-espresso-950 px-4 py-3.5 text-cream">
                <div className="flex items-center justify-between text-xs text-cream/60">
                  <span>
                    {formatNPR(room.price)} × {nights} {nights === 1 ? 'night' : 'nights'}
                  </span>
                  <span>estimate</span>
                </div>
                <div className="mt-1 flex items-end justify-between">
                  <p className="font-display text-xl font-bold text-gold-light">{formatNPR(estimate)}</p>
                  <p className="text-[10px] text-cream/45">Final rate confirmed by the hotel</p>
                </div>
              </div>
            )}

            <button type="button" className="btn-gold mt-4 w-full" onClick={book} disabled={!availability?.ok}>
              {availability?.ok ? (
                <>
                  <CalendarCheck className="h-4 w-4" /> Book these dates
                </>
              ) : (
                <>
                  <Info className="h-4 w-4" /> Pick available dates first
                </>
              )}
            </button>
            <p className="mt-2 text-center text-[11px] text-espresso-950/45">
              Rates are samples — {settings.brandName} confirms the final amount before your stay is locked in.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                                */
/* ------------------------------------------------------------------ */
export default function Rooms() {
  const { rooms } = useSite();
  const [params, setParams] = useSearchParams();
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const id = params.get('room');
    if (id && rooms.some((r) => r.id === id)) setOpenId(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const openRoom = (id) => {
    setOpenId(id);
    const next = new URLSearchParams(params);
    next.set('room', id);
    setParams(next, { replace: true });
  };
  const closeRoom = () => {
    setOpenId(null);
    const next = new URLSearchParams(params);
    next.delete('room');
    setParams(next, { replace: true });
  };

  const active = rooms.find((r) => r.id === openId) || null;

  return (
    <main>
      <PageHeader
        eyebrow="Accommodation"
        title="Rooms & Suites"
        subtitle="Five categories of rooms in the heart of Lakeside — check live availability, see sample rates and book your dates in minutes."
        crumbs={[{ label: 'Rooms & Suites' }]}
      />

      <div className="container-x py-14 sm:py-20">
        <Reveal className="mb-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-white px-5 py-3.5 text-center text-xs text-espresso-950/60 ring-1 ring-espresso-950/8">
          <Info className="h-4 w-4 text-caramel-dark" />
          All prices are editable samples in NPR. The hotel confirms the final rate when your reservation is accepted.
        </Reveal>

        <div className="grid gap-7 md:grid-cols-2">
          {rooms.map((room, i) => (
            <Reveal key={room.id} delay={(i % 2) * 0.1} variant="zoom" className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-espresso-950/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-card">
                <div className="relative">
                  <SmartImage
                    src={room.images?.[0]}
                    alt={room.name}
                    ratio="aspect-[16/10]"
                    imgClassName="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-espresso-950/90 to-transparent p-4">
                    <div>
                      <h2 className="font-display text-xl font-bold text-cream">{room.name}</h2>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                        {room.count} rooms · sample rate
                      </p>
                    </div>
                    <p className="shrink-0 rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold text-espresso-950">
                      {formatNPR(room.price)}<span className="font-medium">/night</span>
                    </p>
                  </div>
                  {room.featured && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-espresso-950">
                      <BadgeCheck className="h-3.5 w-3.5 text-caramel-dark" /> Popular
                    </span>
                  )}
                  {!room.available && (
                    <span className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Unavailable
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-display text-sm italic text-caramel-dark">{room.tagline}</p>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-espresso-950/65">{room.description}</p>

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-espresso-950/60">
                    <span className="flex items-center gap-1.5"><BedDouble className="h-3.5 w-3.5 text-caramel-dark" /> {room.bed}</span>
                    <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-caramel-dark" /> Up to {room.occupancy}</span>
                    <span className="flex items-center gap-1.5"><Maximize className="h-3.5 w-3.5 text-caramel-dark" /> {room.size}</span>
                    <span className="flex items-center gap-1.5"><Eye className="h-3.5 w-3.5 text-caramel-dark" /> {room.view}</span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {room.amenities?.slice(0, 5).map((a) => (
                      <span key={a} className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-semibold text-espresso-950/60 ring-1 ring-espresso-950/8">
                        {a}
                      </span>
                    ))}
                    {room.amenities?.length > 5 && (
                      <span className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-semibold text-espresso-950/45 ring-1 ring-espresso-950/8">
                        +{room.amenities.length - 5} more
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex gap-2.5">
                    <button type="button" className="btn-primary flex-1 !py-2.5 !text-xs" onClick={() => openRoom(room.id)}>
                      View details &amp; calendar
                    </button>
                    <Link
                      to={`/reservations?room=${room.id}`}
                      className="btn-outline flex-1 !py-2.5 !text-xs"
                    >
                      Book Now <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>{active && <RoomModal room={active} onClose={closeRoom} />}</AnimatePresence>
    </main>
  );
}
