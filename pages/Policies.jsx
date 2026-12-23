import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ScrollText, ShieldCheck } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { useSite } from "../context/SiteContext";
import { cn } from "../lib/utils";
import { POLICY_KEYS, POLICY_LABELS } from "../lib/status";

export default function Policies() {
  const { key } = useParams();
  const { legal } = useSite();

  const valid = POLICY_KEYS.includes(key) && Array.isArray(legal[key]) && legal[key].length > 0;
  if (!valid) return <Navigate to="/faq" replace />;

  const paragraphs = legal[key];

  return (
    <>
      <PageHeader
        eyebrow="Hotel Policies"
        title={POLICY_LABELS[key]}
        subtitle="Plain-language templates the hotel manages and updates from its own dashboard."
        crumbs={[{ label: "Policies" }]}
        image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=70"
      />

      <main className="pb-20">
        <div className="container-x py-14 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* ---------- table of contents ---------- */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <div className="card p-5 sm:p-6">
                <p className="eyebrow">
                  <span className="h-px w-6 bg-caramel/60" /> All policies
                </p>
                <ul className="mt-4 flex flex-col gap-1.5">
                  {POLICY_KEYS.map((k) => (
                    <li key={k}>
                      <Link
                        to={`/policies/${k}`}
                        aria-current={k === key ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition",
                          k === key
                            ? "bg-espresso-950 text-cream shadow-[0_14px_34px_-16px_rgba(11,23,40,0.9)]"
                            : "text-espresso-950/65 hover:bg-cream-soft hover:text-espresso-950",
                        )}
                      >
                        {POLICY_LABELS[k]}
                        {k === key && <span className="h-2 w-2 rounded-full bg-gold" />}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/faq"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-caramel-dark transition hover:text-espresso-950"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to the FAQ
                </Link>
              </div>
            </aside>

            {/* ---------- document ---------- */}
            <article className="lg:col-span-8">
              <Reveal className="card p-6 sm:p-9">
                <div className="flex items-center gap-3 border-b border-espresso-950/8 pb-5">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold/25 to-caramel/15 text-caramel-dark ring-1 ring-gold/30">
                    <ScrollText className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-espresso-950/45">
                      Document
                    </p>
                    <h2 className="font-display text-2xl leading-tight text-espresso-950">
                      {POLICY_LABELS[key]}
                    </h2>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-4">
                  {paragraphs.map((text, i) => (
                    <Reveal key={i} variant="fade" delay={Math.min(i, 5) * 0.05}>
                      <p className="text-sm leading-relaxed text-espresso-950/70 sm:text-base">
                        {text}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </Reveal>

              {/* honest note */}
              <Reveal delay={0.1} className="mt-6 rounded-3xl bg-cream-soft p-5 ring-1 ring-espresso-950/8 sm:p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-caramel-dark" />
                  <p className="text-sm leading-relaxed text-espresso-950/65">
                    This page shows an <span className="font-semibold text-espresso-950">editable
                    template</span> — the wording is managed by the hotel from{" "}
                    <span className="font-semibold text-espresso-950">Admin → Settings</span> and can be
                    updated at any time. Nothing here is a legal guarantee beyond what the management
                    confirms with you at the time of booking.
                  </p>
                </div>
              </Reveal>

              {/* other policies */}
              <div className="mt-6 flex flex-wrap gap-2">
                {POLICY_KEYS.filter((k) => k !== key).map((k) => (
                  <Link
                    key={k}
                    to={`/policies/${k}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-espresso-950/12 bg-white px-4 py-2 text-xs font-semibold text-espresso-950/65 transition hover:border-espresso-950/30 hover:text-espresso-950"
                  >
                    {POLICY_LABELS[k]}
                  </Link>
                ))}
              </div>
            </article>
          </div>
        </div>
      </main>
    </>
  );
}
