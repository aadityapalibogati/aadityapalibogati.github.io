import React from 'react';
import { Link } from 'react-router-dom';
import { Tag, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SmartImage from '../components/SmartImage';

export default function OffersSection() {
  const { offers } = useSite();
  const active = offers.filter((o) => o.active).slice(0, 3);

  if (active.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-cream-soft py-16 sm:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Special Offers"
          title="Sample packages the hotel can edit"
          subtitle="These promotions are placeholders — the management rewrites them at any time from Admin → Offers."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {active.map((o, i) => (
            <Reveal key={o.id} delay={i * 0.1} variant="zoom" className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-espresso-950/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-card">
                <div className="relative">
                  <SmartImage
                    src={o.image}
                    alt={o.title}
                    ratio="aspect-[16/10]"
                    imgClassName="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className={`absolute left-4 top-4 rounded-full bg-gradient-to-r ${o.accent} px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg`}>
                    {o.badge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="eyebrow !text-caramel-dark">
                    <Tag className="h-3.5 w-3.5" /> {o.type}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-espresso-950">{o.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-espresso-950/65">{o.description}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="rounded-full bg-gold/15 px-3 py-1.5 text-xs font-bold text-caramel-dark ring-1 ring-gold/40">
                      {o.discount}
                    </span>
                    <Link to="/reservations" className="text-xs font-bold uppercase tracking-wider text-caramel-dark transition hover:underline">
                      Enquire <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
