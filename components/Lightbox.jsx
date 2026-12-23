import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

/** Accessible lightbox with keyboard navigation. */
export default function Lightbox({ images, index, onClose, onNavigate }) {
  useEffect(() => {
    if (index === null || index === undefined) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + images.length) % images.length);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [index, images.length, onClose, onNavigate]);

  const active = images[index];

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-espresso-950/90 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={active.caption || 'Image preview'}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-cream transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            onClick={onClose}
            aria-label="Close preview"
          >
            <X className="h-6 w-6" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-cream transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:left-6"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index - 1 + images.length) % images.length);
                }}
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-cream transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:right-6"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index + 1) % images.length);
                }}
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <motion.figure
            key={active.id}
            className="max-h-[85vh] w-full max-w-4xl"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.src}
              alt={active.caption || 'Gallery image'}
              className="max-h-[75vh] w-full rounded-3xl object-contain shadow-card"
            />
            <figcaption className="mt-4 text-center text-sm uppercase tracking-[0.25em] text-cream/75">
              {active.caption}
              <span className="ml-3 text-gold-light">
                {index + 1} / {images.length}
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
