import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, Phone, MessageCircle, CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { useCart } from '../context/CartContext';
import { isConfigured, normalizePhone } from '../lib/utils';

/** Floating WhatsApp / call button + back-to-top + scroll progress. */
export default function FloatingButtons() {
  const { settings } = useSite();
  const { count } = useCart();
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 550);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const wa = isConfigured(settings.whatsapp) ? normalizePhone(settings.whatsapp) : '';
  const tel = isConfigured(settings.phone) ? settings.phone.replace(/\s/g, '') : '';

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-gold-light via-gold to-caramel"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      <div
        className={`fixed right-4 z-[65] flex flex-col items-end gap-3 transition-all duration-300 sm:right-6 ${
          count > 0 ? 'bottom-24 sm:bottom-28' : 'bottom-5 sm:bottom-7'
        }`}
      >
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.6, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6, y: 10 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="grid h-11 w-11 place-items-center rounded-full bg-white text-espresso-950 shadow-card ring-1 ring-espresso-950/10 transition hover:bg-espresso-950 hover:text-cream"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {wa ? (
          <motion.a
            href={`https://wa.me/${wa}?text=${encodeURIComponent(
              `Hello ${settings.brandName}! I'd like to ask about rooms and dining.`,
            )}`}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Chat with us on WhatsApp"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
            className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-12px_rgba(37,211,102,0.9)] transition hover:scale-110"
          >
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" aria-hidden="true" />
            <MessageCircle className="relative h-7 w-7" />
            <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full bg-espresso-950 px-3.5 py-2 text-xs font-semibold text-cream shadow-card group-hover:block">
              Chat with the hotel
            </span>
          </motion.a>
        ) : tel ? (
          <motion.a
            href={`tel:${tel}`}
            aria-label="Chat with the hotel on WhatsApp"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
            className="grid h-14 w-14 place-items-center rounded-full bg-espresso-950 text-gold-light shadow-card transition hover:scale-110"
          >
            <Phone className="h-6 w-6" />
          </motion.a>
        ) : null}
      </div>

      {/* ---------- floating booking button ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 240, damping: 22 }}
        className={`fixed left-4 z-[65] sm:left-6 ${count > 0 ? 'bottom-24 sm:bottom-28' : 'bottom-5 sm:bottom-7'}`}
      >
        <Link
          to="/reservations"
          className="group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-gold-light via-gold to-caramel px-5 py-3.5 text-sm font-bold text-espresso-950 shadow-[0_16px_38px_-14px_rgba(212,175,55,0.9)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-14px_rgba(212,175,55,0.95)]"
        >
          <CalendarCheck className="h-5 w-5" />
          <span className="hidden sm:inline">Book Now</span>
        </Link>
      </motion.div>
    </>
  );
}
