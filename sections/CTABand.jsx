import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, BedDouble, UtensilsCrossed, ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import { GoldDust } from '../components/Effects';

/** Closing call-to-action band: book a room, reserve a table, order food. */
export default function CTABand() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-espresso-950 via-espresso-900 to-espresso-950 py-16 sm:py-24">
      <GoldDust count={12} />
      <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-gold/12 blur-3xl" aria-hidden="true" />
      <div className="container-x relative text-center">
        <Reveal variant="fade">
          <p className="eyebrow !text-gold-light justify-center">
            <span className="h-px w-8 bg-gold/70" />
            Your stay awaits
            <span className="h-px w-8 bg-gold/70" />
          </p>
        </Reveal>
        <Reveal variant="fade" delay={0.08}>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl leading-tight text-cream sm:text-4xl lg:text-5xl">
            Ready to experience Hotel Himalayan Palace?
          </h2>
        </Reveal>
        <Reveal variant="fade" delay={0.14}>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/60 sm:text-base">
            Reserve your room, book a table in our restaurant, or order your favourite dishes online —
            all in a few taps.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-9 flex flex-wrap justify-center gap-3.5">
          <Link to="/reservations" className="btn-gold">
            <CalendarCheck className="h-4 w-4" /> Book Now
          </Link>
          <Link
            to="/rooms"
            className="btn border-2 border-cream/35 bg-cream/10 text-cream backdrop-blur transition hover:border-cream hover:bg-cream hover:text-espresso-950"
          >
            <BedDouble className="h-4 w-4" /> View Rooms
          </Link>
          <Link to="/menu" className="btn border-2 border-gold/50 text-gold-light transition hover:bg-gold hover:text-espresso-950">
            <UtensilsCrossed className="h-4 w-4" /> Order Food <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
