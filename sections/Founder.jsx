import React from 'react';
import { Link } from 'react-router-dom';
import { Quote, Award, HeartHandshake, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

export default function Founder() {
  const { settings } = useSite();
  const owner = settings.owner;

  return (
    <section className="relative overflow-hidden bg-espresso-950 py-16 sm:py-24">
      <div className="grain absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="Our Founder"
          title={`The vision of ${owner.name}`}
          subtitle={owner.role}
        />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold/40 to-caramel/20 blur-sm" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-gold/40">
                <img
                  src={owner.photo}
                  alt={`${owner.name}, ${owner.role}`}
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              {owner.photoIsSample && (
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-espresso-950/85 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gold-light ring-1 ring-gold/40">
                  Sample portrait
                </span>
              )}
            </div>
          </Reveal>

          <Reveal variant="right" delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl bg-white/6 p-7 ring-1 ring-white/12 backdrop-blur sm:p-9">
              <Quote className="h-9 w-9 text-gold" aria-hidden="true" />
              <p className="mt-4 font-display text-xl leading-relaxed text-cream sm:text-2xl">
                “{owner.message}”
              </p>
              <p className="mt-6 text-sm leading-relaxed text-cream/65">{owner.bio}</p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl bg-white/6 p-4 ring-1 ring-white/10">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-sm font-bold text-cream">A personal promise</p>
                    <p className="mt-1 text-xs leading-relaxed text-cream/55">
                      Every room, every plate and every welcome carries the founder’s standard of care.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-white/6 p-4 ring-1 ring-white/10">
                  <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-sm font-bold text-cream">Rooted in Pokhara</p>
                    <p className="mt-1 text-xs leading-relaxed text-cream/55">
                      A Lakeside hotel run with genuine Nepali hospitality, not a franchise script.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/about" className="btn-gold !py-2.5 !text-xs">
                  Read our full story <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/reservations"
                  className="btn !py-2.5 !text-xs border border-cream/25 text-cream hover:bg-white/10"
                >
                  Book your stay
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
