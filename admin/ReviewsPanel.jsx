import React from 'react';
import { Check, X, Trash2, Star } from 'lucide-react';
import { PanelTitle, EmptyState } from './ui';
import { useSite } from '../context/SiteContext';
import { cn } from '../lib/utils';

export default function ReviewsPanel() {
  const { reviews, moderateReview, deleteReview } = useSite();

  return (
    <div>
      <PanelTitle
        title="Customer Reviews"
        subtitle="Approve genuine reviews before they appear publicly. Sample cards can be deleted once real feedback arrives."
      />

      {reviews.length === 0 ? (
        <EmptyState title="No reviews yet" text="Submitted reviews will wait here for your approval." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((r) => (
            <article key={r.id} className="flex flex-col rounded-3xl bg-white p-5 shadow-soft ring-1 ring-espresso-950/5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-espresso-950 font-display font-bold text-gold-light">
                    {r.name.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-espresso-950">{r.name}</p>
                    <span className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className={cn('h-3.5 w-3.5', i <= r.rating ? 'fill-gold text-gold' : 'text-espresso-950/20')}
                        />
                      ))}
                    </span>
                  </div>
                </div>
                {r.isSample && (
                  <span className="rounded-full bg-espresso-950/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-espresso-950/50">
                    Sample
                  </span>
                )}
              </div>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-espresso-950/70">{r.text}</p>

              <div className="mt-4 flex items-center gap-2 border-t border-espresso-950/8 pt-3">
                <span
                  className={cn(
                    'rounded-full px-2.5 py-1 text-[10px] font-bold uppercase',
                    r.approved === false
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-green-100 text-green-700',
                  )}
                >
                  {r.approved === false ? 'Pending' : 'Live'}
                </span>

                <div className="ml-auto flex gap-1.5">
                  {r.approved === false && (
                    <button
                      type="button"
                      onClick={() => moderateReview(r.id, true)}
                      aria-label="Approve review"
                      className="grid h-8 w-8 place-items-center rounded-full bg-green-50 text-green-600 transition hover:bg-green-600 hover:text-white"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </button>
                  )}
                  {r.approved !== false && (
                    <button
                      type="button"
                      onClick={() => moderateReview(r.id, false)}
                      aria-label="Hide review"
                      className="grid h-8 w-8 place-items-center rounded-full bg-cream-soft text-espresso-950/60 transition hover:bg-espresso-950 hover:text-cream"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteReview(r.id)}
                    aria-label="Delete review"
                    className="grid h-8 w-8 place-items-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
