import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ClipboardList, CalendarCheck, BedDouble, Utensils, Package, Star, Inbox,
  Wallet, ArrowRight, CheckCircle2, AlertTriangle, QrCode, Phone, Mail, Settings as SettingsIcon,
} from 'lucide-react';
import { Card, PanelTitle, EmptyState } from './ui';
import { useSite } from '../context/SiteContext';
import { formatNPR, isConfigured, cn } from '../lib/utils';
import { orderStatusLabel, orderStatusClass, reservationStatusLabel, reservationStatusClass } from '../lib/status';

/* Shared status helpers — other panels import these from here. */
export const statusClass = (s) => orderStatusClass(s);
export const statusLabel = (s) => orderStatusLabel(s);

/** Arrays (e.g. payment methods) count as configured when non-empty. */
const configured = (value) => (Array.isArray(value) ? value.length > 0 : isConfigured(value));

export default function OverviewPanel({ go }) {
  const { orders, reservations, rooms, products, reviews, messages, revenue, moderateReview, settings } = useSite();

  const openOrders = orders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled').length;
  const roomBookings = reservations.filter((r) => r.kind === 'room').length;
  const tableBookings = reservations.filter((r) => r.kind === 'table').length;
  const unapproved = reviews.filter((r) => !r.approved);

  const stats = [
    { label: 'Orders', value: orders.length, Icon: ClipboardList, tab: 'orders' },
    { label: 'Pending orders', value: openOrders, Icon: ClipboardList, tab: 'orders' },
    { label: 'Reservations', value: reservations.length, Icon: CalendarCheck, tab: 'reservations' },
    { label: 'Room / Table bookings', value: `${roomBookings} / ${tableBookings}`, Icon: BedDouble, tab: 'reservations' },
    { label: 'Menu items', value: products.length, Icon: Package, tab: 'products' },
    { label: 'Rooms', value: rooms.length, Icon: Utensils, tab: 'rooms' },
    { label: 'Reviews to approve', value: unapproved.length, Icon: Star, tab: 'reviews' },
    { label: 'Messages', value: messages.length, Icon: Inbox, tab: 'inbox' },
    { label: 'Revenue', value: formatNPR(revenue), caption: 'recorded from website orders', Icon: Wallet, tab: 'orders' },
  ];

  const checklist = [
    { label: 'Contact phone number', ok: isConfigured(settings.phone), Icon: Phone },
    { label: 'Email address', ok: isConfigured(settings.email), Icon: Mail },
    { label: 'WhatsApp number', ok: isConfigured(settings.whatsapp), Icon: Phone },
    { label: 'Payment QR code', ok: isConfigured(settings.payment?.qrImage), Icon: QrCode },
    { label: 'Payment methods listed', ok: configured(settings.payment?.methods), Icon: QrCode },
  ];

  const recentOrders = orders.slice(0, 5);
  const recentReservations = reservations.slice(0, 5);
  const queue = unapproved.slice(0, 4);
  const readyCount = checklist.filter((c) => c.ok).length;

  return (
    <div>
      <PanelTitle
        title="Welcome back"
        subtitle="Everything you can manage on the Hotel Himalayan Palace website, in one place."
        action={
          <Link to="/" className="btn-ghost !text-xs">
            View website <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map(({ label, value, caption, Icon, tab }, i) => (
          <motion.button
            key={label}
            type="button"
            onClick={() => go(tab)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group rounded-3xl bg-white p-5 text-left shadow-soft ring-1 ring-espresso-950/5 transition hover:-translate-y-1 hover:shadow-card"
          >
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cream-deep text-caramel-dark transition group-hover:bg-espresso-950 group-hover:text-gold-light">
              <Icon className="h-5 w-5" />
            </span>
            <p
              className={cn(
                'mt-3 font-display font-bold text-espresso-950',
                typeof value === 'string' ? 'text-2xl' : 'text-3xl',
              )}
            >
              {value}
            </p>
            <p className="text-xs uppercase tracking-wider text-espresso-950/50">{label}</p>
            {caption && <p className="mt-0.5 text-[11px] text-espresso-950/40">{caption}</p>}
          </motion.button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* ---------- recent orders ---------- */}
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-espresso-950">Recent orders</h3>
            <button
              type="button"
              onClick={() => go('orders')}
              className="text-xs font-semibold text-caramel-dark underline underline-offset-4"
            >
              View all
            </button>
          </div>

          {recentOrders.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                title="No orders yet"
                text="Restaurant orders placed through the website appear here with full customer details."
              />
            </div>
          ) : (
            <ul className="mt-4 flex flex-col gap-3">
              {recentOrders.map((o) => (
                <li key={o.id} className="rounded-2xl bg-cream-soft p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold text-espresso-950">{o.id}</span>
                    <span className={cn('rounded-full px-2.5 py-1 text-[10px] font-bold uppercase', statusClass(o.status))}>
                      {statusLabel(o.status)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-espresso-950/70">
                    {o.customer?.name} · {o.items?.length || 0} item(s) ·{' '}
                    <strong>{formatNPR(o.total ?? o.bill?.total)}</strong>
                  </p>
                  <p className="text-xs text-espresso-950/45">
                    {new Date(o.at).toLocaleString()} ·{' '}
                    {o.channel === 'whatsapp' ? 'Sent via WhatsApp' : 'Website inbox'}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* ---------- recent reservations ---------- */}
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-espresso-950">Recent reservations</h3>
            <button
              type="button"
              onClick={() => go('reservations')}
              className="text-xs font-semibold text-caramel-dark underline underline-offset-4"
            >
              View all
            </button>
          </div>

          {recentReservations.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                title="No reservations yet"
                text="Room stays and restaurant table requests from the website’s Reservations page appear here."
              />
            </div>
          ) : (
            <ul className="mt-4 flex flex-col gap-3">
              {recentReservations.map((r) => (
                <li key={r.id} className="rounded-2xl bg-cream-soft p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-espresso-950">
                      {r.kind === 'room' ? <BedDouble className="h-3.5 w-3.5" /> : <Utensils className="h-3.5 w-3.5" />}
                      {r.name}
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-1 text-[10px] font-bold uppercase',
                        reservationStatusClass(r.status),
                      )}
                    >
                      {reservationStatusLabel(r.status)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-espresso-950/70">
                    {r.kind === 'room'
                      ? `${r.roomName || 'Room'} · ${r.checkIn} → ${r.checkOut}`
                      : `${r.meal} · ${r.date}${r.time ? ` · ${r.time}` : ''}`}
                  </p>
                  <p className="text-xs text-espresso-950/45">{new Date(r.at).toLocaleString()}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* ---------- moderation queue ---------- */}
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-espresso-950">Review moderation</h3>
            <button
              type="button"
              onClick={() => go('reviews')}
              className="text-xs font-semibold text-caramel-dark underline underline-offset-4"
            >
              View all
            </button>
          </div>

          {queue.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-cream-soft p-4 text-sm text-espresso-950/60">
              Nothing waiting — every guest review has been moderated.
            </p>
          ) : (
            <ul className="mt-4 flex flex-col gap-3">
              {queue.map((r) => (
                <li key={r.id} className="rounded-2xl bg-cream-soft p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-espresso-950">{r.name}</span>
                    <span className="text-xs font-bold text-caramel-dark">{'★'.repeat(Math.min(5, Number(r.rating) || 5))}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-espresso-950/60">{r.text || r.comment}</p>
                  <button
                    type="button"
                    onClick={() => moderateReview(r.id, true)}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-[11px] font-bold text-green-700 transition hover:bg-green-100"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* ---------- quick actions ---------- */}
        <Card>
          <h3 className="font-display text-lg font-bold text-espresso-950">Quick actions</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              ['products', 'Menu', Package],
              ['rooms', 'Rooms', BedDouble],
              ['reservations', 'Reservations', CalendarCheck],
              ['payments', 'Payments', Wallet],
              ['settings', 'Settings', SettingsIcon],
            ].map(([tab, label, Icon]) => (
              <button
                key={tab}
                type="button"
                onClick={() => go(tab)}
                className="btn btn-ghost !py-2.5 !text-xs"
              >
                <Icon className="h-3.5 w-3.5" /> {label}
              </button>
            ))}
          </div>

          {/* ---------- honest setup checklist ---------- */}
          <div className="mt-5 rounded-2xl bg-cream-soft p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-wider text-espresso-950/50">
                Honest setup checklist
              </p>
              <span
                className={cn(
                  'rounded-full px-2.5 py-1 text-[10px] font-bold',
                  readyCount === checklist.length ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700',
                )}
              >
                {readyCount}/{checklist.length}
              </span>
            </div>
            <ul className="mt-3 flex flex-col gap-2">
              {checklist.map(({ label, ok, Icon }) => (
                <li key={label} className="flex items-center gap-2.5 text-sm">
                  {ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                  )}
                  <span className={ok ? 'text-espresso-950/65' : 'font-medium text-espresso-950'}>
                    {label}
                  </span>
                  {!ok && (
                    <button
                      type="button"
                      onClick={() => go('settings')}
                      className="ml-auto text-[11px] font-semibold text-caramel-dark underline underline-offset-4"
                    >
                      add in Admin → Settings
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] leading-relaxed text-espresso-950/50">
              Nothing on this list is invented — the site shows friendly “not configured” states
              until you supply the real details.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
