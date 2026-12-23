import React from 'react';
import { Link } from 'react-router-dom';
import {
  BedDouble, UtensilsCrossed, MapPin, Wifi, Car, ConciergeBell,
  CalendarCheck, ShoppingBag, Sparkles, ArrowRight,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const HIGHLIGHTS = [
  {
    icon: BedDouble,
    title: 'Rooms & Suites',
    text: 'Five categories from smart Standard Rooms to a panoramic Executive Suite — sample rates you can book online.',
    to: '/rooms',
    cta: 'View rooms',
  },
  {
    icon: UtensilsCrossed,
    title: 'In-House Restaurant',
    text: 'Nepali, Indian, Chinese and continental dishes served in-house — dine in, order delivery or pick up.',
    to: '/restaurant',
    cta: 'Explore dining',
  },
  {
    icon: MapPin,
    title: 'Prime Lakeside Location',
    text: 'On Lakeside Road, Pokhara — walking distance to Phewa Lake and the buzzing Lakeside Market.',
    to: '/area-guide',
    cta: 'See the area',
  },
  {
    icon: ShoppingBag,
    title: 'Online Food Ordering',
    text: 'Browse the full menu, add dishes to your cart and follow your order through six live statuses.',
    to: '/menu',
    cta: 'Order online',
  },
  {
    icon: CalendarCheck,
    title: 'Two Simple Reservations',
    text: 'Book a room or reserve a table in one place — live availability prevents any double booking.',
    to: '/reservations',
    cta: 'Reserve now',
  },
  {
    icon: Sparkles,
    title: 'Warm Nepali Hospitality',
    text: 'Personal, honest service from a team that treats every guest like family — the promise of our founder.',
    to: '/about',
    cta: 'Our story',
  },
];

const SERVICE_STRIP = [
  { icon: ConciergeBell, label: 'Front desk support' },
  { icon: Wifi, label: 'Wi-Fi — confirm with hotel' },
  { icon: Car, label: 'Parking — confirm with hotel' },
  { icon: UtensilsCrossed, label: 'Room service on request' },
];

export default function Highlights() {
  return (
    <section className="relative overflow-hidden bg-cream py-16 sm:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Hotel Highlights"
          title="Everything you need for a memorable stay"
          subtitle="Comfortable rooms, honest food, an unbeatable Lakeside address and service that feels personal."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.07} variant="zoom" className="h-full">
              <Link
                to={h.to}
                className="group flex h-full flex-col rounded-3xl bg-white p-7 shadow-soft ring-1 ring-espresso-950/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-card"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold-light/70 to-caramel/40 text-espresso-950 transition group-hover:from-gold group-hover:to-caramel">
                  <h.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-espresso-950">{h.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-espresso-950/65">{h.text}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-caramel-dark">
                  {h.cta} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* service strip */}
        <Reveal delay={0.2} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 rounded-3xl bg-espresso-950 px-6 py-5 ring-1 ring-espresso-950/10">
            {SERVICE_STRIP.map((s) => (
              <span key={s.label} className="flex items-center gap-2.5 text-sm text-cream/75">
                <s.icon className="h-4.5 w-4.5 h-5 w-5 text-gold" />
                {s.label}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
