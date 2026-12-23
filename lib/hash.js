/**
 * Small hashing helper shared by the admin gate and guest accounts.
 * SHA-256 via the Web Crypto API when available, deterministic FNV-based
 * fallback otherwise. Nothing here is a substitute for server-side auth on a
 * public deployment — see README.md.
 */
export async function hashString(data) {
  try {
    if (window.crypto?.subtle) {
      const buf = await window.crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(data),
      );
      return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch {
    /* fall through to the lightweight hash */
  }
  let h1 = 0x811c9dc5;
  let h2 = 0x1000193;
  for (let i = 0; i < data.length; i += 1) {
    const c = data.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 + c, 0x85ebca6b) >>> 0;
    h2 = ((h2 << 13) | (h2 >>> 19)) >>> 0;
  }
  return `${h1.toString(16)}${h2.toString(16)}${data.length.toString(16)}`;
}

export const randomSalt = () => {
  const arr = new Uint8Array(16);
  if (window.crypto?.getRandomValues) window.crypto.getRandomValues(arr);
  else for (let i = 0; i < arr.length; i += 1) arr[i] = Math.floor(Math.random() * 256);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
};

export default hashString;
