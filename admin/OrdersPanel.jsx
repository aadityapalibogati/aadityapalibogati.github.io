import React, { useMemo, useState } from 'react';
import { Trash2, Phone, MessageCircle, PackageCheck, Clock, Search, Truck, ShoppingBag } from 'lucide-react';
import { PanelTitle, EmptyState, Modal } from './ui';
import { useSite } from '../context/SiteContext';
import { formatNPR, cn, normalizePhone } from '../lib/utils';
import { ORDER_STATUSES, orderStatusLabel, orderStatusClass } from '../lib/status';

const FLOW = ORDER_STATUSES.map((s) => s.id);

/** Bill breakdown with a sensible fallback for orders saved without `bill`. */
const billOf = (o, settings) => {
  const itemsSum = (o.items || []).reduce(
    (sum, i) => sum + (Number(i.price) || 0) * (Number(i.qty) || 0),
    0,
  );
  const b = o.bill || {};
  return {
    subtotal: Number(b.subtotal ?? o.subtotal ?? itemsSum) || itemsSum,
    discount: Number(b.discount) || 0,
    couponCode: b.couponCode || '',
    vat: Number(b.vat) || 0,
    vatRate: Number(b.vatRate ?? settings?.billing?.vat) || 0,
    service: Number(b.service) || 0,
    serviceRate: Number(b.serviceRate ?? settings?.billing?.service) || 0,
    delivery: Number(o.deliveryFee) || 0,
    total: Number(o.total ?? b.total) || itemsSum,
  };
};

export default function OrdersPanel() {
  const { orders, updateOrderStatus, deleteOrder, settings } = useSite();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (filter !== 'all' && o.status !== filter) return false;
      if (!q) return true;
      const haystack = [
        o.id,
        o.customer?.name,
        o.customer?.phone,
        o.customer?.email,
        ...(o.items || []).map((i) => i.name),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [orders, filter, query]);

  return (
    <div>
      <PanelTitle
        title="Restaurant Orders"
        subtitle="Room-service and restaurant orders from the website — update each one through the kitchen and delivery flow."
      />

      <div className="mb-5 flex flex-col gap-3 rounded-3xl bg-white p-3 shadow-soft ring-1 ring-espresso-950/5 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/40" />
          <input
            className="field !py-2.5 !pl-10"
            placeholder="Search by order id, guest, phone or item…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[{ id: 'all', label: 'All' }, ...ORDER_STATUSES].map(
            (s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setFilter(s.id)}
                className={cn(
                  'shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition',
                  filter === s.id
                    ? 'bg-espresso-950 text-cream'
                    : 'bg-cream-soft text-espresso-950/65 hover:bg-espresso-950/10',
                )}
              >
                {s.id === 'all'
                  ? `All (${orders.length})`
                  : `${s.label} (${orders.filter((o) => o.status === s.id).length})`}
              </button>
            ),
          )}
        </div>
      </div>

      {list.length === 0 ? (
        <EmptyState
          title="No orders in this view"
          text="When a guest orders from the restaurant or requests room service, the full order, contact details and bill appear here."
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {list.map((order) => {
            const bill = billOf(order, settings);
            const isDelivery = order.customer?.fulfilment === 'Delivery';
            const digits = normalizePhone(order.customer?.phone);
            const telOk = digits.length >= 7;

            return (
              <div key={order.id} className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-espresso-950/5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs font-bold text-caramel-dark">{order.id}</p>
                    <p className="mt-0.5 text-xs text-espresso-950/45">
                      {new Date(order.at).toLocaleString()} ·{' '}
                      <span className="rounded-full bg-cream-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-espresso-950/60">
                        {order.channel === 'whatsapp' ? 'Sent via WhatsApp' : 'Website inbox'}
                      </span>
                    </p>
                  </div>
                  <span
                    className={cn('rounded-full px-3 py-1 text-[10px] font-bold uppercase', orderStatusClass(order.status))}
                  >
                    {orderStatusLabel(order.status)}
                  </span>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {/* ---------- items + bill ---------- */}
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-espresso-950/45">
                      Items & bill
                    </p>
                    <ul className="mt-1.5 flex flex-col gap-1 text-sm">
                      {(order.items || []).map((i) => (
                        <li key={i.id} className="flex justify-between gap-2">
                          <span className="text-espresso-950/70">
                            {i.name} ×{i.qty}
                          </span>
                          <span className="font-medium">{formatNPR(i.price * i.qty)}</span>
                        </li>
                      ))}
                    </ul>

                    <dl className="mt-2 flex flex-col gap-1 border-t border-dashed border-espresso-950/15 pt-2 text-xs">
                      <div className="flex justify-between">
                        <dt className="text-espresso-950/55">Subtotal</dt>
                        <dd className="font-medium text-espresso-950/80">{formatNPR(bill.subtotal)}</dd>
                      </div>
                      {(bill.discount > 0 || bill.couponCode) && (
                        <div className="flex justify-between text-green-700">
                          <dt>
                            Discount{bill.couponCode ? ` (${bill.couponCode})` : ''}
                          </dt>
                          <dd className="font-medium">− {formatNPR(bill.discount)}</dd>
                        </div>
                      )}
                      {bill.vatRate > 0 && (
                        <div className="flex justify-between">
                          <dt className="text-espresso-950/55">VAT ({bill.vatRate}%)</dt>
                          <dd className="font-medium text-espresso-950/80">{formatNPR(bill.vat)}</dd>
                        </div>
                      )}
                      {bill.serviceRate > 0 && (
                        <div className="flex justify-between">
                          <dt className="text-espresso-950/55">Service ({bill.serviceRate}%)</dt>
                          <dd className="font-medium text-espresso-950/80">{formatNPR(bill.service)}</dd>
                        </div>
                      )}
                      {bill.delivery > 0 && (
                        <div className="flex justify-between">
                          <dt className="text-espresso-950/55">Delivery</dt>
                          <dd className="font-medium text-espresso-950/80">{formatNPR(bill.delivery)}</dd>
                        </div>
                      )}
                      <div className="mt-1 flex justify-between border-t border-espresso-950/10 pt-1.5 text-sm font-bold">
                        <dt>Total</dt>
                        <dd>{formatNPR(bill.total)}</dd>
                      </div>
                    </dl>
                  </div>

                  {/* ---------- customer ---------- */}
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-espresso-950/45">Customer</p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-espresso-950">
                      {isDelivery ? <Truck className="h-3.5 w-3.5 text-caramel-dark" /> : <ShoppingBag className="h-3.5 w-3.5 text-caramel-dark" />}
                      {order.customer?.name}
                      <span className="ml-1 rounded-full bg-cream-soft px-2 py-0.5 text-[10px] font-bold uppercase text-espresso-950/60">
                        {order.customer?.fulfilment || '—'}
                      </span>
                    </p>
                    <p className="text-sm text-espresso-950/65">
                      {telOk ? (
                        <a href={`tel:${digits}`} className="hover:text-espresso-950">
                          {order.customer?.phone}
                        </a>
                      ) : (
                        order.customer?.phone
                      )}
                    </p>
                    {order.customer?.email && (
                      <p className="text-xs text-espresso-950/55">{order.customer.email}</p>
                    )}
                    {isDelivery && order.customer?.address && (
                      <p className="mt-1 text-xs leading-relaxed text-espresso-950/55">
                        {order.customer.address}
                        {order.customer.zone ? ` · ${order.customer.zone}` : ''}
                      </p>
                    )}
                    {order.customer?.time && (
                      <p className="mt-1 text-xs text-espresso-950/55">
                        Preferred time: <strong>{order.customer.time}</strong>
                      </p>
                    )}
                    {order.customer?.instructions && (
                      <p className="mt-1.5 rounded-xl bg-cream-soft p-2.5 text-xs italic text-espresso-950/65">
                        “{order.customer.instructions}”
                      </p>
                    )}

                    <div className="mt-3 flex gap-2">
                      <a href={`tel:${digits}`} className="btn btn-ghost !px-3 !py-2 !text-xs">
                        <Phone className="h-3.5 w-3.5" /> Call
                      </a>
                      <a
                        href={`https://wa.me/${digits}?text=${encodeURIComponent(
                          `Hello ${order.customer?.name}, this is ${settings.brandName} regarding your order ${order.id}.`,
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost !px-3 !py-2 !text-xs"
                      >
                        <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                {/* ---------- status flow ---------- */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-espresso-950/8 pt-4">
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-espresso-950/45">
                    <PackageCheck className="h-3.5 w-3.5" /> Status
                  </span>
                  {FLOW.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => updateOrderStatus(order.id, s)}
                      className={cn(
                        'rounded-full px-3 py-1.5 text-[11px] font-semibold transition',
                        order.status === s
                          ? 'bg-espresso-950 text-cream'
                          : 'bg-cream-soft text-espresso-950/60 hover:bg-espresso-950/10',
                      )}
                    >
                      {orderStatusLabel(s)}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(order)}
                    aria-label="Delete order"
                    className="ml-auto grid h-8 w-8 place-items-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} title="Delete order?">
        <p className="text-sm text-espresso-950/70">
          Order {confirmDelete?.id} will be removed permanently.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            className="btn flex-1 bg-red-600 text-white hover:bg-red-700"
            onClick={() => {
              deleteOrder(confirmDelete.id);
              setConfirmDelete(null);
            }}
          >
            <Trash2 className="h-4 w-4" /> Delete
          </button>
          <button type="button" className="btn-ghost" onClick={() => setConfirmDelete(null)}>
            Cancel
          </button>
        </div>
      </Modal>

      {orders.length === 0 && (
        <p className="mt-5 flex items-center justify-center gap-2 text-xs text-espresso-950/45">
          <Clock className="h-3.5 w-3.5" /> Tip: test the ordering flow from the website’s menu page.
        </p>
      )}
    </div>
  );
}
