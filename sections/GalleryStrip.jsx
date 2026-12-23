import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ZoomIn } from 'lucide-react';
import { GALLERY, GALLERY_CATEGORIES } from '../data/gallery';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SmartImage from '../components/SmartImage';

export default function GalleryStrip() {
  const strip = GALLERY.slice(0, 8);

  return (
    <section className="relative overflow-hidden bg-espresso-900 py-16 sm:py-24">
      <div className="grain absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="Gallery"
          title="A look inside the palace"
          subtitle="Rooms, dining, reception and the Pokhara surroundings — the photographs below are placeholders until the hotel supplies its own."
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {strip.map((item, i) => (
            <Reveal
              key={item.id}
              delay={(i % 4) * 0.06}
              variant="zoom"
              className={item.tall ? 'row-span-2' : ''}
            >
              <Link
                to="/gallery"
                className="group relative block h-full overflow-hidden rounded-2xl ring-1 ring-white/12"
              >
                <SmartImage
                  src={item.src}
                  alt={item.caption}
                  ratio={item.tall ? 'aspect-[3/4] h-full min-h-[220px]' : 'aspect-[4/3]'}
                  imgClassName="object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-espresso-950/90 via-espresso-950/10 to-transparent opacity-80 transition group-hover:opacity-95" />
                <span className="absolute left-3 right-3 bottom-3 flex items-end justify-between gap-2">
                  <span className="text-xs font-semibold leading-tight text-cream">{item.caption}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-espresso-950 opacity-0 transition group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </span>
                <span className="absolute left-3 top-3 rounded-full bg-espresso-950/70 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-cream/80 ring-1 ring-white/15">
                  {GALLERY_CATEGORIES.find((c) => c.id === item.category)?.name}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 flex justify-center">
          <Link to="/gallery" className="btn-gold">
            Open the full gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
