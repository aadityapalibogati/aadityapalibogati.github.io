import React, { useEffect, useMemo, useState } from "react";
import { ImageOff, Info } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SmartImage from "../components/SmartImage";
import Lightbox from "../components/Lightbox";
import { GALLERY, GALLERY_CATEGORIES } from "../data/gallery";
import { cn } from "../lib/utils";

export default function Gallery() {
  const [cat, setCat] = useState("all");
  const [index, setIndex] = useState(null);

  const filtered = useMemo(
    () => (cat === "all" ? GALLERY : GALLERY.filter((g) => g.category === cat)),
    [cat],
  );

  /* Reset the lightbox whenever the category changes. */
  useEffect(() => setIndex(null), [cat]);

  const tabs = [{ id: "all", name: "All" }, ...GALLERY_CATEGORIES];
  const activeTab = tabs.find((t) => t.id === cat);

  return (
    <main>
      <PageHeader
        eyebrow="Gallery"
        title="A look around Hotel Himalayan Palace."
        subtitle="Rooms, dining, the reception and the Pokhara landscape — browse the album one category at a time."
        crumbs={[{ label: "Gallery" }]}
        image={GALLERY[0]?.src}
      />

      <div className="container-x py-14 sm:py-20">
        {/* ---------- honesty note ---------- */}
        <Reveal variant="fade">
          <div className="mb-8 flex items-start gap-3 rounded-2xl bg-gold/10 px-5 py-4 ring-1 ring-gold/30">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
            <p className="text-sm leading-relaxed text-espresso-950/75">
              All photographs on this page are placeholders — free sample images that stand in until
              the hotel supplies its own photography.
            </p>
          </div>
        </Reveal>

        {/* ---------- category tabs ---------- */}
        <div className="mb-6 flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Gallery categories">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={cat === t.id}
              onClick={() => setCat(t.id)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition",
                cat === t.id
                  ? "bg-espresso-950 text-cream shadow-soft"
                  : "bg-white text-espresso-950/65 ring-1 ring-espresso-950/8 hover:bg-cream-soft",
              )}
            >
              {t.name}
            </button>
          ))}
        </div>

        <p className="mb-6 text-sm text-espresso-950/55">
          {filtered.length} photograph{filtered.length === 1 ? "" : "s"}
          {activeTab && cat !== "all" ? ` · ${activeTab.name}` : ""}
        </p>

        {/* ---------- masonry grid ---------- */}
        {filtered.length === 0 ? (
          <div className="card p-12 text-center">
            <ImageOff className="mx-auto h-10 w-10 text-espresso-950/25" />
            <p className="mt-4 font-display text-xl font-bold text-espresso-950">
              No photographs in this category yet
            </p>
            <p className="mt-1.5 text-sm text-espresso-950/55">
              The hotel adds new photographs from the admin dashboard.
            </p>
          </div>
        ) : (
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {filtered.map((item, i) => (
              <Reveal
                key={item.id}
                variant="fade"
                delay={Math.min(i * 0.04, 0.3)}
                className="mb-5 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group relative block w-full overflow-hidden rounded-3xl text-left ring-1 ring-espresso-950/10 transition hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-label={`Open photo: ${item.caption}`}
                >
                  <SmartImage
                    src={item.src}
                    alt={item.caption}
                    ratio={item.tall ? "aspect-[3/4]" : "aspect-[4/3]"}
                    imgClassName="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-950/85 via-espresso-950/15 to-transparent opacity-85 transition group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  {item.placeholder && (
                    <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-espresso-950 shadow">
                      Placeholder
                    </span>
                  )}
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-sm font-semibold text-cream">
                    {item.caption}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <Lightbox
        images={filtered}
        index={index}
        onClose={() => setIndex(null)}
        onNavigate={setIndex}
      />
    </main>
  );
}
