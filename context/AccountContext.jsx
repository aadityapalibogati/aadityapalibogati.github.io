import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { currentUser, sanitize, signUp, signIn, signOut } from '../lib/account';

/** Guest sign-in state shared by the navbar, account page and checkout. */
const AccountContext = createContext(null);

export function AccountProvider({ children }) {
  const [user, setUser] = useState(() => sanitize(currentUser()));

  useEffect(() => {
    const onStorage = () => setUser(sanitize(currentUser()));
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const login = useCallback(async (credentials) => {
    const res = await signIn(credentials);
    if (res.ok) setUser(res.user);
    return res;
  }, []);

  const register = useCallback(async (values) => {
    const res = await signUp(values);
    if (res.ok) setUser(res.user);
    return res;
  }, []);

  const logout = useCallback(() => {
    signOut();
    setUser(null);
  }, []);

  const value = { user, login, register, logout, isAuthed: Boolean(user) };

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export const useAccount = () => {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error('useAccount must be used inside <AccountProvider>');
  return ctx;
};

export default AccountContext;
