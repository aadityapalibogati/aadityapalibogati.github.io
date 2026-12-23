import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import { cn } from '../lib/utils';

/**
 * Image with:
 *  • lazy loading + async decoding (performance)
 *  • a graceful gradient fallback if the URL fails (no broken-image icons)
 *  • a soft shimmer skeleton while loading
 */
export default function SmartImage({
  src,
  alt = '',
  className = '',
  imgClassName = 'object-cover',
  ratio = 'aspect-[4/3]',
  eager = false,
  fallbackLabel = 'Hotel Himalayan Palace',
}) {
  const [status, setStatus] = useState('loading');
  const failed = status === 'error';

  return (
    <div className={cn('relative overflow-hidden bg-espresso-100', ratio, className)}>
      {status === 'loading' && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-espresso-100 via-cream-deep to-espresso-200" />
      )}

      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-espresso-800 via-espresso-900 to-espresso-950 p-4 text-center">
          <Building2 className="h-7 w-7 text-gold-light" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-cream/70">
            {fallbackLabel}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('error')}
          className={cn(
            'h-full w-full transition-all duration-700',
            status === 'ready' ? 'scale-100 opacity-100' : 'scale-105 opacity-0',
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
