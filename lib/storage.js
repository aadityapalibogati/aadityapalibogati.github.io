/**
 * Namespaced, failure-proof localStorage helpers.
 * Every write is wrapped in try/catch so private-mode or quota errors never
 * break the storefront.
 */
const NS = 'hhp:';

export const read = (key, fallback = null) => {
  try {
    const raw = localStorage.getItem(NS + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};

export const write = (key, value) => {
  try {
    localStorage.setItem(NS + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

export const remove = (key) => {
  try {
    localStorage.removeItem(NS + key);
  } catch {
    /* ignore */
  }
};

export default { read, write, remove };
