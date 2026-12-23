import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BedDouble, Users, Maximize, Eye, ArrowRight, BadgeCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SmartImage from '../components/SmartImage';
import { formatNPR } from '../lib/utils';

export default function FeaturedRooms() {
  const { rooms } = useSite();
  const featured = rooms.filter((r) => r.featured).concat(rooms.filter((r) => !r.featured)).slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-espresso-950 py-16 sm:py-24">
      <div className="grain absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="Rooms & Suites"
          title="Rest well, wake up to Pokhara"
          subtitle="Five categories of rooms — every rate shown is an editable sample confirmed by the hotel when you book."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((room, i) => (
            <Reveal key={room.id} delay={i * 0.1} variant="zoom" className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white/6 ring-1 ring-white/12 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:ring-gold/40">
                <div className="relative">
                  <SmartImage
                    src={room.images?.[0]}
                    alt={room.name}
                    ratio="aspect-[4/3]"
                    imgClassName="object-cover transition duration-700 group-hover:scale-105"
                  />
                  {room.featured && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-espresso-950">
                      <BadgeCheck className="h-3.5 w-3.5" /> Popular
                    </span>
                  )}
                  <span className="absolute bottom-4 right-4 rounded-full bg-espresso-950/80 px-3.5 py-1.5 text-xs font-bold text-cream ring-1 ring-white/20 backdrop-blur">
                    {formatNPR(room.price)} <span className="font-medium text-cream/60">/ night</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-cream">{room.name}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-gold-light/80">Sample rate</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-cream/60">{room.tagline}</p>

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-cream/55">
                    <span className="flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-gold" /> {room.bed}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-gold" /> Up to {room.occupancy}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Maximize className="h-3.5 w-3.5 text-gold" /> {room.size}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5 text-gold" /> {room.view}
                    </span>
                  </div>

                  <div className="mt-5 flex gap-2.5">
                    <Link to={`/rooms?room=${room.id}`} className="btn-gold flex-1 !py-2.5 !text-xs">
                      View details
                    </Link>
                    <Link
                      to={`/reservations?room=${room.id}`}
                      className="btn flex-1 !py-2.5 !text-xs border border-cream/25 text-cream hover:bg-white/10"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.25} className="mt-10 flex justify-center">
          <Link to="/rooms" className="btn border-2 border-gold/50 text-gold-light transition hover:bg-gold hover:text-espresso-950">
            All rooms &amp; suites <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
