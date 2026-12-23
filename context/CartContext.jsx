import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { read, write } from '../lib/storage';
import { useSite } from './SiteContext';

const CartContext = createContext(null);
const KEY = 'cart:v2';
const COUPON_KEY = 'cart:coupon';

export function CartProvider({ children }) {
  const { products, settings } = useSite();
  const [items, setItems] = useState(() => read(KEY, []));
  const [couponCode, setCouponCode] = useState(() => read(COUPON_KEY, ''));
  const [open, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState(null);
  const firstRun = React.useRef(true);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    write(KEY, items);
  }, [items]);

  useEffect(() => {
    write(COUPON_KEY, couponCode || '');
  }, [couponCode]);

  /* Drop cart lines whose dish was deleted by the hotel. */
  useEffect(() => {
    if (!items.length) return;
    setItems((prev) => prev.filter((line) => products.some((p) => p.id === line.id)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products]);

  const add = useCallback((product, qty = 1) => {
    if (!product?.available) return;
    setItems((prev) => {
      const found = prev.find((l) => l.id === product.id);
      return found
        ? prev.map((l) => (l.id === product.id ? { ...l, qty: l.qty + qty } : l))
        : [...prev, { id: product.id, qty }];
    });
    setLastAdded({ id: product.id, at: Date.now() });
    setOpen(true);
  }, []);

  const setQty = useCallback((id, qty) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(qty, 99) } : l)),
    );
  }, []);

  const remove = useCallback((id) => setItems((prev) => prev.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => {
    setItems([]);
    setCouponCode('');
  }, []);

  const lines = useMemo(
    () =>
      items
        .map((l) => {
          const product = products.find((p) => p.id === l.id);
          return product ? { ...product, qty: l.qty } : null;
        })
        .filter(Boolean),
    [items, products],
  );

  const subtotal = useMemo(() => lines.reduce((sum, l) => sum + l.price * l.qty, 0), [lines]);
  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);

  /* ---------- coupon + tax/service bill ---------- */
  const coupon = useMemo(() => {
    if (!couponCode) return null;
    const found = (settings.coupons || []).find(
      (c) => c.active !== false && c.code.toLowerCase() === couponCode.toLowerCase(),
    );
    return found || null;
  }, [couponCode, settings.coupons]);

  const discount = useMemo(() => {
    if (!coupon) return 0;
    const raw = coupon.type === 'flat' ? Number(coupon.value) || 0 : (subtotal * (Number(coupon.value) || 0)) / 100;
    return Math.min(subtotal, Math.round(raw));
  }, [coupon, subtotal]);

  const bill = useMemo(() => {
    const vatRate = Number(settings.billing?.vat) || 0;
    const serviceRate = Number(settings.billing?.service) || 0;
    const base = Math.max(0, subtotal - discount);
    const vat = Math.round((base * vatRate) / 100);
    const service = Math.round((base * serviceRate) / 100);
    return {
      subtotal,
      discount,
      couponCode: coupon ? coupon.code : '',
      vat,
      vatRate,
      service,
      serviceRate,
      total: base + vat + service,
    };
  }, [subtotal, discount, coupon, settings.billing]);

  /** Validate a coupon code; returns { ok, message }. */
  const applyCoupon = useCallback(
    (code) => {
      const value = String(code || '').trim();
      if (!value) return { ok: false, message: 'Enter a coupon code.' };
      const found = (settings.coupons || []).find(
        (c) => c.active !== false && c.code.toLowerCase() === value.toLowerCase(),
      );
      if (!found) return { ok: false, message: 'That coupon code is not valid.' };
      setCouponCode(found.code);
      return { ok: true, message: `Coupon ${found.code} applied.` };
    },
    [settings.coupons],
  );

  const clearCoupon = useCallback(() => setCouponCode(''), []);

  const value = {
    items: lines,
    count,
    subtotal,
    bill,
    coupon,
    couponCode,
    applyCoupon,
    clearCoupon,
    open,
    setOpen,
    add,
    setQty,
    remove,
    clear,
    lastAdded,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
};

export default CartContext;
