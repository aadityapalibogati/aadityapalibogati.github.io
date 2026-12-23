import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, ChevronRight, Clock, Plus, Users, UtensilsCrossed } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import SmartImage from "../components/SmartImage";
import { useSite } from "../context/SiteContext";
import { useCart } from "../context/CartContext";
import { GALLERY } from "../data/gallery";
import { formatNPR } from "../lib/utils";

function VegMark() {
  return (
    <span
      className="grid h-4 w-4 shrink-0 place-items-center rounded-[4px] border-2 border-green-600"
      title="Vegetarian"
      aria-label="Vegetarian dish"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
    </span>
  );
}

export default function Restaurant() {
  const { categories, products, settings } = useSite();
  const { add } = useCart();

  /* Approved placeholder photographs from the gallery data set. */
  const shots = useMemo(
    () => GALLERY.filter((g) => g.category === "restaurant" || g.category === "dining"),
    [],
  );

  /* First six featured dishes, padded with the rest when fewer exist. */
  const signature = useMemo(() => {
    const featured = products.filter((p) => p.featured);
    const rest = products.filter((p) => !p.featured);
    return [...featured, ...rest].slice(0, 6);
  }, [products]);

  const atmosphere = [
    {
      Icon: UtensilsCrossed,
      title: "Twelve menus in one kitchen",
      text: "Breakfast, Nepali, Indian, Chinese, Continental, fast food, pizza & burgers, snacks, vegetarian, non-vegetarian, beverages and desserts.",
    },
    {
      Icon: Users,
      title: "Hotel guests and walk-ins welcome",
      text: "Reserve a table before you arrive, or walk in during opening hours and the team will find you a seat.",
    },
    {
      Icon: Clock,
      title: "Breakfast through dinner",
      text: "Kitchen timings are listed below — the hotel updates them whenever service hours change.",
    },
  ];

  return (
    <main>
      <PageHeader
        eyebrow="The Restaurant"
        title="Lakeside dining, served with Nepali warmth."
        subtitle="The on-site restaurant of Hotel Himalayan Palace serves in-house guests and visitors alike — slow breakfasts before a day in Pokhara, and unhurried dinners after it."
        crumbs={[{ label: "Restaurant" }]}
        image={shots[0]?.src}
      />

      <div className="container-x py-14 sm:py-20">
        {/* ---------- atmosphere ---------- */}
        <section className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Atmosphere"
              title="A warm dining room in the heart of Lakeside."
              subtitle="Nothing is rushed here: fresh plates, a calm room and the kind of hospitality that makes strangers feel like regulars."
            />
            <ul className="flex flex-col gap-5">
              {atmosphere.map((item, i) => (
                <Reveal key={item.title} as="li" variant="left" delay={i * 0.08} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold/15 text-caramel-dark ring-1 ring-gold/40">
                    <item.Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-espresso-950">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-espresso-950/60">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal variant="right">
            <div className="columns-2 gap-4">
              {shots.map((shot, i) => (
                <div
                  key={shot.id}
                  className="mb-4 break-inside-avoid overflow-hidden rounded-3xl ring-1 ring-espresso-950/10"
                >
                  <SmartImage
                    src={shot.src}
                    alt={shot.caption}
                    ratio={i % 2 === 0 ? "aspect-[4/3]" : "aspect-[3/4]"}
                    imgClassName="object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-espresso-950/40">
              Placeholder photo — sample images, not photographs of the hotel.
            </p>
          </Reveal>
        </section>

        {/* ---------- what we serve ---------- */}
        <section className="mt-20">
          <SectionHeading
            eyebrow="What we serve"
            title="Twelve categories, one tap each."
            subtitle="Pick a category to jump straight to that part of the menu, where every dish, price and customization is listed — then order online."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => {
              const dishCount = products.filter((p) => p.category === c.id).length;
              return (
                <Reveal key={c.id} variant="fade" delay={(i % 6) * 0.05} className="h-full">
                  <Link
                    to={`/menu?cat=${c.id}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-card"
                    style={{ borderColor: c.accent }}
                  >
                    <div className="relative overflow-hidden">
                      <SmartImage
                        src={c.image}
                        alt={c.name}
                        ratio="aspect-[16/10]"
                        imgClassName="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span
                        className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow"
                        style={{ backgroundColor: c.accent }}
                      >
                        {dishCount} dishes
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-xl font-bold text-espresso-950">{c.name}</h3>
                      <p className="mt-1 flex-1 text-sm leading-relaxed text-espresso-950/55">{c.tagline}</p>
                      <span
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                        style={{ color: c.accent }}
                      >
                        View dishes
                        <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ---------- meal times ---------- */}
        <section className="mt-20">
          <SectionHeading
            eyebrow="Meal times"
            title="When the kitchen is open"
            subtitle="Sample timings — the hotel edits them at any time from Admin → Settings."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="card p-6 sm:p-8 lg:col-span-2">
              <ul>
                {settings.hours.map((h) => (
                  <li
                    key={h.days}
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-espresso-950/8 py-4 first:pt-0 last:border-0 last:pb-0"
                  >
                    <span className="flex items-center gap-3 font-display text-lg font-bold text-espresso-950">
                      <Clock className="h-4 w-4 text-caramel-dark" /> {h.days}
                    </span>
                    <span className="text-sm font-semibold text-caramel-dark sm:text-base">
                      {h.close ? `${h.open} – ${h.close}` : h.open}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-espresso-950 p-6 text-cream sm:p-8">
              <div className="grain absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <p className="eyebrow !text-gold-light">Please note</p>
                <p className="mt-4 text-sm leading-relaxed text-cream/70">{settings.hoursNote}</p>
                <p className="mt-4 text-sm leading-relaxed text-cream/50">
                  Seating per meal slot:{" "}
                  <span className="font-semibold text-cream">{settings.tableCapacity} tables</span> — an
                  editable sample value in Admin → Settings.
                </p>
                <Link to="/reservations" className="btn-gold mt-6 w-full">
                  <CalendarDays className="h-4 w-4" /> Reserve a table
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- signature dishes ---------- */}
        <section className="mt-20">
          <SectionHeading
            eyebrow="From the kitchen"
            title="Guest favourites, ready to order"
            subtitle="Add any dish to your cart and order online. Every price is an editable sample in Nepalese Rupees (NPR)."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {signature.map((p, i) => (
              <Reveal
                key={p.id}
                variant="fade"
                delay={(i % 6) * 0.05}
                className="card flex h-full flex-col overflow-hidden"
              >
                <SmartImage
                  src={p.image}
                  alt={p.name}
                  ratio="aspect-[4/3]"
                  imgClassName="object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-bold leading-snug text-espresso-950">
                      {p.name}
                    </h3>
                    {p.veg && <VegMark />}
                  </div>
                  <p className="mt-1.5 flex-1 line-clamp-2 text-sm leading-relaxed text-espresso-950/55">
                    {p.description}
                  </p>
                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-display text-xl font-bold text-caramel-dark">
                        {formatNPR(p.price)}
                      </p>
                      <span className="mt-1 inline-block rounded-full bg-gold/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-caramel-dark">
                        sample price
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn-primary !px-5 !py-2.5 !text-xs"
                      disabled={!p.available}
                      onClick={() => add(p)}
                    >
                      <Plus className="h-4 w-4" /> {p.available ? "Add" : "Unavailable"}
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="relative mt-20 overflow-hidden rounded-3xl bg-espresso-950 px-6 py-14 text-center sm:px-12">
          <div className="grain absolute inset-0" aria-hidden="true" />
          <div
            className="absolute -top-24 left-1/2 h-64 w-[46rem] -translate-x-1/2 rounded-full bg-gold/12 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <div className="flex justify-center">
              <p className="eyebrow !text-gold-light">
                <span className="h-px w-8 bg-gold/70" />
                Order or visit
                <span className="h-px w-8 bg-gold/70" />
              </p>
            </div>
            <h2 className="mt-4 font-display text-3xl leading-tight text-cream sm:text-4xl">
              Hungry? The full menu is one tap away.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/65 sm:text-base">
              Browse all twelve categories with sample prices, build your cart and send it to the
              hotel — or book a table and let the kitchen do the rest.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/menu" className="btn-gold">
                View full menu <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/reservations"
                className="btn border-2 border-cream/30 text-cream transition hover:border-gold hover:bg-gold hover:text-espresso-950"
              >
                <CalendarDays className="h-4 w-4" /> Reserve a table
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
