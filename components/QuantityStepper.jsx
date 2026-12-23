import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';

/** Touch-friendly quantity stepper. */
export default function QuantityStepper({ value, onChange, onRemove, size = 'md', max = 99 }) {
  const small = size === 'sm';
  const btn = cn(
    'grid place-items-center rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-gold',
    small ? 'h-8 w-8' : 'h-10 w-10',
    'bg-espresso-950/5 text-espresso-950 hover:bg-espresso-950 hover:text-cream',
  );

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-full bg-cream-soft p-1 ring-1 ring-espresso-950/10',
        small && 'gap-0.5',
      )}
      role="group"
      aria-label="Quantity"
    >
      <button
        type="button"
        className={btn}
        onClick={() => (value <= 1 && onRemove ? onRemove() : onChange(value - 1))}
        aria-label={value <= 1 && onRemove ? 'Remove item' : 'Decrease quantity'}
      >
        {value <= 1 && onRemove ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
      </button>
      <span
        className={cn(
          'min-w-[2rem] text-center font-semibold tabular-nums text-espresso-950',
          small ? 'text-sm' : 'text-base',
        )}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(Math.min(value + 1, max))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
