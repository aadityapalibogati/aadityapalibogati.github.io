import React from 'react';
import { cn } from '../lib/utils';

/**
 * Hotel Himalayan Palace emblem: a gold crown above Himalayan peaks,
 * inside a deep-navy medallion, with the wordmark beside it.
 */
export function LogoMark({ className = '', size = 44 }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={cn('shrink-0', className)}
      role="img"
      aria-label="Hotel Himalayan Palace logo"
    >
      <defs>
        <linearGradient id="hhp-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecd27e" />
          <stop offset="1" stopColor="#b0824a" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="#0b1728" />
      <circle cx="32" cy="32" r="30" fill="none" stroke="url(#hhp-gold)" strokeWidth="2" opacity="0.9" />
      {/* Himalayan peaks */}
      <path
        d="M12 44l10-16 6 9 6-11 8 18z"
        fill="url(#hhp-gold)"
        opacity="0.95"
      />
      <path d="M22 28l3.4 5.4L28 31" fill="none" stroke="#0b1728" strokeWidth="1.4" strokeLinejoin="round" opacity="0.6" />
      {/* crown */}
      <path
        d="M20 22l4.6 5.2L32 16l7.4 11.2L44 22l-2.4 7H22.4z"
        fill="url(#hhp-gold)"
        stroke="#ecd27e"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="14.4" r="1.9" fill="#ecd27e" />
      <circle cx="19.4" cy="21" r="1.5" fill="#ecd27e" />
      <circle cx="44.6" cy="21" r="1.5" fill="#ecd27e" />
      {/* base line */}
      <path d="M14 48.5h36" stroke="#fbf5ec" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

export default function Logo({ compact = false, light = false, size = 44, className = '' }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark size={size} />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-base font-bold leading-none tracking-tight sm:text-lg ${
              light ? 'text-cream' : 'text-espresso-950'
            }`}
          >
            HIMALAYAN PALACE
          </span>
          <span
            className={`mt-1 text-[8px] font-semibold uppercase leading-none tracking-[0.3em] sm:text-[9px] ${
              light ? 'text-gold-light' : 'text-caramel-dark'
            }`}
          >
            Hotel · Lakeside, Pokhara
          </span>
        </span>
      )}
    </span>
  );
}
