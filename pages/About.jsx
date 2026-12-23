import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useInView } from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  CalendarCheck,
  HeartHandshake,
  Hotel,
  MapPin,
  Quote,
  UtensilsCrossed,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { useSite } from "../context/SiteContext";

/** Counts a number up once it scrolls into view (framer-motion useInView). */
function Counter({ to, duration = 1600 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    let frame = 0;
    const start = window.performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = window.requestAnimationFrame(step);
    };
    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  return <span ref={ref}>{value}</span>;
}

const VALUES = [
  {
    icon: HeartHandshake,
    title: "Warm Nepali Hospitality",
    text: "A welcome that feels personal from the moment you arrive — guests are looked after with the same care the team would give family visiting from out of town.",
  },
  {
    icon: MapPin,
    title: "Prime Lakeside Location",
    text: "Set on Lakeside Road in Pokhara, in the heart of the area the town is known for, with the lake, the market and local sights close by.",
  },
  {
    icon: BedDouble,
    title: "Comfortable Rooms & Suites",
    text: "Five categories of rooms and suites, from a smart standard room to a panoramic executive suite — prepared quietly, cleaned carefully and kept restful.",
  },
  {
    icon: UtensilsCrossed,
    title: "In-House Restaurant",
    text: "Nepali, Indian, Chinese and continental dishes cooked in our own kitchen — dine in, order to your room when confirmed, or have it delivered around Lakeside.",
  },
];

export default function About() {
  const { settings, rooms, categories } = useSite();
  const { owner } = settings;
  const year = String(settings.establishedYear || "").trim();
  const yearNumeric = /^\d{4}$/.test(year);
  const roomCount = rooms.length || 5;
  const menuCount = categories.length || 12;

  const stats = [
    {
      value: roomCount,
      label: "Room categories",
      note: "Standard through to executive suite",
    },
    {
      value: menuCount,
      label: "Menu categories",
      note: "Breakfast, mains, snacks and desserts",
    },
    yearNumeric
      ? { value: Number(year), label: "Established", note: `Opening year confirmed as ${year}` }
      : { text: "To be confirmed", label: "Established", note: "The owner can add the year in Admin → Settings" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="About the Hotel"
        title="The story of Hotel Himalayan Palace"
        subtitle={settings.tagline}
        crumbs={[{ label: "About" }]}
        image="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=70"
      />

      <main className="pb-20">
        {/* ---------- 1. hotel story ---------- */}
        <div className="container-x py-14 sm:py-20">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="Our Story"
                title="A lakeside stay that feels personal"
                subtitle={settings.tagline}
              />

              <Reveal className="flex flex-col gap-4 text-base leading-relaxed text-espresso-950/70 sm:text-lg">
                <p>
                  {settings.brandName} sits on Lakeside Road in Pokhara, Kaski, Nepal — in the part of
                  the city people travel to for Phewa Lake, the mountain views and the easy pace of
                  Pokhara. The hotel was built around a simple idea: a stay should feel personal,
                  not processed.
                </p>
                <p>
                  {owner.name}, who founded the hotel, remains closely involved in how the place runs
                  day to day — from the way a room is prepared to the food that leaves the kitchen.
                  That attention is what we try to carry into every reservation, every meal and every
                  conversation at the front desk.
                </p>
                <p className="rounded-2xl bg-cream-soft p-4 text-sm leading-relaxed text-espresso-950/65 ring-1 ring-espresso-950/5">
                  {year ? (
                    <>
                      Established in <span className="font-semibold text-espresso-950">{year}</span>.
                    </>
                  ) : (
                    <>
                      The year this hotel opened is <span className="font-semibold text-espresso-950">yet to be
                      confirmed</span>. Once the owner confirms it in Admin → Settings, it will appear
                      here automatically.
                    </>
                  )}
                </p>
              </Reveal>
            </div>

            {/* at-a-glance card */}
            <Reveal variant="right" className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2.5rem] bg-espresso-950 p-6 text-cream ring-1 ring-gold/25 sm:p-8">
                <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-gold/12 blur-3xl" />
                <p className="eyebrow !text-gold-light">
                  <span className="h-px w-6 bg-gold/70" /> At a glance
                </p>
                <h3 className="mt-4 font-display text-2xl text-cream sm:text-3xl">
                  {settings.brandName}
                </h3>

                <ul className="mt-6 flex flex-col gap-4 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                    <span className="text-cream/70">{settings.address}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Hotel className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                    <span className="text-cream/70">
                      Founded by {owner.name} — {owner.role}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                    <span className="text-cream/70">
                      {year ? `Established ${year}` : "Establishment year to be confirmed"}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <BedDouble className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                    <span className="text-cream/70">
                      {roomCount} room categories · {menuCount} menu categories
                    </span>
                  </li>
                </ul>

                <Link
                  to="/rooms"
                  className="btn mt-7 w-full border border-gold/40 text-gold-light transition hover:bg-gold hover:text-espresso-950"
                >
                  View our rooms <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ---------- 2. why guests choose us ---------- */}
        <div className="container-x py-14 sm:py-20">
          <SectionHeading
            eyebrow="Why guests choose us"
            title="Four reasons people come back"
            subtitle="No invented claims, no borrowed superlatives — just what the hotel is built to offer."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((item, i) => (
              <Reveal key={item.title} variant="fade" delay={i * 0.08} className="h-full">
                <div className="card group flex h-full flex-col gap-4 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-card">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold/25 to-caramel/15 text-caramel-dark ring-1 ring-gold/30 transition group-hover:from-gold/40">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-xl leading-snug text-espresso-950">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-espresso-950/60">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ---------- 3. founder ---------- */}
        <div className="container-x py-14 sm:py-20">
          <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-espresso-950 p-6 text-cream ring-1 ring-gold/25 sm:p-10 lg:p-12">
            <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-caramel/12 blur-3xl" />
            <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* portrait */}
              <div className="lg:col-span-4">
                <div className="relative mx-auto max-w-xs lg:max-w-none">
                  <div className="absolute -in-3 rounded-[2rem] bg-gradient-to-br from-gold/35 to-caramel/15 blur-sm" />
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-gold/40">
                    {owner.photo ? (
                      <img
                        src={owner.photo}
                        alt={`${owner.name} — ${owner.role}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="grid h-full place-items-center bg-espresso-900 p-4 text-center text-xs uppercase tracking-widest text-cream/45">
                        Portrait coming soon
                      </div>
                    )}
                  </div>
                  {owner.photoIsSample && (
                    <span className="absolute -right-2 top-4 rotate-3 rounded-full bg-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-espresso-950 shadow">
                      Sample portrait
                    </span>
                  )}
                </div>
              </div>

              {/* bio + pull quote */}
              <div className="lg:col-span-8">
                <p className="eyebrow !text-gold-light">
                  <span className="h-px w-6 bg-gold/70" /> Meet the Founder
                </p>
                <h2 className="mt-4 font-display text-3xl leading-tight text-cream sm:text-4xl">
                  {owner.name}
                  <span className="ml-3 align-middle text-sm font-body font-medium uppercase tracking-[0.2em] text-gold-light">
                    {owner.role}
                  </span>
                </h2>

                {owner.bio && (
                  <p className="mt-5 max-w-2xl text-sm leading-relaxed text-cream/65 sm:text-base">
                    {owner.bio}
                  </p>
                )}

                {owner.message && (
                  <blockquote className="mt-7 rounded-3xl bg-white/7 p-5 ring-1 ring-white/12 backdrop-blur-xl sm:p-7">
                    <Quote className="h-7 w-7 text-gold/70" />
                    <p className="mt-3 font-display text-lg italic leading-relaxed text-cream/85 sm:text-xl">
                      &ldquo;{owner.message}&rdquo;
                    </p>
                    <footer className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                      {owner.name}, {owner.role}
                    </footer>
                  </blockquote>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        {/* ---------- 4. numbers strip ---------- */}
        <div className="container-x py-14 sm:py-20">
          <Reveal className="grid gap-px overflow-hidden rounded-[2rem] bg-espresso-950/8 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-espresso-950 p-7 text-center sm:p-9">
                <p className="font-display text-4xl text-gold-light sm:text-5xl">
                  {stat.text ? stat.text : <Counter to={stat.value} />}
                </p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-cream">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-cream/45">{stat.note}</p>
              </div>
            ))}
          </Reveal>
        </div>

        {/* ---------- 5. CTA ---------- */}
        <div className="container-x py-14 sm:py-20">
          <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-espresso-950 via-espresso-900 to-espresso-800 px-6 py-12 text-center ring-1 ring-gold/25 sm:px-12 sm:py-16">
            <div className="absolute -top-24 left-1/2 h-64 w-[46rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative">
              <p className="eyebrow !text-gold-light">
                <span className="h-px w-6 bg-gold/70" /> Stay with us
                <span className="h-px w-6 bg-gold/70" />
              </p>
              <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl leading-tight text-cream sm:text-4xl">
                Ready to see the rooms for yourself?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/60 sm:text-base">
                Browse the five room categories, then send a reservation request — the team confirms
                every booking personally.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/rooms" className="btn-gold">
                  Explore our rooms <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/reservations"
                  className="btn border-2 border-cream/25 text-cream transition hover:border-cream hover:bg-cream hover:text-espresso-950"
                >
                  Make a reservation
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
