import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, User, Phone, MapPin, ClipboardList, CheckCircle2, MessageCircle,
  Copy, AlertTriangle, ArrowLeft, Loader2, Wallet, TicketPercent, Mail, Clock,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useSite } from '../context/SiteContext';
import { useAccount } from '../context/AccountContext';
import { formatNPR, uid, withRipple, normalizePhone, isConfigured, cn } from '../lib/utils';
import { buildOrderMessage, buildWhatsAppUrl, whatsappConfigured } from '../lib/whatsapp';
import { orderStatusLabel } from '../lib/status';

const EMPTY = {
  name: '', phone: '', email: '', address: '', instructions: '', time: '',
  fulfilment: 'Delivery', zoneIndex: 0,
};

export default function CheckoutModal({ open, onClose, onDone }) {
  const { items, bill, applyCoupon, clearCoupon, couponCode, clear } = useCart();
  const { settings, addOrder } = useSite();
  const { user } = useAccount();
  const [step, setStep] = useState('form'); // form | sending | whatsapp | blocked | unconfigured
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState(null);

  const zones = settings.delivery.zones || [];
  const isDelivery = form.fulfilment === 'Delivery';

  const deliveryFee = useMemo(() => {
    if (!isDelivery || !settings.delivery.enabled) return Number(settings.delivery.pickupFee || 0);
    const base = Number(zones[Number(form.zoneIndex)]?.fee ?? 0);
    return base;
  }, [isDelivery, settings.delivery, zones, form.zoneIndex]);

  /* bill from the cart already includes discount + VAT + service */
  const total = bill.total + deliveryFee;

  const reset = () => {
    setStep('form');
    setErrors({});
    setOrder(null);
    setCouponMsg(null);
    setForm(user ? { ...EMPTY, name: user.name || '', phone: user.phone || '', email: user.email || '' } : EMPTY);
  };

  const close = () => {
    onClose();
    window.setTimeout(reset, 350);
  };

  const set = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const tryCoupon = () => {
    const res = applyCoupon(couponInput);
    setCouponMsg(res);
    if (res.ok) setCouponInput('');
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    const digits = normalizePhone(form.phone);
    if (digits.length < 7 || digits.length > 15) next.phone = 'Please enter a valid phone number.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid e-mail address.';
    if (isDelivery && form.address.trim().length < 5) next.address = 'Please enter your delivery address.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const messageText = () =>
    buildOrderMessage({
      cartItems: items,
      customer: { ...form },
      settings,
      bill: { ...bill, deliveryFee },
    });

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStep('sending');

    const record = {
      id: uid('ORD'),
      reference: `HHP-O-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      at: Date.now(),
      items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, veg: i.veg })),
      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        address: isDelivery ? form.address.trim() : 'Pickup from the hotel',
        fulfilment: form.fulfilment,
        zone: isDelivery ? zones[Number(form.zoneIndex)]?.label || 'Delivery' : 'Pickup',
        time: form.time.trim(),
        instructions: form.instructions.trim(),
      },
      subtotal: bill.subtotal,
      discount: bill.discount,
      couponCode: bill.couponCode,
      vat: bill.vat,
      service: bill.service,
      deliveryFee,
      bill: { ...bill, deliveryFee },
      total,
      status: 'received',
      channel: whatsappConfigured(settings) ? 'whatsapp' : 'manual',
    };

    addOrder(record);
    setOrder(record);

    if (whatsappConfigured(settings)) {
      const url = buildWhatsAppUrl(settings.whatsapp, messageText());
      const win = window.open(url, '_blank', 'noopener,noreferrer');
      await new Promise((r) => setTimeout(r, 450));
      if (win) {
        clear();
        setStep('whatsapp');
      } else {
        setStep('blocked');
      }
    } else {
      clear();
      setStep('unconfigured');
    }
  };

  const [copied, setCopied] = useState(false);
  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(messageText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[85] flex items-end justify-center bg-espresso-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={step === 'sending' ? undefined : close}
          role="dialog"
          aria-modal="true"
          aria-label="Checkout"
        >
          <motion.div
            className="max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-cream shadow-card sm:rounded-3xl"
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-espresso-950/10 bg-cream/95 px-5 py-4 backdrop-blur">
              <div className="flex items-center gap-2">
                {step !== 'form' && step !== 'sending' && (
                  <button
                    type="button"
                    onClick={reset}
                    className="grid h-9 w-9 place-items-center rounded-full bg-espresso-950/5"
                    aria-label="Back to form"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <div>
                  <h2 className="font-display text-lg font-bold text-espresso-950">
                    {step === 'form' || step === 'sending' ? 'Checkout' : 'Order Status'}
                  </h2>
                  <p className="text-xs text-espresso-950/55">
                    {step === 'form' || step === 'sending'
                      ? `${items.length} item(s) · ${formatNPR(total)}`
                      : `${order?.reference || order?.id} · ${orderStatusLabel(order?.status)}`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close checkout"
                className="grid h-9 w-9 place-items-center rounded-full bg-espresso-950/5 transition hover:bg-espresso-950/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* body */}
            <div className="px-5 py-5">
              {(step === 'form' || step === 'sending') && (
                <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="co-name">Your name *</label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
                        <input
                          id="co-name"
                          className="field !pl-10"
                          placeholder="Full name"
                          value={form.name}
                          onChange={set('name')}
                          autoComplete="name"
                        />
                      </div>
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="label" htmlFor="co-phone">Phone number *</label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
                        <input
                          id="co-phone"
                          className="field !pl-10"
                          placeholder="98XXXXXXXX"
                          inputMode="tel"
                          value={form.phone}
                          onChange={set('phone')}
                          autoComplete="tel"
                        />
                      </div>
                      {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="label" htmlFor="co-email">E-mail (optional)</label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
                      <input
                        id="co-email"
                        className="field !pl-10"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={set('email')}
                        autoComplete="email"
                      />
                    </div>
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <span className="label">How would you like your order?</span>
                    <div className="grid grid-cols-2 gap-3">
                      {['Delivery', 'Pickup'].map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, fulfilment: mode }))}
                          className={cn(
                            'rounded-2xl border px-4 py-3 text-sm font-semibold transition',
                            form.fulfilment === mode
                              ? 'border-caramel bg-caramel/10 text-espresso-950 shadow-soft'
                              : 'border-espresso-950/10 bg-white text-espresso-950/60 hover:border-espresso-950/25',
                          )}
                        >
                          {mode === 'Delivery' ? '🛵 Delivery' : '🚶 Pickup from hotel'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {isDelivery && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="label" htmlFor="co-address">Delivery address *</label>
                        <div className="relative">
                          <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
                          <input
                            id="co-address"
                            className="field !pl-10"
                            placeholder="Tole, ward, landmark"
                            value={form.address}
                            onChange={set('address')}
                            autoComplete="street-address"
                          />
                        </div>
                        {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
                      </div>
                      {zones.length > 0 && (
                        <div>
                          <label className="label" htmlFor="co-zone">Delivery zone</label>
                          <select
                            id="co-zone"
                            className="field"
                            value={form.zoneIndex}
                            onChange={set('zoneIndex')}
                          >
                            {zones.map((z, i) => (
                              <option key={z.label} value={i}>
                                {z.label} — {formatNPR(z.fee)}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  )}

                  <div>
                    <label className="label" htmlFor="co-time">Preferred time</label>
                    <div className="relative">
                      <Clock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
                      <input
                        id="co-time"
                        className="field !pl-10"
                        placeholder="e.g. 7:30 PM, or as soon as possible"
                        value={form.time}
                        onChange={set('time')}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label" htmlFor="co-notes">Special instructions</label>
                    <textarea
                      id="co-notes"
                      rows={3}
                      className="field resize-none"
                      placeholder="Less spicy, extra hot, call on arrival…"
                      value={form.instructions}
                      onChange={set('instructions')}
                    />
                  </div>

                  {/* coupon */}
                  <div className="rounded-2xl bg-white p-4 ring-1 ring-espresso-950/5">
                    <div className="flex items-center gap-2">
                      <TicketPercent className="h-4 w-4 text-caramel-dark" />
                      <span className="text-sm font-semibold text-espresso-950">Coupon code</span>
                    </div>
                    <div className="mt-2.5 flex gap-2">
                      <input
                        className="field flex-1 uppercase"
                        placeholder="e.g. WELCOME10"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        aria-label="Coupon code"
                      />
                      <button type="button" className="btn-outline !px-5 !py-2.5 !text-xs" onClick={tryCoupon}>
                        Apply
                      </button>
                    </div>
                    {couponMsg && (
                      <p className={cn('mt-2 text-xs', couponMsg.ok ? 'text-green-600' : 'text-red-600')}>
                        {couponMsg.message}
                      </p>
                    )}
                    {couponCode && (
                      <div className="mt-2 flex items-center justify-between rounded-xl bg-green-50 px-3 py-2 text-xs text-green-700 ring-1 ring-green-200">
                        <span>
                          <CheckCircle2 className="mr-1.5 inline h-3.5 w-3.5" />
                          {couponCode} applied
                        </span>
                        <button type="button" className="font-semibold underline" onClick={clearCoupon}>
                          Remove
                        </button>
                      </div>
                    )}
                  </div>

                  {/* bill */}
                  <div className="rounded-2xl bg-white p-4 ring-1 ring-espresso-950/5">
                    <div className="flex justify-between text-sm text-espresso-950/70">
                      <span>Subtotal</span>
                      <span className="font-medium text-espresso-950">{formatNPR(bill.subtotal)}</span>
                    </div>
                    {bill.discount > 0 && (
                      <div className="mt-1.5 flex justify-between text-sm text-green-700">
                        <span>Discount ({bill.couponCode})</span>
                        <span className="font-medium">− {formatNPR(bill.discount)}</span>
                      </div>
                    )}
                    {bill.vatRate > 0 && (
                      <div className="mt-1.5 flex justify-between text-sm text-espresso-950/70">
                        <span>VAT ({bill.vatRate}%)</span>
                        <span className="font-medium text-espresso-950">{formatNPR(bill.vat)}</span>
                      </div>
                    )}
                    {bill.serviceRate > 0 && (
                      <div className="mt-1.5 flex justify-between text-sm text-espresso-950/70">
                        <span>Service charge ({bill.serviceRate}%)</span>
                        <span className="font-medium text-espresso-950">{formatNPR(bill.service)}</span>
                      </div>
                    )}
                    <div className="mt-1.5 flex justify-between text-sm text-espresso-950/70">
                      <span>{isDelivery ? 'Delivery charge' : 'Pickup'}</span>
                      <span className="font-medium text-espresso-950">
                        {deliveryFee === 0 ? 'FREE' : formatNPR(deliveryFee)}
                      </span>
                    </div>
                    <div className="mt-2.5 flex justify-between border-t border-dashed border-espresso-950/15 pt-2.5">
                      <span className="font-semibold text-espresso-950">Total payable</span>
                      <span className="font-display text-xl font-bold text-caramel-dark">{formatNPR(total)}</span>
                    </div>
                  </div>

                  <p className="flex items-start gap-2 text-xs leading-relaxed text-espresso-950/55">
                    <ClipboardList className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    Your order status moves through six steps — Order Received → Confirmed → Preparing → Ready →
                    Out for Delivery → Delivered. Our team confirms it with you first.
                  </p>

                  <button type="submit" className="btn-primary w-full" disabled={step === 'sending'}>
                    {step === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Saving your order…
                      </>
                    ) : (
                      <>
                        <MessageCircle className="h-4 w-4" /> Place Order
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* WhatsApp handed over */}
              {step === 'whatsapp' && order && (
                <div className="flex flex-col items-center gap-4 py-4 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-espresso-950">Order ready to send</h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-espresso-950/65">
                      We opened WhatsApp with your full order. <strong>Press Send</strong> in WhatsApp — only
                      after our team replies is your order confirmed.
                    </p>
                  </div>
                  <Summary order={order} />
                  <div className="flex w-full flex-col gap-2 sm:flex-row">
                    <button type="button" className="btn-outline flex-1" onClick={copyOrder}>
                      {copied ? <CheckCircle2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copied ? 'Copied!' : 'Copy order details'}
                    </button>
                    <a
                      href={buildWhatsAppUrl(settings.whatsapp, messageText())}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary flex-1"
                    >
                      <MessageCircle className="h-4 w-4" /> Reopen WhatsApp
                    </a>
                  </div>
                  <Link to={`/orders?ref=${order.id}`} className="btn-ghost" onClick={close}>
                    Track this order
                  </Link>
                </div>
              )}

              {/* popup blocked */}
              {step === 'blocked' && order && (
                <div className="flex flex-col items-center gap-4 py-4 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-amber-100 text-amber-600">
                    <AlertTriangle className="h-9 w-9" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-espresso-950">
                      WhatsApp was blocked by your browser
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-espresso-950/65">
                      Your order has been saved to the hotel’s order inbox, but WhatsApp did not open. Allow
                      pop-ups for this site or use a button below to send it manually.
                    </p>
                  </div>
                  <div className="flex w-full flex-col gap-2 sm:flex-row">
                    <button type="button" className="btn-outline flex-1" onClick={copyOrder}>
                      <Copy className="h-4 w-4" /> Copy order details
                    </button>
                    <a
                      href={buildWhatsAppUrl(settings.whatsapp, messageText())}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary flex-1"
                      onClick={() => window.setTimeout(() => setStep('whatsapp'), 300)}
                    >
                      <MessageCircle className="h-4 w-4" /> Open WhatsApp now
                    </a>
                  </div>
                  <Link to={`/orders?ref=${order.id}`} className="btn-ghost" onClick={close}>
                    Track this order
                  </Link>
                </div>
              )}

              {/* ordering not configured */}
              {step === 'unconfigured' && order && (
                <div className="flex flex-col items-center gap-4 py-4 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-espresso-950/5 text-espresso-950/70">
                    <AlertTriangle className="h-9 w-9" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-espresso-950">
                      WhatsApp ordering is not switched on yet
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-espresso-950/65">
                      Your order summary has been saved to the hotel’s order inbox (
                      <span className="font-mono text-xs">{order.reference || order.id}</span>), but no WhatsApp
                      number is configured on this website, so it has <strong>not been delivered</strong> to the
                      hotel yet. Please call or visit us to place it.
                    </p>
                  </div>

                  <div className="w-full rounded-2xl bg-white p-4 text-left ring-1 ring-espresso-950/5">
                    <Summary order={order} compact />
                  </div>

                  <div className="flex w-full flex-col gap-2 sm:flex-row">
                    <button type="button" className="btn-outline flex-1" onClick={copyOrder}>
                      <Copy className="h-4 w-4" /> Copy order details
                    </button>
                    {isConfigured(settings.phone) ? (
                      <a href={`tel:${settings.phone.replace(/\s/g, '')}`} className="btn-primary flex-1">
                        <Phone className="h-4 w-4" /> Call the hotel
                      </a>
                    ) : (
                      <Link to="/contact" className="btn-primary flex-1" onClick={close}>
                        View contact details
                      </Link>
                    )}
                  </div>

                  <p className="text-xs text-espresso-950/45">
                    Owner: add your WhatsApp number in Admin → Settings to enable ordering.
                  </p>
                  <Link to={`/orders?ref=${order.id}`} className="btn-ghost" onClick={close}>
                    Track this order
                  </Link>
                </div>
              )}
            </div>

            {step === 'form' && (
              <div className="border-t border-espresso-950/10 bg-white/60 px-5 py-3 text-center text-xs text-espresso-950/50">
                <Wallet className="mr-1.5 inline h-3.5 w-3.5 align-[-2px] text-caramel-dark" />
                Pay by Scan &amp; Pay QR, wallet or cash — see{' '}
                <Link to="/payments" className="font-semibold text-caramel-dark underline" onClick={close}>
                  Payments
                </Link>
                .
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Summary({ order, compact = false }) {
  const total = order.total ?? order.bill?.total ?? 0;
  return (
    <div className="w-full rounded-2xl bg-white p-4 text-left ring-1 ring-espresso-950/5">
      {!compact && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-espresso-950/45">
          Order {order.reference || order.id}
        </p>
      )}
      <ul className="flex flex-col gap-1.5">
        {order.items.map((i) => (
          <li key={i.id} className="flex justify-between gap-3 text-sm">
            <span className="text-espresso-950/70">
              {i.name} <span className="text-espresso-950/40">×{i.qty}</span>
            </span>
            <span className="font-medium text-espresso-950">{formatNPR(i.price * i.qty)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex justify-between border-t border-dashed border-espresso-950/15 pt-2 text-sm font-bold">
        <span>Total</span>
        <span className="text-caramel-dark">{formatNPR(total)}</span>
      </div>
    </div>
  );
}
