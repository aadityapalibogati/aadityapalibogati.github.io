import React from 'react';
import { motion } from 'framer-motion';
import { ImagePlus, Link2, Trash2, X } from 'lucide-react';
import { optimizeImage } from '../lib/image';
import { cn } from '../lib/utils';

export const Card = ({ className = '', children }) => (
  <div className={cn('rounded-3xl bg-white p-5 shadow-soft ring-1 ring-espresso-950/5', className)}>
    {children}
  </div>
);

export const PanelTitle = ({ title, subtitle, action }) => (
  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
    <div>
      <h2 className="font-display text-xl font-bold text-espresso-950">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-espresso-950/55">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export const Toggle = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={cn(
      'relative h-6 w-11 shrink-0 rounded-full transition',
      checked ? 'bg-green-500' : 'bg-espresso-950/20',
    )}
  >
    <span
      className={cn(
        'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all',
        checked ? 'left-[22px]' : 'left-0.5',
      )}
    />
  </button>
);

export const Field = ({ label, hint, children }) => (
  <label className="block">
    <span className="label">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-[11px] text-espresso-950/45">{hint}</span>}
  </label>
);

export const EmptyState = ({ title, text }) => (
  <div className="rounded-3xl bg-white p-10 text-center shadow-soft ring-1 ring-espresso-950/5">
    <p className="font-display text-lg font-bold text-espresso-950">{title}</p>
    <p className="mx-auto mt-1.5 max-w-md text-sm text-espresso-950/55">{text}</p>
  </div>
);

/** Upload-or-paste-URL image input with automatic compression. */
export function ImageInput({ value, onChange, label = 'Photo', square = false }) {
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const dataUrl = await optimizeImage(file, { maxWidth: 900 });
      onChange(dataUrl);
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex gap-3">
        <div
          className={cn(
            'grid shrink-0 place-items-center overflow-hidden rounded-2xl border border-dashed border-espresso-950/20 bg-cream-soft',
            square ? 'h-24 w-24' : 'h-24 w-32',
          )}
        >
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus className="h-6 w-6 text-espresso-950/30" />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <label className="btn btn-primary !cursor-pointer !py-2.5 !text-xs">
              {busy ? 'Optimising…' : 'Upload image'}
              <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={busy} />
            </label>
            {value && (
              <button
                type="button"
                className="btn btn-ghost !py-2.5 !text-xs !text-red-500"
                onClick={() => onChange('')}
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            )}
          </div>
          <div className="relative">
            <Link2 className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-espresso-950/35" />
            <input
              className="field !py-2 !pl-9 !text-xs"
              placeholder="…or paste an image URL"
              value={value && value.startsWith('http') ? value : ''}
              onChange={(e) => onChange(e.target.value)}
            />
          </div>
          {error && <p className="text-[11px] text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}

/** Simple slide-over modal used by the product / offer editors. */
export function Modal({ open, onClose, title, children, wide = false }) {
  React.useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-end justify-center bg-espresso-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          'max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-cream p-5 shadow-card sm:rounded-3xl sm:p-6',
          wide ? 'max-w-3xl' : 'max-w-xl',
        )}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-espresso-950">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full bg-espresso-950/5 hover:bg-espresso-950/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </motion.div>
    </div>
  );
};

export default Card;
