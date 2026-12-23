import React, { createContext, useCallback, useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

/** Lightweight toast notifications used across the site. */
const ToastContext = createContext(null);

const ICONS = {
  success: { Icon: CheckCircle2, cls: 'bg-green-100 text-green-600' },
  error: { Icon: AlertTriangle, cls: 'bg-red-100 text-red-600' },
  info: { Icon: Info, cls: 'bg-blue-100 text-blue-600' },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => setToasts((prev) => prev.filter((t) => t.id !== id)), []);

  const push = useCallback(
    (message, type = 'success', title = '') => {
      const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type, title }]);
      window.setTimeout(() => dismiss(id), 4000);
    },
    [dismiss],
  );

  const toast = {
    push,
    success: (msg, title) => push(msg, 'success', title),
    error: (msg, title) => push(msg, 'error', title),
    info: (msg, title) => push(msg, 'info', title),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        className="pointer-events-none fixed bottom-24 right-4 z-[96] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2.5 sm:right-6"
        role="status"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((t) => {
            const { Icon, cls } = ICONS[t.type] || ICONS.info;
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, x: 60, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="pointer-events-auto flex items-start gap-3 rounded-2xl bg-white p-4 shadow-card ring-1 ring-espresso-950/8"
              >
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${cls}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  {t.title && <p className="text-sm font-bold text-espresso-950">{t.title}</p>}
                  <p className="text-sm leading-snug text-espresso-950/70">{t.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(t.id)}
                  aria-label="Dismiss notification"
                  className="rounded-full p-1 text-espresso-950/40 transition hover:bg-espresso-950/5 hover:text-espresso-950"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
};

export default ToastContext;
