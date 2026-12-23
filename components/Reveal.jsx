import React from 'react';
import { motion } from 'framer-motion';

const variants = {
  fade: { opacity: 0, y: 28 },
  left: { opacity: 0, x: -36 },
  right: { opacity: 0, x: 36 },
  zoom: { opacity: 0, scale: 0.94 },
  blur: { opacity: 0, filter: 'blur(10px)' },
};

/** Lightweight scroll-triggered reveal used across the site. */
export default function Reveal({
  children,
  variant = 'fade',
  delay = 0,
  duration = 0.7,
  amount = 0.25,
  once = true,
  className = '',
  as = 'div',
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={variants[variant] || variants.fade}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
