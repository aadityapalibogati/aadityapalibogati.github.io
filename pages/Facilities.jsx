import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BellRing,
  BedDouble,
  Car,
  CircleHelp,
  Info,
  Map,
  Plane,
  Presentation,
  Shirt,
  Sunset,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { useSite } from "../context/SiteContext";

/** Icon key (from the facilities data) → lucide icon. */
const ICONS = {
  utensils: UtensilsCrossed,
  bed: BedDouble,
  "concierge-bell": BellRing,
  wifi: Wifi,
  car: Car,
  shirt: Shirt,
  plane: Plane,
  presentation: Presentation,
  sunset: Sunset,
  map: Map,
};

const iconFor = (key) => ICONS[key] || CircleHelp;

export default function Facilities() {
  const { facilities } = useSite();
  const enabled = facilities.filter((f) => f.enabled);
  const pending = facilities.filter((f) => !f.enabled);

  return (
    <>
      <PageHeader
        eyebrow="Facilities & Services"
        title="What the hotel offers"
        subtitle="Only services the management has confirmed are listed as available. Everything else is marked clearly, so nothing is promised that cannot be delivered."
        crumbs={[{ label: "Facilities" }]}
        image="https://images.unsplash.com/photo-1631049307266-da0ec9d70304?auto=format&fit=crop&w=1600&q=70"
      />

      <main className="pb-20">
        {/* ---------- confirmed services ---------- */}
        <div className="container-x py-14 sm:py-20">
          <SectionHeading
            eyebrow="Confirmed by the hotel"
            title="Facilities you can count on"
            subtitle="These services are switched on by the management after being confirmed. If it is listed here, the hotel provides it."
          />

          {enabled.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {enabled.map((item, i) => {
                const Icon = iconFor(item.icon);
                return (
                  <Reveal key={item.id} variant="fade" delay={(i % 3) * 0.08} className="h-full">
                    <div className="card group flex h-full flex-col gap-4 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-card">
                      <div className="flex items-start justify-between gap-3">
                        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold/25 to-caramel/15 text-caramel-dark ring-1 ring-gold/30 transition group-hover:from-gold/40">
                          <Icon className="h-6 w-6" />
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-green-700 ring-1 ring-green-600/15">
                          <BadgeCheck className="h-3.5 w-3.5" /> Confirmed
                        </span>
                      </div>
                      <h3 className="font-display text-xl leading-snug text-espresso-950">
                        {item.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-espresso-950/60">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <div className="card flex flex-col items-center gap-3 p-10 text-center">
              <CircleHelp className="h-9 w-9 text-espresso-950/25" />
              <p className="font-semibold text-espresso-950/75">
                No facility has been confirmed yet
              </p>
              <p className="max-w-md text-sm text-espresso-950/50">
                The owner can switch services on from Admin → Facilities as soon as they are
                confirmed, and they will appear here straight away.
              </p>
            </div>
          )}
        </div>

        {/* ---------- not confirmed yet ---------- */}
        <div className="container-x py-14 sm:py-20">
          <Reveal className="mb-8 rounded-3xl bg-cream-soft p-5 ring-1 ring-espresso-950/8 sm:p-6">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-caramel-dark" />
              <div>
                <p className="text-sm font-semibold text-espresso-950">
                  Listed for transparency — not yet confirmed as available
                </p>
                <p className="mt-1 text-sm leading-relaxed text-espresso-950/60">
                  The entries below are services the hotel <em>may</em> offer, but which management has
                  not confirmed. Please ask the front desk before relying on any of them. The owner
                  toggles each one in <span className="font-semibold">Admin → Facilities</span>, and the
                  moment it is confirmed it moves into the list above automatically.
                </p>
              </div>
            </div>
          </Reveal>

          <h2 className="section-title !text-2xl sm:!text-3xl">Not confirmed yet</h2>

          {pending.length > 0 ? (
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pending.map((item, i) => {
                const Icon = iconFor(item.icon);
                return (
                  <Reveal key={item.id} variant="fade" delay={(i % 3) * 0.06} className="h-full">
                    <div className="flex h-full flex-col gap-3 rounded-3xl border border-dashed border-espresso-950/20 bg-white/60 p-6 opacity-85">
                      <div className="flex items-center gap-3">
                        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-espresso-950/5 text-espresso-950/40">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="font-display text-lg text-espresso-950/80">{item.name}</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-espresso-950/50">
                        {item.description}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 self-start rounded-full bg-espresso-950/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-espresso-950/45">
                        <CircleHelp className="h-3.5 w-3.5" /> Awaiting confirmation
                      </span>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <p className="mt-6 text-sm text-espresso-950/55">
              Every facility in the list has been confirmed by the management — nothing is pending
              right now.
            </p>
          )}
        </div>

        {/* ---------- CTA ---------- */}
        <div className="container-x py-14 sm:py-20">
          <Reveal className="flex flex-col items-center gap-5 rounded-[2rem] bg-espresso-950 p-7 text-center ring-1 ring-gold/25 sm:p-10">
            <p className="eyebrow !text-gold-light">
              <span className="h-px w-6 bg-gold/70" /> Need something specific?
              <span className="h-px w-6 bg-gold/70" />
            </p>
            <h2 className="max-w-xl font-display text-2xl leading-tight text-cream sm:text-3xl">
              Ask us before you book and we will tell you exactly what is available.
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn-gold">
                Contact the hotel <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/faq"
                className="btn border-2 border-cream/25 text-cream transition hover:border-cream hover:bg-cream hover:text-espresso-950"
              >
                Read the FAQ
              </Link>
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
