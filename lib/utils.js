/** Tiny class-name helper. */
export const cn = (...parts) => parts.filter(Boolean).join(' ');

/** Nepalese Rupee formatting — sample prices only, always editable. */
const nf = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
export const formatNPR = (amount = 0) => `Rs. ${nf.format(Math.round(Number(amount) || 0))}`;

/** A value counts as "configured" only when the owner has supplied it. */
export const isConfigured = (value) =>
  typeof value === 'string' && value.trim().length > 0 && !value.includes('REPLACE');

/** Strip everything except digits for WhatsApp international numbers. */
export const normalizePhone = (value = '') => String(value).replace(/\D/g, '');

export const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

/** Material-style ripple that grows from the click point. */
export const ripple = (event) => {
  const el = event.currentTarget;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const span = document.createElement('span');
  span.className = 'ripple';
  span.style.width = span.style.height = `${size}px`;
  span.style.left = `${event.clientX - rect.left - size / 2}px`;
  span.style.top = `${event.clientY - rect.top - size / 2}px`;
  el.appendChild(span);
  window.setTimeout(() => span.remove(), 700);
};

/** Attach to <button> onClick: ripple(e); doSomething() */
export const withRipple = (handler) => (event) => {
  ripple(event);
  return handler?.(event);
};

/** Small delay helper for staged UI transitions. */
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const uid = (prefix = 'id') =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/* ---------------- date helpers (ISO = YYYY-MM-DD, local time) ------------- */

export const toISO = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
};

export const todayISO = () => toISO(new Date());

export const addDaysISO = (iso, days) => {
  const d = iso ? new Date(`${iso}T00:00:00`) : new Date();
  d.setDate(d.getDate() + days);
  return toISO(d);
};

/** Whole nights between two ISO dates (minimum 1). */
export const nightsBetween = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const a = new Date(`${checkIn}T00:00:00`).getTime();
  const b = new Date(`${checkOut}T00:00:00`).getTime();
  return Math.max(0, Math.round((b - a) / 86400000));
};

/** Friendly date like "12 Jan 2026". */
export const formatDate = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) => {
  if (!iso) return '—';
  try {
    return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', opts);
  } catch {
    return iso;
  }
};

/** True when [aStart, aEnd) overlaps [bStart, bEnd). */
export const overlaps = (aStart, aEnd, bStart, bEnd) =>
  Boolean(aStart && aEnd && bStart && bEnd && aStart < bEnd && bStart < aEnd);
