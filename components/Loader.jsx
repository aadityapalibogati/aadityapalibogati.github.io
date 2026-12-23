import React from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

/** Branded loading screen shown while the app boots. */
export default function Loader({ visible }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center loader-gradient"
      initial={{ opacity: 1 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      aria-hidden={!visible}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-5"
      >
        <Logo light size={84} compact />
        <div className="text-center">
          <p className="font-display text-2xl font-semibold text-cream sm:text-3xl">
            Hotel Himalayan Palace
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.4em] text-gold-light">
            Lakeside Road · Pokhara, Nepal
          </p>
        </div>

        <div className="mt-3 h-1 w-52 overflow-hidden rounded-full bg-white/15">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-gold-light via-gold to-caramel"
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.1, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
