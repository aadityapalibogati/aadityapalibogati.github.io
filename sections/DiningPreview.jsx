import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Flame, ArrowRight, Plus, Star } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { useCart } from '../context/CartContext';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SmartImage from '../components/SmartImage';
import { formatNPR } from '../lib/utils';

export default function DiningPreview() {
  const { categories, products } = useSite();
  const { add } = useCart();
  const signature = products.filter((p) => p.featured).concat(products.filter((p) => !p.featured)).slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-cream py-16 sm:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Restaurant & Food Menu"
          title="Twelve kitchens of flavour, one address"
          subtitle="From a hearty Nepali thali to sizzling Chinese, Indian, continental and fast food — dine in, take away or order online."
        />

        {/* category chips */}
        <Reveal className="mb-10 flex flex-wrap justify-center gap-2.5">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/menu?cat=${c.id}`}
              className="rounded-full border border-espresso-950/12 bg-white px-4 py-2 text-xs font-semibold text-espresso-950/75 transition hover:border-gold hover:bg-gold/10 hover:text-espresso-950"
              style={{ borderColor: `${c.accent}33` }}
            >
              {c.name}
            </Link>
          ))}
        </Reveal>

        {/* signature dishes */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {signature.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} variant="zoom" className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-espresso-950/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-card">
                <div className="relative">
                  <SmartImage
                    src={p.image}
                    alt={p.name}
                    ratio="aspect-[4/3]"
                    imgClassName="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-espresso-950/70 backdrop-blur">
                    {p.veg ? <Leaf className="h-3 w-3 text-green-600" /> : <Flame className="h-3 w-3 text-orange-500" />}
                    {p.veg ? 'Veg' : 'Non-veg'}
                  </span>
                  {p.bestseller && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-espresso-950">
                      <Star className="h-3 w-3 fill-current" /> Bestseller
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-bold leading-snug text-espresso-950">{p.name}</h3>
                    <span className="shrink-0 text-sm font-bold text-caramel-dark">{formatNPR(p.price)}</span>
                  </div>
                  <p className="mt-1.5 flex-1 text-xs text-espresso-950/50">Sample price · {p.portion}</p>
                  <button
                    type="button"
                    onClick={() => add(p, 1)}
                    disabled={!p.available}
                    className="btn-primary mt-4 w-full !py-2.5 !text-xs"
                  >
                    <Plus className="h-3.5 w-3.5" /> {p.available ? 'Add to cart' : 'Unavailable'}
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/menu" className="btn-primary">
            View the full menu <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/restaurant" className="btn-outline">
            About our restaurant
          </Link>
          <Link to="/reservations" className="btn-ghost">
            Reserve a table
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
