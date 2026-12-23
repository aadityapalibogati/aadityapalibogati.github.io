import React, { useState } from "react";
import {
  CircleAlert,
  CircleCheck,
  Clock,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { useSite } from "../context/SiteContext";
import { useToast } from "../context/ToastContext";
import { isConfigured, normalizePhone, uid } from "../lib/utils";
import { buildMessageMessage, buildWhatsAppUrl } from "../lib/whatsapp";

const SUBJECTS = [
  "General enquiry",
  "Room booking",
  "Table reservation",
  "Food order",
  "Feedback",
  "Other",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  subject: "General enquiry",
  message: "",
};

export default function Contact() {
  const { settings, addMessage } = useSite();
  const toast = useToast();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [reference, setReference] = useState("");

  const hasPhone = isConfigured(settings.phone);
  const hasEmail = isConfigured(settings.email);
  const hasWhatsApp = isConfigured(settings.whatsapp);
  const hasAddress = isConfigured(settings.address);
  const hasMap = isConfigured(settings.mapQuery) || hasAddress;
  const hasDirections = isConfigured(settings.directionsUrl);

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    settings.mapQuery || settings.address || "",
  )}`;

  const set = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    const digits = normalizePhone(form.phone);
    if (digits.length < 7 || digits.length > 15) {
      next.phone = "Please enter a phone number of 7 to 15 digits.";
    }
    if (form.email.trim() && !EMAIL_RE.test(form.email.trim())) {
      next.email = "That e-mail address does not look right — or leave it blank.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please write at least 10 characters so we can help properly.";
    }
    return next;
  };

  const submit = (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      toast.error("Please check the highlighted fields.", "Almost there");
      return;
    }

    const id = uid("MSG");
    addMessage({
      id,
      at: Date.now(),
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      subject: form.subject,
      message: form.message.trim(),
      status: "new",
    });

    setReference(id);
    toast.success("Your message is now in the hotel's inbox.", "Message received");
    setSent(true);
  };

  const reset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setSent(false);
    setReference("");
  };

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp,
    buildMessageMessage({
      name: form.name,
      phone: form.phone,
      subject: form.subject,
      message: form.message,
      settings,
    }),
  );

  const cards = [
    {
      icon: MapPin,
      label: "Address",
      value: settings.address,
      href: mapUrl,
      ready: hasAddress,
    },
    {
      icon: Phone,
      label: "Phone",
      value: settings.phone,
      href: hasPhone ? `tel:${settings.phone.replace(/\s/g, "")}` : "",
      ready: hasPhone,
    },
    {
      icon: Mail,
      label: "E-mail",
      value: settings.email,
      href: hasEmail ? `mailto:${settings.email}` : "",
      ready: hasEmail,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: hasWhatsApp ? `+${normalizePhone(settings.whatsapp)}` : "",
      href: hasWhatsApp ? `https://wa.me/${normalizePhone(settings.whatsapp)}` : "",
      ready: hasWhatsApp,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the hotel"
        subtitle="Call, message, walk in, or write to us here — we will come back to you as soon as the team reads your message."
        crumbs={[{ label: "Contact" }]}
        image="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=70"
      />

      <main className="pb-20">
        <div className="container-x py-14 sm:py-20">
          <SectionHeading
            eyebrow="Get in touch"
            title="How to reach us"
            subtitle={`${settings.brandName} — Lakeside Road, Pokhara, Kaski, Nepal.`}
          />

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            {/* ================= (a) contact details ================= */}
            <div className="flex flex-col gap-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {cards.map(({ icon: Icon, label, value, href, ready }, i) => (
                  <Reveal key={label} variant="fade" delay={i * 0.06} className="h-full">
                    {ready ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="card flex h-full items-start gap-3 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-card"
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-cream-soft text-caramel-dark">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-espresso-950/45">
                            {label}
                          </span>
                          <span className="mt-1 block break-words text-sm font-semibold text-espresso-950">
                            {value}
                          </span>
                        </span>
                      </a>
                    ) : (
                      <div className="flex h-full items-start gap-3 rounded-3xl border border-dashed border-espresso-950/20 bg-white/60 p-5 opacity-85">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-espresso-950/5 text-espresso-950/40">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-espresso-950/45">
                            {label}
                          </span>
                          <span className="mt-1 block text-sm font-semibold text-espresso-950/55">
                            Not configured yet
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-espresso-950/45">
                            The owner can add this in Admin → Settings
                          </span>
                        </span>
                      </div>
                    )}
                  </Reveal>
                ))}
              </div>

              {/* opening hours */}
              <Reveal variant="fade" delay={0.1}>
                <div className="rounded-3xl bg-espresso-950 p-5 text-cream ring-1 ring-gold/25 sm:p-6">
                  <h3 className="flex items-center gap-2 font-display text-lg text-cream">
                    <Clock className="h-5 w-5 text-gold-light" /> Opening hours
                  </h3>

                  {settings.hours.length > 0 ? (
                    <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                      {settings.hours.map((h) => (
                        <li
                          key={h.days}
                          className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/8 pb-2.5 last:border-0 last:pb-0"
                        >
                          <span className="text-cream/70">{h.days}</span>
                          <span className="font-medium text-gold-light">
                            {h.close ? `${h.open} – ${h.close}` : h.open}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm text-cream/55">
                      Opening hours are not configured yet — the owner can add them in Admin →
                      Settings.
                    </p>
                  )}

                  {settings.hoursNote && (
                    <p className="mt-4 rounded-2xl bg-white/7 px-3.5 py-3 text-xs leading-relaxed text-cream/55 ring-1 ring-white/10">
                      {settings.hoursNote}
                    </p>
                  )}
                </div>
              </Reveal>

              {/* map link card */}
              <Reveal variant="fade" delay={0.14}>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group block overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-espresso-950/5 transition hover:-translate-y-1 hover:shadow-card"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-espresso-900">
                    <img
                      src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=70"
                      alt="Placeholder photograph of Phewa Lake, Pokhara"
                      loading="lazy"
                      className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/85 via-espresso-950/25 to-espresso-950/10" />
                    <span className="absolute left-3 top-3 rounded-full bg-espresso-950/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cream/85 backdrop-blur">
                      Placeholder photo
                    </span>

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                      <div>
                        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-light">
                          <Navigation className="h-3.5 w-3.5" /> Map link opens Google Maps
                        </p>
                        <p className="mt-1.5 font-display text-lg leading-snug text-cream">
                          {settings.mapQuery || settings.address}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-3.5 py-2 text-xs font-bold text-espresso-950 transition group-hover:bg-gold-light">
                        Open map <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>

              {/* honest delivery note */}
              <Reveal variant="fade" delay={0.18}>
                <div className="flex items-start gap-3 rounded-3xl bg-cream-soft p-5 ring-1 ring-espresso-950/8">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-caramel-dark" />
                  <p className="text-sm leading-relaxed text-espresso-950/65">
                    This page does not send automatic e-mails. Messages are saved in the hotel's
                    dashboard inbox, and a team member replies once they have read it — by phone,
                    WhatsApp or e-mail, whichever you left for us.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* ================= (b) contact form ================= */}
            <Reveal variant="right" className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-espresso-950/5 sm:p-8">
                {!sent ? (
                  <>
                    <h2 className="font-display text-2xl text-espresso-950">Send us a message</h2>
                    <p className="mt-1.5 text-sm text-espresso-950/55">
                      Your message is stored in the hotel's dashboard inbox so the team can reply —
                      nothing is sent anywhere else.
                    </p>

                    <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="label" htmlFor="ct-name">
                            Name *
                          </label>
                          <input
                            id="ct-name"
                            className="field"
                            value={form.name}
                            onChange={set("name")}
                            placeholder="Your name"
                            autoComplete="name"
                            aria-invalid={Boolean(errors.name)}
                          />
                          {errors.name && (
                            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                              <CircleAlert className="h-3.5 w-3.5" /> {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="label" htmlFor="ct-phone">
                            Phone *
                          </label>
                          <input
                            id="ct-phone"
                            className="field"
                            inputMode="tel"
                            value={form.phone}
                            onChange={set("phone")}
                            placeholder="98XXXXXXXX"
                            autoComplete="tel"
                            aria-invalid={Boolean(errors.phone)}
                          />
                          {errors.phone && (
                            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                              <CircleAlert className="h-3.5 w-3.5" /> {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="label" htmlFor="ct-email">
                          E-mail (optional)
                        </label>
                        <input
                          id="ct-email"
                          className="field"
                          type="email"
                          value={form.email}
                          onChange={set("email")}
                          placeholder="you@example.com"
                          autoComplete="email"
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email ? (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                            <CircleAlert className="h-3.5 w-3.5" /> {errors.email}
                          </p>
                        ) : (
                          <p className="mt-1.5 text-xs text-espresso-950/45">
                            Only used to reply to you — leave blank if you prefer a call.
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="label" htmlFor="ct-subject">
                          Subject
                        </label>
                        <select
                          id="ct-subject"
                          className="field"
                          value={form.subject}
                          onChange={set("subject")}
                        >
                          {SUBJECTS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="label" htmlFor="ct-message">
                          Message *
                        </label>
                        <textarea
                          id="ct-message"
                          rows={6}
                          className="field resize-none"
                          value={form.message}
                          onChange={set("message")}
                          placeholder="How can we help?"
                          aria-invalid={Boolean(errors.message)}
                        />
                        {errors.message && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                            <CircleAlert className="h-3.5 w-3.5" /> {errors.message}
                          </p>
                        )}
                      </div>

                      <button type="submit" className="btn-primary w-full">
                        <Send className="h-4 w-4" /> Save message to the hotel inbox
                      </button>

                      <p className="text-center text-xs leading-relaxed text-espresso-950/45">
                        No e-mail is sent automatically from this site. Your message stays in the
                        hotel's dashboard until the team replies to you.
                      </p>
                    </form>
                  </>
                ) : (
                  <div className="flex min-h-[460px] flex-col items-center justify-center gap-4 text-center">
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-600">
                      <CircleCheck className="h-9 w-9" />
                    </span>
                    <h2 className="font-display text-2xl text-espresso-950">
                      Your message is in the hotel inbox
                    </h2>
                    <p className="max-w-sm text-sm leading-relaxed text-espresso-950/60">
                      It has been saved to the dashboard inbox the hotel reads from{" "}
                      <span className="font-semibold text-espresso-950">
                        (reference {reference})
                      </span>
                      . No automatic e-mail is sent from this website — a team member will reply once
                      they have read it.
                    </p>

                    <div className="mt-1 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:justify-center">
                      {hasWhatsApp && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn bg-[#25D366] text-white shadow-[0_14px_34px_-16px_rgba(37,211,102,0.9)] hover:-translate-y-0.5"
                        >
                          <MessageCircle className="h-4 w-4" /> Send via WhatsApp instead
                        </a>
                      )}
                      <button type="button" className="btn-outline" onClick={reset}>
                        Write another message
                      </button>
                    </div>

                    {!hasWhatsApp && (
                      <p className="max-w-sm text-xs leading-relaxed text-espresso-950/45">
                        WhatsApp is not configured yet — the owner can add the number in Admin →
                        Settings to offer it as an option here.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {!sent && hasWhatsApp && (
                <div className="mt-4 flex items-start gap-3 rounded-3xl bg-cream-soft p-5 ring-1 ring-espresso-950/8">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-caramel-dark" />
                  <p className="text-sm leading-relaxed text-espresso-950/65">
                    In a hurry? You can also{" "}
                    <a
                      href={`https://wa.me/${normalizePhone(settings.whatsapp)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-caramel-dark underline underline-offset-2 hover:text-espresso-950"
                    >
                      message the hotel on WhatsApp
                    </a>{" "}
                    directly, or call {hasPhone ? settings.phone : "the number once it is added"}.
                  </p>
                </div>
              )}
            </Reveal>
          </div>

          {/* ---------- bottom action bar ---------- */}
          <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
            {hasWhatsApp && (
              <a
                href={`https://wa.me/${normalizePhone(settings.whatsapp)}`}
                target="_blank"
                rel="noreferrer"
                className="btn bg-[#25D366] text-white shadow-[0_14px_34px_-16px_rgba(37,211,102,0.9)] hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            )}
            {hasPhone && (
              <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="btn-primary">
                <Phone className="h-4 w-4" /> Call now
              </a>
            )}
            {hasEmail && (
              <a href={`mailto:${settings.email}`} className="btn-outline">
                <Mail className="h-4 w-4" /> E-mail us
              </a>
            )}
            {hasMap && (
              <a
                href={hasDirections ? settings.directionsUrl : mapUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <MapPin className="h-4 w-4" /> {hasDirections ? "Get directions" : "Open in Google Maps"}
              </a>
            )}
            {!hasWhatsApp && !hasPhone && !hasEmail && (
              <span className="btn cursor-not-allowed border border-espresso-950/15 text-espresso-950/45">
                Call and WhatsApp buttons appear once the owner adds details in Admin → Settings
              </span>
            )}
          </Reveal>
        </div>
      </main>
    </>
  );
}
