import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { defaultSettings, defaultLegal } from '../config/site';
import { CATEGORIES, PRODUCTS } from '../data/menu';
import { ROOMS } from '../data/rooms';
import { REVIEWS } from '../data/content';
import { FAQS } from '../data/faqs';
import { FACILITIES } from '../data/facilities';
import { OFFERS } from '../data/offers';
import { read, write } from '../lib/storage';
import { overlaps, nightsBetween, todayISO, addDaysISO } from '../lib/utils';

/**
 * Single source of truth for everything the hotel can edit: settings, rooms,
 * menu, reservations, orders, payments, reviews, messages, FAQs and
 * facilities. Persisted in localStorage so the site works with zero backend
 * setup, and fully manageable from the Admin Dashboard.
 *
 * NOTE: for a public deployment this whole layer can be swapped for
 * Firestore/REST — components only talk to this context.
 */
const SiteContext = createContext(null);

const KEY = 'hhp:v1';

const load = () => read(KEY, null);

export function SiteProvider({ children }) {
  const saved = useMemo(load, []);

  const [settings, setSettings] = useState(() => {
    const s = saved?.settings || {};
    return {
      ...defaultSettings,
      ...s,
      social: { ...defaultSettings.social, ...(s.social || {}) },
      delivery: { ...defaultSettings.delivery, ...(s.delivery || {}) },
      billing: { ...defaultSettings.billing, ...(s.billing || {}) },
      payment: { ...defaultSettings.payment, ...(s.payment || {}) },
      owner: {
        ...defaultSettings.owner,
        ...(s.owner || {}),
        social: { ...defaultSettings.owner.social, ...((s.owner || {}).social || {}) },
      },
      coupons: s.coupons?.length ? s.coupons : defaultSettings.coupons,
      hours: s.hours?.length ? s.hours : defaultSettings.hours,
    };
  });

  const [legal, setLegal] = useState(() => ({ ...defaultLegal, ...(saved?.legal || {}) }));
  const [rooms, setRooms] = useState(() => (saved?.rooms?.length ? saved.rooms : ROOMS));
  const [products, setProducts] = useState(() => (saved?.products?.length ? saved.products : PRODUCTS));
  const [faqs, setFaqs] = useState(() => (saved?.faqs?.length ? saved.faqs : FAQS));
  const [facilities, setFacilities] = useState(() =>
    saved?.facilities?.length ? saved.facilities : FACILITIES,
  );
  const [reviews, setReviews] = useState(() => (saved?.reviews?.length ? saved.reviews : REVIEWS));
  const [offers, setOffers] = useState(() => (saved?.offers?.length ? saved.offers : OFFERS));
  const [reservations, setReservations] = useState(() => saved?.reservations || []);
  const [orders, setOrders] = useState(() => saved?.orders || []);
  const [payments, setPayments] = useState(() => saved?.payments || []);
  const [messages, setMessages] = useState(() => saved?.messages || []);
  const [newsletter, setNewsletter] = useState(() => saved?.newsletter || []);

  /* Persist the whole snapshot whenever anything changes. */
  useEffect(() => {
    write(KEY, {
      settings,
      legal,
      rooms,
      products,
      faqs,
      facilities,
      reviews,
      offers,
      reservations,
      orders,
      payments,
      messages,
      newsletter,
    });
  }, [settings, legal, rooms, products, faqs, facilities, reviews, offers, reservations, orders, payments, messages, newsletter]);

  /* ---------- settings & content ---------- */
  const updateSettings = useCallback((patch) => {
    setSettings((prev) => ({
      ...prev,
      ...patch,
      social: { ...prev.social, ...(patch.social || {}) },
      delivery: { ...prev.delivery, ...(patch.delivery || {}) },
      billing: { ...prev.billing, ...(patch.billing || {}) },
      payment: { ...prev.payment, ...(patch.payment || {}) },
      owner: {
        ...prev.owner,
        ...(patch.owner || {}),
        social: { ...prev.owner.social, ...((patch.owner || {}).social || {}) },
      },
      ...(patch.coupons ? { coupons: patch.coupons } : {}),
      ...(patch.hours ? { hours: patch.hours } : {}),
    }));
  }, []);

  const updateLegal = useCallback((patch) => setLegal((prev) => ({ ...prev, ...patch })), []);

  /* ---------- menu (food) ---------- */
  const saveProduct = useCallback((product) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      return exists ? prev.map((p) => (p.id === product.id ? { ...p, ...product } : p)) : [...prev, product];
    });
  }, []);

  const deleteProduct = useCallback((id) => setProducts((prev) => prev.filter((p) => p.id !== id)), []);

  const toggleAvailability = useCallback(
    (id) => setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, available: !p.available } : p))),
    [],
  );

  /* ---------- rooms ---------- */
  const saveRoom = useCallback((room) => {
    setRooms((prev) => {
      const exists = prev.some((r) => r.id === room.id);
      return exists ? prev.map((r) => (r.id === room.id ? { ...r, ...room } : r)) : [...prev, room];
    });
  }, []);

  const deleteRoom = useCallback((id) => setRooms((prev) => prev.filter((r) => r.id !== id)), []);

  const toggleRoomAvailability = useCallback(
    (id) => setRooms((prev) => prev.map((r) => (r.id === id ? { ...r, available: !r.available } : r))),
    [],
  );

  /**
   * Live availability for a room category over a date range.
   * A room type can never be overbooked: capacity = `count` minus every
   * non-cancelled reservation that overlaps the requested nights.
   * @returns {{ capacity:number, booked:number, free:number, ok:boolean }}
   */
  const roomAvailability = useCallback(
    (roomId, checkIn, checkOut, needed = 1) => {
      const room = rooms.find((r) => r.id === roomId);
      if (!room) return { capacity: 0, booked: 0, free: 0, ok: false };
      const booked = reservations
        .filter(
          (r) =>
            r.kind === 'room' &&
            r.roomId === roomId &&
            r.status !== 'cancelled' &&
            overlaps(r.checkIn, r.checkOut, checkIn, checkOut),
        )
        .reduce((sum, r) => sum + (Number(r.rooms) || 1), 0);
      const capacity = Number(room.count) || 0;
      const free = Math.max(0, capacity - booked);
      return { capacity, booked, free, ok: room.available && free >= needed };
    },
    [rooms, reservations],
  );

  /**
   * Table availability for a restaurant slot. Each booking occupies
   * ceil(guests / 4) tables; the capacity is editable in Admin → Settings.
   */
  const tableAvailability = useCallback(
    (date, meal, time, guests) => {
      const capacity = Number(settings.tableCapacity) || 0;
      const occupied = reservations
        .filter(
          (r) =>
            r.kind === 'table' &&
            r.status !== 'cancelled' &&
            r.date === date &&
            r.meal === meal &&
            (!r.time || !time || r.time === time),
        )
        .reduce((sum, r) => sum + (Number(r.tables) || Math.max(1, Math.ceil((Number(r.guests) || 1) / 4))), 0);
      const needed = Math.max(1, Math.ceil((Number(guests) || 1) / 4));
      const free = Math.max(0, capacity - occupied);
      return { capacity, occupied, needed, free, ok: capacity > 0 && free >= needed };
    },
    [reservations, settings.tableCapacity],
  );

  /** Dates already fully booked for a category (calendar rendering). */
  const bookedNights = useCallback(
    (roomId) =>
      reservations
        .filter((r) => r.kind === 'room' && r.roomId === roomId && r.status !== 'cancelled')
        .flatMap((r) => {
          const nights = [];
          let cursor = r.checkIn;
          while (cursor && cursor < r.checkOut && nights.length < 120) {
            nights.push(cursor);
            cursor = addDaysISO(cursor, 1);
          }
          return nights;
        }),
    [reservations],
  );

  /* ---------- reservations ---------- */
  const addReservation = useCallback((reservation) => setReservations((prev) => [reservation, ...prev]), []);

  const updateReservationStatus = useCallback(
    (id, status) => setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r))),
    [],
  );

  const deleteReservation = useCallback(
    (id) => setReservations((prev) => prev.filter((r) => r.id !== id)),
    [],
  );

  /* ---------- orders ---------- */
  const addOrder = useCallback((order) => setOrders((prev) => [order, ...prev]), []);
  const updateOrderStatus = useCallback(
    (id, status) => setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o))),
    [],
  );
  const deleteOrder = useCallback((id) => setOrders((prev) => prev.filter((o) => o.id !== id)), []);

  /* ---------- payments ---------- */
  const addPayment = useCallback((payment) => setPayments((prev) => [payment, ...prev]), []);
  const updatePaymentStatus = useCallback(
    (id, status) => setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p))),
    [],
  );
  const deletePayment = useCallback((id) => setPayments((prev) => prev.filter((p) => p.id !== id)), []);

  /* ---------- reviews ---------- */
  const addReview = useCallback((review) => setReviews((prev) => [review, ...prev]), []);
  const moderateReview = useCallback(
    (id, approved) => setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, approved } : r))),
    [],
  );
  const deleteReview = useCallback((id) => setReviews((prev) => prev.filter((r) => r.id !== id)), []);

  /* ---------- offers ---------- */
  const saveOffer = useCallback((offer) => {
    setOffers((prev) => {
      const exists = prev.some((o) => o.id === offer.id);
      return exists ? prev.map((o) => (o.id === offer.id ? { ...o, ...offer } : o)) : [...prev, offer];
    });
  }, []);
  const deleteOffer = useCallback((id) => setOffers((prev) => prev.filter((o) => o.id !== id)), []);

  /* ---------- messages ---------- */
  const addMessage = useCallback((msg) => setMessages((prev) => [msg, ...prev]), []);
  const updateMessage = useCallback(
    (id, patch) => setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m))),
    [],
  );
  const deleteMessage = useCallback((id) => setMessages((prev) => prev.filter((m) => m.id !== id)), []);

  /* ---------- FAQs & facilities ---------- */
  const updateFaqs = useCallback((list) => setFaqs(list), []);
  const updateFacilities = useCallback((list) => setFacilities(list), []);

  const addSubscriber = useCallback(
    (email) =>
      setNewsletter((prev) =>
        prev.some((s) => s.email.toLowerCase() === email.toLowerCase())
          ? prev
          : [{ id: `nl-${Date.now()}`, email, at: Date.now() }, ...prev],
      ),
    [],
  );

  const resetDemoData = useCallback(() => {
    setRooms(ROOMS);
    setProducts(PRODUCTS);
    setReviews(REVIEWS);
    setOffers(OFFERS);
    setFaqs(FAQS);
    setFacilities(FACILITIES);
    setSettings(defaultSettings);
    setLegal(defaultLegal);
    setReservations([]);
    setOrders([]);
    setPayments([]);
    setMessages([]);
    setNewsletter([]);
  }, []);

  const categories = CATEGORIES;

  /* Convenience selectors used by the dashboard & account page. */
  const revenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + (Number(o.bill?.total) || Number(o.total) || 0), 0),
    [orders],
  );

  const value = {
    categories,
    rooms,
    products,
    settings,
    legal,
    faqs,
    facilities,
    reviews,
    offers,
    reservations,
    orders,
    payments,
    messages,
    newsletter,
    revenue,
    today: todayISO(),
    updateSettings,
    updateLegal,
    saveProduct,
    deleteProduct,
    toggleAvailability,
    saveRoom,
    deleteRoom,
    toggleRoomAvailability,
    roomAvailability,
    tableAvailability,
    bookedNights,
    addReservation,
    updateReservationStatus,
    deleteReservation,
    addOrder,
    updateOrderStatus,
    deleteOrder,
    addPayment,
    updatePaymentStatus,
    deletePayment,
    addReview,
    moderateReview,
    deleteReview,
    saveOffer,
    deleteOffer,
    addMessage,
    updateMessage,
    deleteMessage,
    updateFaqs,
    updateFacilities,
    addSubscriber,
    resetDemoData,
  };

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
};

export default SiteContext;
