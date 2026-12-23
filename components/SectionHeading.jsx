import React from 'react';
import Reveal from './Reveal';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  children,
}) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center';
  return (
    <div className={`mb-10 flex flex-col gap-4 sm:mb-14 ${alignment}`}>
      {eyebrow && (
        <Reveal variant="fade" className={`eyebrow ${light ? '!text-gold-light' : ''}`}>
          <span className={`h-px w-8 ${light ? 'bg-gold/70' : 'bg-caramel/60'}`} />
          {eyebrow}
          <span className={`h-px w-8 ${light ? 'bg-gold/70' : 'bg-caramel/60'}`} />
        </Reveal>
      )}
      <Reveal
        variant="fade"
        delay={0.08}
        className={`section-title max-w-3xl text-balance ${light ? '!text-cream' : ''}`}
      >
        {title}
      </Reveal>
      {subtitle && (
        <Reveal
          variant="fade"
          delay={0.16}
          className={`max-w-2xl text-base leading-relaxed sm:text-lg ${
            light ? 'text-cream/70' : 'text-espresso-950/65'
          }`}
        >
          {subtitle}
        </Reveal>
      )}
      {children}
    </div>
  );
}
