import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  FileText,
  MessageCircle,
  Phone,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { useSite } from "../context/SiteContext";
import { isConfigured, normalizePhone } from "../lib/utils";
import { POLICY_KEYS, POLICY_LABELS } from "../lib/status";

export default function Faq() {
  const { faqs, settings } = useSite();
  const [open, setOpen] = useState(0);

  const hasWhatsApp = isConfigured(settings.whatsapp);
  const hasPhone = isConfigured(settings.phone);

  return (
    <>
      <PageHeader
        eyebrow="Help & Answers"
        title="Frequently asked questions"
        subtitle="Straight answers to the questions guests ask most — and links to the full policies behind them."
        crumbs={[{ label: "FAQ" }]}
        image="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=70"
      />

      <main className="pb-20">
        <div className="container-x py-14 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
            {/* ---------- accordion ---------- */}
            <div className="lg:col-span-2">
              <SectionHeading
                align="left"
                eyebrow="Good to know"
                title="Questions, answered honestly"
                subtitle="Where an answer depends on the hotel confirming something, we say so instead of guessing."
              />

              <div className="flex flex-col gap-3">
                {faqs.length === 0 && (
                  <div className="card flex flex-col items-center gap-3 p-10 text-center">
                    <CircleHelp className="h-9 w-9 text-espresso-950/25" />
                    <p className="font-semibold text-espresso-950/75">No FAQs published yet</p>
                    <p className="max-w-md text-sm text-espresso-950/50">
                      The owner can add frequently asked questions from Admin → Settings, and they will
                      appear on this page.
                    </p>
                  </div>
                )}

                {faqs.map((faq, i) => {
                  const isOpen = open === i;
                  return (
                    <Reveal key={faq.q} variant="fade" delay={Math.min(i, 6) * 0.05}>
                      <div
                        className={`overflow-hidden rounded-3xl bg-white ring-1 transition ${
                          isOpen ? "shadow-card ring-gold/40" : "ring-espresso-950/8"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpen(isOpen ? -1 : i)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                        >
                          <span className="font-display text-base leading-snug text-espresso-950 sm:text-lg">
                            {faq.q}
                          </span>
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${
                              isOpen
                                ? "bg-espresso-950 text-cream"
                                : "bg-cream-soft text-espresso-950/60"
                            }`}
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              key="answer"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="px-5 pb-5 text-sm leading-relaxed text-espresso-950/65 sm:px-6 sm:pb-6 sm:text-base">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            {/* ---------- sidebar ---------- */}
            <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
              {/* quick policy links */}
              <Reveal variant="right">
                <div className="card p-6">
                  <p className="eyebrow">
                    <span className="h-px w-6 bg-caramel/60" /> Quick links
                  </p>
                  <h2 className="mt-3 font-display text-xl text-espresso-950">Hotel policies</h2>
                  <ul className="mt-4 flex flex-col gap-1">
                    {POLICY_KEYS.map((k) => (
                      <li key={k}>
                        <Link
                          to={`/policies/${k}`}
                          className="group flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-espresso-950/70 transition hover:bg-cream-soft hover:text-espresso-950"
                        >
                          <span className="flex items-center gap-2.5">
                            <FileText className="h-4 w-4 text-caramel" />
                            {POLICY_LABELS[k]}
                          </span>
                          <ChevronRight className="h-4 w-4 text-espresso-950/30 transition group-hover:translate-x-0.5 group-hover:text-caramel-dark" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* still have a question */}
              <Reveal variant="right" delay={0.1}>
                <div className="relative overflow-hidden rounded-3xl bg-espresso-950 p-6 text-cream ring-1 ring-gold/25">
                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold/12 blur-2xl" />
                  <div className="relative">
                    <p className="eyebrow !text-gold-light">
                      <span className="h-px w-6 bg-gold/70" /> Still have a question?
                    </p>
                    <h2 className="mt-3 font-display text-xl leading-snug text-cream">
                      Talk to the hotel directly
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-cream/60">
                      Send a message and the team will get back to you.
                    </p>

                    <div className="mt-5 flex flex-col gap-2.5">
                      {hasWhatsApp ? (
                        <a
                          href={`https://wa.me/${normalizePhone(settings.whatsapp)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn bg-[#25D366] text-white shadow-[0_14px_34px_-16px_rgba(37,211,102,0.9)] hover:-translate-y-0.5"
                        >
                          <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                        </a>
                      ) : (
                        <p className="rounded-2xl bg-white/7 px-3.5 py-3 text-xs leading-relaxed text-cream/55 ring-1 ring-white/10">
                          WhatsApp is not configured yet — the owner can add the number in Admin →
                          Settings.
                        </p>
                      )}

                      {hasPhone ? (
                        <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="btn border-2 border-cream/25 text-cream transition hover:border-cream hover:bg-cream hover:text-espresso-950">
                          <Phone className="h-4 w-4" /> {settings.phone}
                        </a>
                      ) : (
                        <p className="rounded-2xl bg-white/7 px-3.5 py-3 text-xs leading-relaxed text-cream/55 ring-1 ring-white/10">
                          Phone number not configured yet — add it in Admin → Settings and a call
                          button will appear here.
                        </p>
                      )}

                      <Link to="/contact" className="btn-gold w-full">
                        Use the contact form <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
