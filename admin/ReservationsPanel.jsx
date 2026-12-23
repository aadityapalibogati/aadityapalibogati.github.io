import React, { useMemo, useState } from 'react';
import { BedDouble, Utensils, Phone, Mail, Check, Ban, Trash2, Clock } from 'lucide-react';
import { PanelTitle, EmptyState, Modal } from './ui';
import { useSite } from '../context/SiteContext';
import { cn, normalizePhone, nightsBetween, formatDate } from '../lib/utils';
import { reservationStatusLabel, reservationStatusClass } from '../lib/status';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'tables', label: 'Tables' },
  { id: 'pending', label: 'Pending' },
  { id: 'confirmed', label: 'Confirmed' },
  { id: 'cancelled', label: 'Cancelled' },
];

export default function ReservationsPanel() {
  const {
    reservations,
    updateReservationStatus,
    deleteReservation,
    roomAvailability,
    tableAvailability,
  } = useSite();
  const [tab, setTab] = useState('all');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const counts = useMemo(() => {
    const by = (fn) => reservations.filter(fn).length;
    return {
      all: reservations.length,
      rooms: by((r) => r.kind === 'room'),
      tables: by((r) => r.kind === 'table'),
      pending: by((r) => r.status === 'pending'),
      confirmed: by((r) => r.status === 'confirmed'),
      cancelled: by((r) => r.status === 'cancelled'),
    };
  }, [reservations]);

  const list = reservations.filter((r) => {
    if (tab === 'all') return true;
    if (tab === 'rooms') return r.kind === 'room';
    if (tab === 'tables') return r.kind === 'table';
    return r.status === tab;
  });

  return (
    <div>
      <PanelTitle
        title="Reservations"
        subtitle="Room bookings and table reservations in one place — live availability prevents double bookings."
      />

      <div className="mb-5 flex gap-2 overflow-x-auto no-scrollbar">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              'shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition',
              tab === id ? 'bg-espresso-950 text-cream' : 'bg-white text-espresso-950/65 ring-1 ring-espresso-950/8',
            )}
          >
            {label} ({counts[id]})
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyState
          title="No reservations in this view"
          text="Requests from the website’s Reservations page appear here the moment a guest submits them — both room stays and restaurant tables."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.map((r) => {
            const isRoom = r.kind === 'room';
            const digits = normalizePhone(r.phone);
            const telOk = digits.length >= 7;
            const nights = isRoom ? nightsBetween(r.checkIn, r.checkOut) : 0;
            const av = isRoom
              ? roomAvailability(r.roomId, r.checkIn, r.checkOut, Number(r.rooms) || 1)
              : tableAvailability(r.date, r.meal, r.time, r.guests);

            return (
              <article key={r.id} className="flex flex-col rounded-3xl bg-white p-5 shadow-soft ring-1 ring-espresso-950/5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'grid h-11 w-11 shrink-0 place-items-center rounded-2xl',
                        isRoom ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-700',
                      )}
                    >
                      {isRoom ? <BedDouble className="h-5 w-5" /> : <Utensils className="h-5 w-5" />}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-espresso-950">{r.name}</p>
                      <p className="font-mono text-[11px] font-bold text-caramel-dark">{r.reference || r.id}</p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase',
                      reservationStatusClass(r.status),
                    )}
                  >
                    {reservationStatusLabel(r.status)}
                  </span>
                </div>

                {/* contact */}
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-espresso-950/60">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-espresso-950/40">
                    {isRoom ? 'Room booking' : 'Table reservation'}
                  </span>
                  {telOk ? (
                    <a href={`tel:${digits}`} className="inline-flex items-center gap-1 hover:text-espresso-950">
                      <Phone className="h-3 w-3" /> {r.phone}
                    </a>
                  ) : (
                    <span>{r.phone || 'No phone'}</span>
                  )}
                  {r.email && (
                    <a href={`mailto:${r.email}`} className="inline-flex items-center gap-1 hover:text-espresso-950">
                      <Mail className="h-3 w-3" /> {r.email}
                    </a>
                  )}
                </div>

                {/* details */}
                <dl className="mt-3 grid gap-1.5 text-sm">
                  {isRoom ? (
                    <>
                      <div className="flex gap-2">
                        <dt className="w-20 shrink-0 text-espresso-950/45">Room</dt>
                        <dd className="font-medium text-espresso-950">{r.roomName || '—'}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="w-20 shrink-0 text-espresso-950/45">Stay</dt>
                        <dd className="font-medium text-espresso-950">
                          {formatDate(r.checkIn)} → {formatDate(r.checkOut)}
                          <span className="ml-1.5 text-xs font-normal text-espresso-950/50">
                            ({nights} night{nights === 1 ? '' : 's'})
                          </span>
                        </dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="w-20 shrink-0 text-espresso-950/45">Guests</dt>
                        <dd className="text-espresso-950/70">
                          {r.adults || 0} adult{Number(r.adults) === 1 ? '' : 's'}
                          {Number(r.children) > 0 && ` · ${r.children} children`} · {r.rooms || 1} room
                          {Number(r.rooms) === 1 ? '' : 's'}
                        </dd>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex gap-2">
                        <dt className="w-20 shrink-0 text-espresso-950/45">Date</dt>
                        <dd className="font-medium text-espresso-950">{formatDate(r.date)}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="w-20 shrink-0 text-espresso-950/45">Meal</dt>
                        <dd className="font-medium text-espresso-950">
                          {r.meal}
                          {r.time ? ` · ${r.time}` : ''}
                        </dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="w-20 shrink-0 text-espresso-950/45">Guests</dt>
                        <dd className="text-espresso-950/70">{r.guests || 1} guests</dd>
                      </div>
                    </>
                  )}
                </dl>

                {r.requests && (
                  <p className="mt-2.5 rounded-xl bg-cream-soft p-2.5 text-xs italic text-espresso-950/65">
                    “{r.requests}”
                  </p>
                )}

                {/* availability line */}
                <p
                  className={cn(
                    'mt-3 rounded-xl px-3 py-2 text-xs font-semibold',
                    av.ok ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700',
                  )}
                >
                  {isRoom
                    ? `${av.free} of ${av.capacity} rooms free for these dates`
                    : `${av.free} of ${av.capacity} tables free for this slot`}
                  {!av.ok && ' — fully booked'}
                </p>

                {/* actions */}
                <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-espresso-950/8 pt-3.5">
                  <span className="text-[11px] text-espresso-950/45">
                    {new Date(r.at).toLocaleString()}
                  </span>
                  <div className="ml-auto flex gap-1.5">
                    {r.status !== 'confirmed' && (
                      <button
                        type="button"
                        onClick={() => updateReservationStatus(r.id, 'confirmed')}
                        className="btn btn-ghost !px-3 !py-1.5 !text-xs !text-green-600"
                      >
                        <Check className="h-3.5 w-3.5" /> Confirm
                      </button>
                    )}
                    {r.status !== 'cancelled' && (
                      <button
                        type="button"
                        onClick={() => updateReservationStatus(r.id, 'cancelled')}
                        className="btn btn-ghost !px-3 !py-1.5 !text-xs !text-amber-600"
                      >
                        <Ban className="h-3.5 w-3.5" /> Cancel
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(r)}
                      aria-label="Delete reservation"
                      className="grid h-8 w-8 place-items-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="mt-5 flex items-center justify-center gap-2 text-xs text-espresso-950/45">
        <Clock className="h-3.5 w-3.5" /> Confirming a reservation keeps the availability check in
        sync — cancelled requests free their rooms again.
      </p>

      <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} title="Delete reservation?">
        <p className="text-sm text-espresso-950/70">
          {confirmDelete?.reference || confirmDelete?.id} from {confirmDelete?.name} will be removed
          permanently and its dates will be released.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            className="btn flex-1 bg-red-600 text-white hover:bg-red-700"
            onClick={() => {
              deleteReservation(confirmDelete.id);
              setConfirmDelete(null);
            }}
          >
            <Trash2 className="h-4 w-4" /> Delete permanently
          </button>
          <button type="button" className="btn-ghost" onClick={() => setConfirmDelete(null)}>
            Keep it
          </button>
        </div>
      </Modal>
    </div>
  );
}
