import React, { useMemo, useState } from 'react';
import { Star, ShieldCheck, CheckCircle2, MessageSquareHeart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSite } from '../context/SiteContext';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { useToast } from '../context/ToastContext';
import { uid, cn } from '../lib/utils';

const CATEGORIES = [
  { key: 'cleanliness', label: 'Cleanliness' },
  { key: 'hospitality', label: 'Hospitality' },
  { key: 'food', label: 'Food' },
  { key: 'comfort', label: 'Comfort' },
  { key: 'location', label: 'Location' },
  { key: 'overall', label: 'Overall' },
];

function Stars({ value, size = 'h-4 w-4' }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={cn(size, n <= Math.round(value) ? 'fill-gold text-gold' : 'text-espresso-950/15')}
        />
      ))}
    </span>
  );
}

export default function ReviewsSection() {
  const { reviews, addReview } = useSite();
  const toast = useToast();
  const approved = reviews.filter((r) => r.approved);
  const samples = approved.filter((r) => r.isSample);
  const real = approved.filter((r) => !r.isSample);

  const averages = useMemo(() => {
    const base = approved.length ? approved : [];
    const avg = (key) =>
      base.length
        ? (base.reduce((s, r) => s + Number(r.categories?.[key] || r.rating || 0), 0) / base.length).toFixed(1)
        : '—';
    return { cleanliness: avg('cleanliness'), hospitality: avg('hospitality'), food: avg('food'), comfort: avg('comfort'), location: avg('location'), overall: avg('overall') };
  }, [approved]);

  const [form, setForm] = useState({ name: '', text: '', ratings: { cleanliness: 5, hospitality: 5, food: 5, comfort: 5, location: 5, overall: 5 } });
  const [errors, setErrors] = useState({});

  const setRating = (key, value) => setForm((p) => ({ ...p, ratings: { ...p.ratings, [key]: value } }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (form.text.trim().length < 15) next.text = 'Please write at least 15 characters.';
    setErrors(next);
    if (Object.keys(next).length) return;

    const avg =
      Object.values(form.ratings).reduce((s, v) => s + v, 0) / Object.values(form.ratings).length;
    addReview({
      id: uid('rev'),
      name: form.name.trim(),
      role: 'Guest review',
      rating: Math.round(avg),
      categories: { ...form.ratings },
      text: form.text.trim(),
      avatar: '',
      isSample: false,
      approved: false,
      at: Date.now(),
    });
    setForm({ ...form, name: '', text: '' });
    toast.success('Thank you! Your review is waiting for hotel approval before it appears.', 'Review submitted');
  };

  const display = [...real, ...samples].slice(0, 6);

  return (
    <section className="relative overflow-hidden bg-cream py-16 sm:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Guest Reviews"
          title="What guests say — honestly shown"
          subtitle="Only reviews approved by the hotel appear here. Sample cards are clearly labelled until genuine feedback arrives."
        />

        {/* category rating summary */}
        <Reveal className="mb-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <div
              key={c.key}
              className="rounded-2xl bg-white p-4 text-center shadow-soft ring-1 ring-espresso-950/5"
            >
              <p className="font-display text-2xl font-bold text-espresso-950">{averages[c.key]}</p>
              <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-espresso-950/50">
                {c.label}
              </p>
              <div className="mt-1.5 flex justify-center">
                <Stars value={Number(averages[c.key]) || 0} size="h-3 w-3" />
              </div>
            </div>
          ))}
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* reviews grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {display.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.07} className="h-full">
                <article className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-soft ring-1 ring-espresso-950/5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-base font-bold text-espresso-950">{r.name}</p>
                      <p className="text-xs text-espresso-950/50">{r.role}</p>
                    </div>
                    <Stars value={r.rating} />
                  </div>
                  <p className="mt-3.5 flex-1 text-sm leading-relaxed text-espresso-950/70">{r.text}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-espresso-950/8 pt-3">
                    <span className="flex flex-wrap gap-1.5">
                      {CATEGORIES.slice(0, 3).map((c) => (
                        <span
                          key={c.key}
                          className="rounded-full bg-cream px-2 py-1 text-[10px] font-semibold text-espresso-950/60 ring-1 ring-espresso-950/8"
                        >
                          {c.label} {r.categories?.[c.key] ?? '—'}★
                        </span>
                      ))}
                    </span>
                    {r.isSample && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                        Sample
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* review form */}
          <Reveal variant="right" delay={0.15} className="lg:col-span-5">
            <form onSubmit={submit} noValidate className="rounded-3xl bg-espresso-950 p-7 text-cream ring-1 ring-white/10">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-espresso-950">
                  <MessageSquareHeart className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">Leave a review</h3>
                  <p className="text-xs text-cream/55">Published only after hotel approval.</p>
                </div>
              </div>

              <div className="mt-5">
                <label className="label !text-cream/60" htmlFor="rv-name">Your name *</label>
                <input
                  id="rv-name"
                  className="field !border-white/15 !bg-white/8 !text-cream placeholder:!text-cream/35"
                  placeholder="Guest name"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    setErrors({ ...errors, name: undefined });
                  }}
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
                {CATEGORIES.map((c) => (
                  <div key={c.key}>
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-cream/50">
                      {c.label}
                    </p>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          aria-label={`Rate ${c.label} ${n}`}
                          onClick={() => setRating(c.key, n)}
                          className="transition hover:scale-110"
                        >
                          <Star
                            className={cn(
                              'h-4 w-4',
                              n <= form.ratings[c.key] ? 'fill-gold text-gold' : 'text-cream/25',
                            )}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <label className="label !text-cream/60" htmlFor="rv-text">Your experience *</label>
                <textarea
                  id="rv-text"
                  rows={4}
                  className="field !border-white/15 !bg-white/8 !text-cream placeholder:!text-cream/35 resize-none"
                  placeholder="How was your room, the food and the service?"
                  value={form.text}
                  onChange={(e) => {
                    setForm({ ...form, text: e.target.value });
                    setErrors({ ...errors, text: undefined });
                  }}
                />
                {errors.text && <p className="mt-1 text-xs text-red-400">{errors.text}</p>}
              </div>

              <button type="submit" className="btn-gold mt-5 w-full">
                Submit for approval
              </button>

              <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-cream/45">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                We never publish unverified ratings. Fake or promotional testimonials are not allowed —
                every review is checked by the hotel first.
              </p>
            </form>
          </Reveal>
        </div>

        <AnimatePresence>
          {samples.length > 0 && (
            <Reveal delay={0.2} className="mt-8 flex justify-center">
              <p className="flex items-center gap-2 rounded-full bg-amber-50 px-5 py-2.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
                <CheckCircle2 className="h-4 w-4" />
                {samples.length} sample card(s) shown for layout — replace them from Admin → Reviews.
              </p>
            </Reveal>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
