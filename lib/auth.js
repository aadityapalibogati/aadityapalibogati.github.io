/**
 * ---------------------------------------------------------------------------
 *  ADMIN GATE  (local mode)
 * ---------------------------------------------------------------------------
 *  • The hotel creates a private Admin PIN on first visit to /admin.
 *  • Only a SALT + SHA-256 HASH of that PIN is stored — the plain PIN is
 *    never written anywhere in the source code or storage.
 *  • 5 wrong attempts trigger a progressive lockout (brute-force guard).
 *  • The session expires automatically after 2 hours.
 *
 *  IMPORTANT — production hardening:
 *    This gate protects a browser-local dashboard. For a public deployment,
 *    swap it for Firebase Authentication (or any server-side auth) using the
 *    environment variables in .env.example. NEVER hardcode a password in the
 *    frontend bundle — anything shipped to the browser can be read.
 * ---------------------------------------------------------------------------
 */
import { read, write, remove } from './storage';
import { hashString, randomSalt } from './hash';

const CRED_KEY = 'admin:credential';
const LOCK_KEY = 'admin:lock';
const SESSION_KEY = 'admin:session';
const SESSION_MS = 1000 * 60 * 60 * 2; // 2 hours
const MAX_FAILS = 5;
const BASE_LOCK_MS = 30_000;

const hashPin = (pin, salt) => hashString(`${salt}::${pin}::hhp-admin`);

export const credentialExists = () => Boolean(read(CRED_KEY, null));

export const validatePin = (pin) => {
  const value = String(pin ?? '');
  if (value.length < 6) return 'PIN must be at least 6 characters.';
  if (value.length > 64) return 'PIN must be 64 characters or fewer.';
  return null;
};

export async function createCredential(pin) {
  const error = validatePin(pin);
  if (error) return { ok: false, error };
  const salt = randomSalt();
  const hash = await hashPin(pin, salt);
  write(CRED_KEY, { salt, hash, createdAt: Date.now() });
  openSession();
  return { ok: true };
}

const lockState = () => read(LOCK_KEY, { fails: 0, until: 0 });

export const lockedFor = () => Math.max(0, (lockState().until || 0) - Date.now());

export async function verifyCredential(pin) {
  const remaining = lockedFor();
  if (remaining > 0) {
    return { ok: false, locked: true, retryIn: Math.ceil(remaining / 1000) };
  }

  const cred = read(CRED_KEY, null);
  if (!cred) return { ok: false, error: 'No admin PIN has been created yet.' };

  const hash = await hashPin(pin, cred.salt);
  if (hash === cred.hash) {
    remove(LOCK_KEY);
    openSession();
    return { ok: true };
  }

  const state = lockState();
  const fails = (state.fails || 0) + 1;
  const until = fails >= MAX_FAILS ? Date.now() + BASE_LOCK_MS * Math.min(fails - 4, 6) : 0;
  write(LOCK_KEY, { fails, until });
  return {
    ok: false,
    error:
      fails >= MAX_FAILS
        ? `Too many attempts. Try again in ${Math.ceil((until - Date.now()) / 1000)}s.`
        : `Incorrect PIN. ${MAX_FAILS - fails} attempt(s) left before lockout.`,
  };
}

export function openSession() {
  try {
    sessionStorage.setItem(SESSION_KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
}

export function sessionValid() {
  try {
    const ts = Number(sessionStorage.getItem(SESSION_KEY));
    return Boolean(ts) && Date.now() - ts < SESSION_MS;
  } catch {
    return false;
  }
}

export function endSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}
