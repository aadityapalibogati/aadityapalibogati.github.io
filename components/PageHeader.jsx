import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home as HomeIcon } from 'lucide-react';
import Reveal from './Reveal';

/**
 * Shared dark page header used by every inner page: eyebrow, title,
 * optional subtitle, optional breadcrumb and optional background image.
 */
export default function PageHeader({ eyebrow, title, subtitle, crumbs = [], image }) {
  return (
    <header className="page-hero">
      {/* decorative backdrop */}
      <div className="absolute inset-0 loader-gradient" aria-hidden="true" />
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
      )}
      <div className="grain absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -bottom-24 left-1/2 h-64 w-[46rem] -translate-x-1/2 rounded-full bg-gold/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-cream/50">
              <li className="flex items-center gap-1.5">
                <Link to="/" className="inline-flex items-center gap-1 transition hover:text-gold-light">
                  <HomeIcon className="h-3.5 w-3.5" /> Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3" />
                  {c.to ? (
                    <Link to={c.to} className="transition hover:text-gold-light">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-cream/80">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <Reveal variant="fade" className="eyebrow !text-gold-light">
            <span className="h-px w-8 bg-gold/70" />
            {eyebrow}
            <span className="h-px w-8 bg-gold/70" />
          </Reveal>
        )}
        <Reveal
          variant="fade"
          delay={0.06}
          className="mt-4 max-w-4xl font-display text-4xl leading-[1.1] text-cream sm:text-5xl lg:text-6xl"
        >
          {title}
        </Reveal>
        {subtitle && (
          <Reveal variant="fade" delay={0.12} className="mt-5 max-w-2xl text-base leading-relaxed text-cream/65 sm:text-lg">
            {subtitle}
          </Reveal>
        )}
      </div>
    </header>
  );
}
