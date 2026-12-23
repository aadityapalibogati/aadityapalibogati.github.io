/**
 * ---------------------------------------------------------------------------
 *  GUEST ACCOUNTS (local mode)
 * ---------------------------------------------------------------------------
 *  A lightweight sign-in for hotel guests: create an account, then your
 *  orders and reservations are linked to it on the Account page.
 *
 *  • Only a SALT + SHA-256 HASH of the password is stored — the plain
 *    password is never written to storage or source code.
 *  • Everything lives in this browser (localStorage). For a public
 *    deployment, swap this file for Firebase Authentication (slots are in
 *    .env.example) — the rest of the site only calls these functions.
 * ---------------------------------------------------------------------------
 */
import { read, write } from './storage';
import { hashString, randomSalt } from './hash';

const KEY = 'accounts';
const SESSION_KEY = 'account:session';

const loadAccounts = () => read(KEY, []) || [];
const saveAccounts = (list) => write(KEY, list);

export const currentUser = () => {
  try {
    const email = sessionStorage.getItem(SESSION_KEY);
    if (!email) return null;
    return loadAccounts().find((a) => a.email === email) || null;
  } catch {
    return null;
  }
};

export const sanitize = (account) =>
  account ? { name: account.name, email: account.email, phone: account.phone } : null;

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();

export async function signUp({ name, email, phone, password }) {
  const mail = normalizeEmail(email);
  if (name.trim().length < 2) return { ok: false, error: 'Please enter your name.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return { ok: false, error: 'Please enter a valid e-mail address.' };
  if (String(password).length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };

  const accounts = loadAccounts();
  if (accounts.some((a) => a.email === mail)) {
    return { ok: false, error: 'An account with this e-mail already exists — please sign in instead.' };
  }

  const salt = randomSalt();
  const hash = await hashString(`${salt}::${password}::hhp-guest`);
  const account = {
    name: name.trim(),
    email: mail,
    phone: String(phone || '').trim(),
    salt,
    hash,
    createdAt: Date.now(),
  };
  saveAccounts([...accounts, account]);
  openAccountSession(mail);
  return { ok: true, user: sanitize(account) };
}

export async function signIn({ email, password }) {
  const mail = normalizeEmail(email);
  const accounts = loadAccounts();
  const account = accounts.find((a) => a.email === mail);
  if (!account) return { ok: false, error: 'No account found with that e-mail address.' };

  const hash = await hashString(`${account.salt}::${password}::hhp-guest`);
  if (hash !== account.hash) return { ok: false, error: 'Incorrect password. Please try again.' };

  openAccountSession(mail);
  return { ok: true, user: sanitize(account) };
}

export function signOut() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

function openAccountSession(email) {
  try {
    sessionStorage.setItem(SESSION_KEY, email);
  } catch {
    /* ignore */
  }
}

export default { currentUser, sanitize, signUp, signIn, signOut };
