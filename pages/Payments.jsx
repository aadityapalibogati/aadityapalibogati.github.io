import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle, ArrowRight, Check, CreditCard, FileText, Info, QrCode,
  Receipt, ShieldCheck, UploadCloud, Wallet,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { useSite } from "../context/SiteContext";
import { POLICY_LABELS } from "../lib/status";
import { formatNPR, cn, isConfigured } from "../lib/utils";

const SECURITY_TIPS = [
  "Never send money to an unverified personal number — only use the QR or account published here, or shown at the hotel.",
  "Only scan a QR code that belongs to Hotel Himalayan Palace; if anything looks wrong, call the hotel before paying.",
  "Keep your transaction reference or screenshot until the hotel confirms your order or reservation.",
  "This page does not process payments — it only explains how to pay the hotel directly.",
  "If you are asked to pay an amount that differs from your cart or quotation, confirm it with the hotel first.",
];

function BillRow({ label, value, strong = false }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 py-2",
        strong
          ? "border-t border-dashed border-espresso-950/15 pt-3"
          : "text-espresso-950/70",
      )}
    >
      <span className={strong ? "font-semibold text-espresso-950" : "text-sm"}>{label}</span>
      <span
        className={
          strong
            ? "font-display text-xl font-bold text-caramel-dark"
            : "text-sm font-medium text-espresso-950"
        }
      >
        {value}
      </span>
    </div>
  );
}

export default function Payments() {
  const { settings } = useSite();
  const payment = settings.payment;
  const [qrBroken, setQrBroken] = useState(false);

  const qrSrc = isConfigured(payment.qrImage) ? payment.qrImage : "";
  const showQr = Boolean(qrSrc) && !qrBroken;
  const hasDetails =
    isConfigured(payment.accountName) ||
    isConfigured(payment.accountNumber) ||
    isConfigured(payment.bankName);

  const vatRate = Number(settings.billing?.vat) || 0;
  const serviceRate = Number(settings.billing?.service) || 0;
  const sampleBase = 1000;
  const sampleVat = Math.round((sampleBase * vatRate) / 100);
  const sampleService = Math.round((sampleBase * serviceRate) / 100);
  const sampleTotal = sampleBase + sampleVat + sampleService;

  return (
    <main>
      <PageHeader
        eyebrow="Payments"
        title="How to pay at Hotel Himalayan Palace."
        subtitle="Scan & Pay, bank transfer or cash — this page explains exactly how payment works, what is confirmed and what is not."
        crumbs={[{ label: "Payments" }]}
      />

      <div className="container-x py-14 sm:py-20">
        {/* ---------- block 1 : scan & pay ---------- */}
        <section className="relative overflow-hidden rounded-3xl bg-espresso-950 p-6 text-cream sm:p-8">
          <div className="grain absolute inset-0" aria-hidden="true" />
          <div
            className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-gold/12 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="eyebrow !text-gold-light">
                <span className="h-px w-8 bg-gold/70" />
                Scan &amp; Pay
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
                Pay in seconds, then show us the receipt.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/65 sm:text-base">
                {isConfigured(payment.instructions)
                  ? payment.instructions
                  : "Scan the official QR code with your banking or wallet app, complete the payment, then share the transaction reference with the hotel."}
              </p>

              {hasDetails && (
                <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                  {isConfigured(payment.provider) && (
                    <div className="rounded-2xl bg-white/6 p-4 ring-1 ring-white/10">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/45">
                        Provider
                      </dt>
                      <dd className="mt-1 break-words text-sm font-medium text-cream">
                        {payment.provider}
                      </dd>
                    </div>
                  )}
                  {isConfigured(payment.accountName) && (
                    <div className="rounded-2xl bg-white/6 p-4 ring-1 ring-white/10">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/45">
                        Account holder
                      </dt>
                      <dd className="mt-1 break-words text-sm font-medium text-cream">
                        {payment.accountName}
                      </dd>
                    </div>
                  )}
                  {isConfigured(payment.accountNumber) && (
                    <div className="rounded-2xl bg-white/6 p-4 ring-1 ring-white/10">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/45">
                        Account / wallet no.
                      </dt>
                      <dd className="mt-1 break-words text-sm font-medium text-cream">
                        {payment.accountNumber}
                      </dd>
                    </div>
                  )}
                  {isConfigured(payment.bankName) && (
                    <div className="rounded-2xl bg-white/6 p-4 ring-1 ring-white/10">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/45">
                        Bank
                      </dt>
                      <dd className="mt-1 break-words text-sm font-medium text-cream">
                        {payment.bankName}
                        {isConfigured(payment.swiftOrBranch)
                          ? ` · ${payment.swiftOrBranch}`
                          : ""}
                      </dd>
                    </div>
                  )}
                </dl>
              )}
            </div>

            {/* QR tile — real upload or an honest placeholder. Never a fake QR. */}
            <div className="rounded-3xl bg-white p-5 shadow-card sm:p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-espresso-950 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-light">
                  <Wallet className="h-3.5 w-3.5" />
                  {isConfigured(payment.provider) ? payment.provider : "Digital payment"}
                </span>
                <QrCode className="h-5 w-5 text-espresso-950/35" />
              </div>

              <div className="mt-5">
                {showQr ? (
                  <div className="mx-auto w-full max-w-[300px] rounded-2xl border border-espresso-950/10 bg-white p-3">
                    <img
                      src={qrSrc}
                      alt={`Official payment QR code for ${settings.brandName}`}
                      className="h-full w-full rounded-xl object-contain"
                      onError={() => setQrBroken(true)}
                    />
                  </div>
                ) : (
                  <div className="mx-auto flex aspect-square w-full max-w-[300px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-espresso-950/20 bg-cream-soft p-6 text-center">
                    <UploadCloud className="h-9 w-9 text-espresso-950/35" />
                    <p className="text-sm font-semibold text-espresso-950/75">
                      {qrBroken
                        ? "The uploaded QR image could not be loaded"
                        : "Official QR not uploaded yet"}
                    </p>
                    <p className="text-xs leading-relaxed text-espresso-950/50">
                      The owner uploads the QR issued by their bank or wallet in Admin → Settings →
                      Payments. No fake QR code is ever generated by this website.
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-5 rounded-2xl bg-cream-soft p-4 text-center text-sm font-medium leading-relaxed text-espresso-900 ring-1 ring-espresso-950/5">
                Pay at the front desk or on delivery, and keep the transaction reference handy.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- block 2 : accepted methods ---------- */}
        <section className="mt-16">
          <SectionHeading
            align="left"
            eyebrow="Accepted methods"
            title="How the hotel accepts payment"
            subtitle="Only methods the hotel has confirmed are listed here."
          />
          <div className="card p-6 sm:p-8">
            {payment.methods?.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {payment.methods.map((m) => (
                  <span
                    key={m}
                    className="inline-flex items-center gap-2 rounded-full bg-cream-soft px-4 py-2.5 text-sm font-semibold text-espresso-950 ring-1 ring-espresso-950/10"
                  >
                    <Check className="h-4 w-4 text-green-600" /> {m}
                  </span>
                ))}
              </div>
            ) : (
              <div className="flex items-start gap-3 rounded-2xl bg-cream-soft p-5 ring-1 ring-espresso-950/5">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-caramel-dark" />
                <div>
                  <p className="font-semibold text-espresso-950">
                    No payment methods confirmed yet
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-espresso-950/60">
                    The hotel has not confirmed which payment methods it accepts. Please ask at the
                    front desk or contact the hotel before paying anything.
                  </p>
                </div>
              </div>
            )}
            <p className="mt-5 text-xs leading-relaxed text-espresso-950/45">
              The owner manages this list in Admin → Settings → Payments.
            </p>
          </div>
        </section>

        {/* ---------- block 3 : security tips ---------- */}
        <section className="mt-16">
          <SectionHeading
            align="left"
            eyebrow="Payment safety"
            title="Pay safely, every time"
            subtitle="A few simple rules that protect you and the hotel."
          />
          <div className="card p-6 sm:p-8">
            <ul className="flex flex-col gap-4">
              {SECURITY_TIPS.map((tip, i) => (
                <Reveal key={tip} as="li" variant="left" delay={i * 0.06} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-espresso-950 text-xs font-bold text-gold-light">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-espresso-950/70">{tip}</p>
                </Reveal>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-2 rounded-2xl border border-gold/30 bg-gold/10 p-4 text-sm leading-relaxed text-espresso-900">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
              If a QR code or account detail on this website ever looks wrong, please call the hotel
              before paying.
            </p>
          </div>
        </section>

        {/* ---------- block 4 : sample bill ---------- */}
        <section className="mt-16">
          <SectionHeading
            align="left"
            eyebrow="Your bill"
            title="What appears on a bill"
            subtitle="VAT and the service charge are added to the discounted subtotal."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card p-6 sm:p-8">
              <p className="eyebrow">Current rates</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-cream-soft px-4 py-2.5 text-sm font-semibold text-espresso-950 ring-1 ring-espresso-950/10">
                  <Receipt className="h-4 w-4 text-caramel-dark" /> VAT {vatRate}%
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-cream-soft px-4 py-2.5 text-sm font-semibold text-espresso-950 ring-1 ring-espresso-950/10">
                  <CreditCard className="h-4 w-4 text-caramel-dark" /> Service charge {serviceRate}%
                </span>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-espresso-950/65">
                Both percentages, and every menu price, are editable in Admin → Settings. All amounts
                on this website are sample prices in Nepalese Rupees (NPR).
              </p>
            </div>

            <div className="card p-6 sm:p-8">
              <p className="eyebrow">Example bill</p>
              <p className="mt-1 text-xs text-espresso-950/45">
                Illustration using a {formatNPR(sampleBase)} sample order.
              </p>
              <div className="mt-3">
                <BillRow label="Subtotal" value={formatNPR(sampleBase)} />
                <BillRow label={`VAT (${vatRate}%)`} value={formatNPR(sampleVat)} />
                <BillRow label={`Service charge (${serviceRate}%)`} value={formatNPR(sampleService)} />
                <BillRow label="Total payable" value={formatNPR(sampleTotal)} strong />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- block 5 : policies ---------- */}
        <section className="mt-16">
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { to: "/policies/refund", key: "refund", text: "How eligible payments are returned and how long they take." },
              { to: "/policies/cancellation", key: "cancellation", text: "When a booking or order can be cancelled and what that means for payment." },
            ].map((p, i) => (
              <Reveal key={p.key} variant="fade" delay={i * 0.08} className="h-full">
                <Link
                  to={p.to}
                  className="group flex h-full flex-col rounded-3xl bg-white p-6 shadow-soft ring-1 ring-espresso-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-card sm:p-7"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gold/15 text-caramel-dark ring-1 ring-gold/40">
                    <FileText className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-espresso-950">
                    {POLICY_LABELS[p.key]}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-espresso-950/60">
                    {p.text}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-caramel-dark">
                    Read the policy
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-cream-soft p-5 ring-1 ring-espresso-950/5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
            <p className="text-sm leading-relaxed text-espresso-950/65">
              This page does not take payments. Nothing is charged when you order online — the hotel
              confirms your order first, and you pay through the method agreed with them.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
