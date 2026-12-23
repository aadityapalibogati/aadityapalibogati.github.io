import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Info, TicketPercent } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useSite } from '../context/SiteContext';
import QuantityStepper from './QuantityStepper';
import CheckoutModal from './CheckoutModal';
import { formatNPR, withRipple } from '../lib/utils';

export default function CartDrawer() {
  const { items, subtotal, bill, count, open, setOpen, setQty, remove, clear, couponCode } = useCart();
  const { settings } = useSite();
  const [checkout, setCheckout] = useState(false);

  const freeDelivery = settings.delivery.freeAbove;
  const remainingForFree = useMemo(
    () => (freeDelivery > 0 && subtotal < freeDelivery ? freeDelivery - subtotal : 0),
    [subtotal, freeDelivery],
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[75] bg-espresso-950/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[76] flex w-full max-w-md flex-col bg-cream shadow-card"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            role="dialog"
            aria-label="Shopping cart"
          >
            <header className="flex items-center justify-between border-b border-espresso-950/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-espresso-950 text-cream">
                  <ShoppingBag className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-espresso-950">Your Order</h2>
                  <p className="text-xs text-espresso-950/55">
                    {count} {count === 1 ? 'item' : 'items'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close cart"
                className="grid h-10 w-10 place-items-center rounded-full bg-espresso-950/5 transition hover:bg-espresso-950/10"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-espresso-950/5">
                    <ShoppingBag className="h-9 w-9 text-espresso-950/35" />
                  </div>
                  <div>
                    <p className="font-display text-xl font-semibold text-espresso-950">
                      Your cart is empty
                    </p>
                    <p className="mt-1 max-w-xs text-sm text-espresso-950/55">
                      Add your favourite dishes from the restaurant menu — Nepali, Indian, Chinese,
                      continental and more.
                    </p>
                  </div>
                  <Link to="/menu" className="btn-primary" onClick={() => setOpen(false)}>
                    Browse the menu <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-3">
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="flex gap-3 rounded-2xl bg-white p-3 shadow-soft ring-1 ring-espresso-950/5"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-espresso-100">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate text-sm font-semibold text-espresso-950">{item.name}</p>
                          <button
                            type="button"
                            onClick={() => remove(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="rounded-full p-1.5 text-espresso-950/40 transition hover:bg-red-50 hover:text-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-espresso-950/50">{formatNPR(item.price)} each</p>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <QuantityStepper
                            size="sm"
                            value={item.qty}
                            onChange={(q) => setQty(item.id, q)}
                            onRemove={() => remove(item.id)}
                          />
                          <span className="text-sm font-bold text-caramel-dark">
                            {formatNPR(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}

              {items.length > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="mt-4 text-xs font-semibold uppercase tracking-wider text-espresso-950/45 underline-offset-4 transition hover:text-red-500 hover:underline"
                >
                  Clear cart
                </button>
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-espresso-950/10 bg-white px-5 py-4">
                {remainingForFree > 0 && (
                  <div className="mb-3 flex items-start gap-2 rounded-xl bg-gold/10 px-3 py-2 text-xs text-espresso-900 ring-1 ring-gold/30">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-caramel-dark" />
                    Add {formatNPR(remainingForFree)} more to unlock free delivery.
                  </div>
                )}
                {couponCode && bill.discount > 0 && (
                  <p className="mb-2 flex items-center gap-1.5 rounded-xl bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 ring-1 ring-green-200">
                    <TicketPercent className="h-3.5 w-3.5" /> {couponCode} — you save {formatNPR(bill.discount)}
                  </p>
                )}
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-espresso-950/50">
                      {subtotal !== bill.total ? 'Estimated total (incl. taxes)' : 'Subtotal'}
                    </p>
                    <p className="font-display text-2xl font-bold text-espresso-950">
                      {formatNPR(subtotal !== bill.total ? bill.total : subtotal)}
                    </p>
                    {subtotal !== bill.total && (
                      <p className="mt-0.5 text-[11px] text-espresso-950/45">
                        Subtotal {formatNPR(subtotal)} + VAT/service at checkout
                      </p>
                    )}
                  </div>
                  <p className="flex items-center gap-1 text-right text-xs text-espresso-950/50">
                    <ShieldCheck className="h-3.5 w-3.5 text-green-600" /> Scan &amp; Pay, wallet or cash
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-primary mt-3 w-full"
                  onClick={withRipple(() => setCheckout(true))}
                >
                  Proceed to Checkout <ArrowRight className="h-4 w-4" />
                </button>
              </footer>
            )}
          </motion.aside>

          <CheckoutModal open={checkout} onClose={() => setCheckout(false)} onDone={() => setOpen(false)} />
        </>
      )}
    </AnimatePresence>
  );
}
