import React from "react";
import {
  ArrowRight,
  Car,
  Compass,
  ExternalLink,
  Footprints,
  Info,
  MapPin,
  Navigation,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import SmartImage from "../components/SmartImage";
import { useSite } from "../context/SiteContext";
import { isConfigured } from "../lib/utils";
import { ATTRACTIONS } from "../data/attractions";

/** Walking trips get a footsteps icon, everything else a car. */
const travelIcon = (travel) => (/walk/i.test(travel) ? Footprints : Car);

export default function AreaGuide() {
  const { settings } = useSite();

  const hasMap = isConfigured(settings.mapQuery);
  const hasDirections = isConfigured(settings.directionsUrl);
  const searchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    settings.mapQuery || settings.address || "",
  )}`;

  return (
    <>
      <PageHeader
        eyebrow="Local Area Guide"
        title="Lakeside, Pokhara — what's around you"
        subtitle="Where to walk, what to see and how far it is — a practical guide to the neighbourhood the hotel calls home."
        crumbs={[{ label: "Local Area Guide" }]}
        image="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=70"
      />

      <main className="pb-20">
        {/* ---------- intro ---------- */}
        <div className="container-x py-14 sm:py-20">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="The neighbourhood"
                title="Lakeside is the reason people come to Pokhara"
                subtitle={settings.tagline}
              />
              <Reveal className="flex flex-col gap-4 text-base leading-relaxed text-espresso-950/70 sm:text-lg">
                <p>
                  Lakeside is the stretch of Pokhara that sits beside Phewa Lake — the town's cafés,
                  shops, booking offices and boat piers all gather along it. From {settings.address},
                  most of what visitors come for is a short walk or an easy drive away.
                </p>
                <p>
                  Below is a curated list of the places guests ask about most, with the distance from
                  Lakeside Road and how long it typically takes to get there. Use it to plan a morning
                  at the lake, an afternoon at the falls, or an evening browsing the market.
                </p>
              </Reveal>
            </div>

            <Reveal variant="right" className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2.5rem] bg-espresso-950 p-6 text-cream ring-1 ring-gold/25 sm:p-8">
                <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-gold/12 blur-3xl" />
                <div className="relative">
                  <p className="eyebrow !text-gold-light">
                    <span className="h-px w-6 bg-gold/70" /> At a glance
                  </p>
                  <h3 className="mt-4 font-display text-2xl text-cream sm:text-3xl">
                    {ATTRACTIONS.length} places to know
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/60">
                    The lake, the island temple, the market, the pagoda, the falls, the cave and the
                    airport — all listed with their approximate distance from the hotel.
                  </p>
                  {hasMap ? (
                    <a href={searchUrl} target="_blank" rel="noreferrer" className="btn mt-6 w-full border border-gold/40 text-gold-light transition hover:bg-gold hover:text-espresso-950">
                      <Compass className="h-4 w-4" /> Open the area in Google Maps
                    </a>
                  ) : (
                    <p className="mt-6 rounded-2xl bg-white/7 px-3.5 py-3 text-xs leading-relaxed text-cream/55 ring-1 ring-white/10">
                      The Google Maps location is not configured yet — the owner can add it in Admin →
                      Settings.
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ---------- attractions grid ---------- */}
        <div className="container-x py-14 sm:py-20">
          <SectionHeading
            eyebrow="Nearby attractions"
            title="Things to see around Lakeside"
            subtitle="Tap any card to open the exact spot in Google Maps."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ATTRACTIONS.map((item, i) => {
              const TravelIcon = travelIcon(item.travel);
              return (
                <Reveal key={item.id} variant="fade" delay={(i % 3) * 0.08} className="h-full">
                  <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-card">
                    <div className="relative">
                      <SmartImage
                        src={item.image}
                        alt={item.name}
                        ratio="aspect-[4/3]"
                        fallbackLabel={settings.brandName}
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-espresso-950/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cream/85 backdrop-blur">
                        Placeholder photo
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="eyebrow !text-caramel-dark">
                        <span className="h-px w-5 bg-caramel/60" /> {item.tagline}
                      </p>
                      <h3 className="mt-2.5 font-display text-xl leading-snug text-espresso-950">
                        {item.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-espresso-950/60">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-soft px-3 py-1.5 text-[11px] font-semibold text-espresso-950/70 ring-1 ring-espresso-950/8">
                          <MapPin className="h-3.5 w-3.5 text-caramel-dark" /> {item.distance}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-soft px-3 py-1.5 text-[11px] font-semibold text-espresso-950/70 ring-1 ring-espresso-950/8">
                          <TravelIcon className="h-3.5 w-3.5 text-caramel-dark" /> {item.travel}
                        </span>
                      </div>

                      <a
                        href={item.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold text-caramel-dark transition hover:text-espresso-950"
                      >
                        Open in Google Maps
                        <ExternalLink className="h-4 w-4 transition group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* honest note */}
          <Reveal className="mt-8 rounded-3xl bg-cream-soft p-5 ring-1 ring-espresso-950/8 sm:p-6">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-caramel-dark" />
              <p className="text-sm leading-relaxed text-espresso-950/65">
                Distances are approximate estimates from Lakeside Road and can be edited by the hotel.
                Travel times depend on traffic, weather and the route taken on the day. Photographs on
                this page are placeholder images, not photographs taken by the hotel.
              </p>
            </div>
          </Reveal>
        </div>

        {/* ---------- map CTA ---------- */}
        <div className="container-x py-14 sm:py-20">
          <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-espresso-950 p-7 text-cream ring-1 ring-gold/25 sm:p-10">
            <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-caramel/12 blur-3xl" />
            <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="eyebrow !text-gold-light">
                  <span className="h-px w-6 bg-gold/70" /> Find us
                </p>
                <h2 className="mt-3 max-w-xl font-display text-2xl leading-tight text-cream sm:text-3xl">
                  {hasMap ? settings.mapQuery : settings.address}
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-cream/60">
                  {hasDirections
                    ? "Open the route in Google Maps and follow the directions to the hotel entrance."
                    : "The directions link has not been configured yet — the owner can add it in Admin → Settings."}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {hasMap && (
                  <a href={searchUrl} target="_blank" rel="noreferrer" className="btn-gold">
                    <Navigation className="h-4 w-4" /> Open in Google Maps
                  </a>
                )}
                {hasDirections && (
                  <a
                    href={settings.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn border-2 border-cream/25 text-cream transition hover:border-cream hover:bg-cream hover:text-espresso-950"
                  >
                    Get directions <ArrowRight className="h-4 w-4" />
                  </a>
                )}
                {!hasMap && !hasDirections && (
                  <span className="btn cursor-not-allowed border-2 border-white/12 text-cream/40">
                    Map link activates once configured in Admin → Settings
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
