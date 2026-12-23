import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, ArrowRight } from 'lucide-react';
import { ATTRACTIONS } from '../data/attractions';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SmartImage from '../components/SmartImage';

export default function AreaGuideStrip() {
  const top = ATTRACTIONS.slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-cream-soft py-16 sm:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Local Area Guide"
          title="Everything worth seeing, minutes away"
          subtitle="Phewa Lake, Tal Barahi Temple, the World Peace Pagoda and more — approximate distances from our door on Lakeside Road."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {top.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.08} variant="zoom" className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-espresso-950/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-card">
                <SmartImage
                  src={a.image}
                  alt={a.name}
                  ratio="aspect-[4/3]"
                  imgClassName="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-espresso-950">{a.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-caramel-dark">
                    {a.tagline}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                    <span className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 font-semibold text-espresso-950/70 ring-1 ring-espresso-950/8">
                      <MapPin className="h-3 w-3" /> {a.distance}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 font-semibold text-espresso-950/70 ring-1 ring-espresso-950/8">
                      <Navigation className="h-3 w-3" /> {a.travel}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-espresso-950/65">{a.description}</p>
                  <a
                    href={a.mapUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-caramel-dark transition hover:underline"
                  >
                    Open in Maps <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 flex flex-col items-center gap-3">
          <p className="text-center text-xs text-espresso-950/50">
            Distances and travel times are approximate estimates from Lakeside Road and are editable by the hotel.
          </p>
          <Link to="/area-guide" className="btn-outline">
            See the full area guide <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
