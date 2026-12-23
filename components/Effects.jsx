import React, { useMemo } from 'react';

/**
 * Ambient gold dust motes — the site's signature background motion.
 * Pure CSS transforms (GPU friendly) and disabled under
 * prefers-reduced-motion by the global rule in index.css.
 */
export function GoldDust({ count = 16, className = '' }) {
  const motes = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: `${(i * 61) % 100}%`,
        delay: `${(i * 1.9) % 16}s`,
        duration: `${15 + ((i * 3) % 10)}s`,
        size: 3 + ((i * 7) % 5),
        drift: 20 + ((i * 13) % 40),
      })),
    [count],
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {motes.map((m, i) => (
        <span
          key={i}
          className="absolute -top-3 animate-dust-drift rounded-full bg-gold/50"
          style={{
            left: `${m.left}%`,
            width: m.size,
            height: m.size,
            animationDelay: m.delay,
            animationDuration: m.duration,
            ['--drift']: `${m.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

/** Thin decorative gold rule used between sections. */
export function GoldRule({ className = '' }) {
  return (
    <span className={`mx-auto block h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent ${className}`} aria-hidden="true" />
  );
}

/** Subtle repeating grain texture overlay. */
export function Grain({ className = '' }) {
  return <div className={`grain pointer-events-none absolute inset-0 ${className}`} aria-hidden="true" />;
}

export default GoldDust;
