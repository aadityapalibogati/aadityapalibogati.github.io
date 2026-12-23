import React, { useMemo, useState } from 'react';
import {
  Save, Plus, Trash2, CheckCircle2, Upload, Download, AlertTriangle, Phone, Mail, MapPin,
  Wallet, User, Share2, Clock, Percent,
} from 'lucide-react';
import { Card, PanelTitle, Toggle, Field, ImageInput, EmptyState } from './ui';
import { useSite } from '../context/SiteContext';
import { defaultSettings, defaultLegal } from '../config/site';
import { cn } from '../lib/utils';

export default function SettingsPanel() {
  const {
    settings, updateSettings, legal, updateLegal, newsletter, resetDemoData,
  } = useSite();

  const [draft, setDraft] = useState(() => ({ ...settings, legal }));
  const [saved, setSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const set = (patch) => {
    setDraft((prev) => ({ ...prev, ...patch }));
    setSaved(false);
  };

  const save = () => {
    const { legal: legalDraft, ...rest } = draft;
    updateSettings(rest);
    updateLegal(legalDraft);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2600);
  };

  const dirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify({ ...settings, legal }),
    [draft, settings, legal],
  );

  /* ---------- backup / restore ---------- */
  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hotel-himalayan-palace-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        setDraft((prev) => ({ ...prev, ...data }));
        setSaved(false);
        alert('Backup loaded — press “Save changes” to apply it.');
      } catch {
        alert('That file could not be read as a backup.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const updateHours = (i, patch) => {
    const hours = draft.hours.map((h, idx) => (idx === i ? { ...h, ...patch } : h));
    set({ hours });
  };

  const updateZone = (i, patch) => {
    const zones = draft.delivery.zones.map((z, idx) => (idx === i ? { ...z, ...patch } : z));
    set({ delivery: { ...draft.delivery, zones } });
  };

  const socialKeys = [
    ['facebook', 'Facebook URL'],
    ['instagram', 'Instagram URL'],
    ['tiktok', 'TikTok URL'],
    ['youtube', 'YouTube URL'],
    ['messenger', 'Messenger URL'],
    ['whatsapp', 'WhatsApp link (or leave the number field above)'],
  ];

  return (
    <div>
      <PanelTitle
        title="Settings"
        subtitle="Contact details, hours, delivery charges, payment QR, owner profile and social links."
        action={
          <div className="flex items-center gap-3">
            {saved && (
              <span className="flex items-center gap-1.5 text-sm font-semibold text-green-600">
                <CheckCircle2 className="h-4 w-4" /> Saved
              </span>
            )}
            <button type="button" className="btn-primary !py-2.5 !text-xs" onClick={save} disabled={!dirty}>
              <Save className="h-4 w-4" /> Save changes
            </button>
          </div>
        }
      />

      {dirty && (
        <p className="mb-5 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200">
          You have unsaved changes — press <strong>Save changes</strong> to publish them to the website.
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* ---------------- contact ---------------- */}
        <Card>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-espresso-950">
            <Phone className="h-5 w-5 text-caramel-dark" /> Contact information
          </h3>
          <p className="mt-1 text-xs text-espresso-950/50">
            Leave a field blank to show a friendly “not configured” state instead of a broken button.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Contact number" hint="e.g. 01-XXXXXXX">
              <input className="field" value={draft.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="Not set" />
            </Field>
            <Field label="WhatsApp number" hint="International format, digits only, e.g. 97798XXXXXXXX">
              <input className="field" value={draft.whatsapp} onChange={(e) => set({ whatsapp: e.target.value })} placeholder="Not set" />
            </Field>
            <Field label="Email address">
              <input className="field" type="email" value={draft.email} onChange={(e) => set({ email: e.target.value })} placeholder="Not set" />
            </Field>
            <Field label="Google Maps search text" hint="Shown as the interactive map">
              <input className="field" value={draft.mapQuery} onChange={(e) => set({ mapQuery: e.target.value })} placeholder="Shop name, city" />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Full shop address">
                <textarea rows={2} className="field resize-none" value={draft.address} onChange={(e) => set({ address: e.target.value })} placeholder="Street, tole, ward, city" />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Google Maps directions link" hint="Optional — enables the Get Directions button">
                <input className="field" value={draft.directionsUrl} onChange={(e) => set({ directionsUrl: e.target.value })} placeholder="https://maps.app.goo.gl/…" />
              </Field>
            </div>
          </div>
        </Card>

        {/* ---------------- hours ---------------- */}
        <Card>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-espresso-950">
            <Clock className="h-5 w-5 text-caramel-dark" /> Opening hours
          </h3>

          <div className="mt-4 flex flex-col gap-3">
            {draft.hours.map((h, i) => (
              <div key={i} className="grid grid-cols-[1fr_auto_auto_auto] items-end gap-2">
                <Field label={i === 0 ? 'Days' : ''}>
                  <input className="field !py-2.5" value={h.days} onChange={(e) => updateHours(i, { days: e.target.value })} />
                </Field>
                <Field label={i === 0 ? 'Open' : ''}>
                  <input className="field !py-2.5 !w-28" value={h.open} onChange={(e) => updateHours(i, { open: e.target.value })} />
                </Field>
                <Field label={i === 0 ? 'Close' : ''}>
                  <input className="field !py-2.5 !w-28" value={h.close} onChange={(e) => updateHours(i, { close: e.target.value })} />
                </Field>
                <button
                  type="button"
                  aria-label="Remove row"
                  onClick={() => set({ hours: draft.hours.filter((_, idx) => idx !== i) })}
                  className="mb-1 grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="btn-ghost mt-3 !text-xs"
            onClick={() => set({ hours: [...draft.hours, { days: 'New day', open: '9:00 AM', close: '9:00 PM' }] })}
          >
            <Plus className="h-4 w-4" /> Add row
          </button>

          <div className="mt-4">
            <Field label="Note under hours">
              <input className="field" value={draft.hoursNote} onChange={(e) => set({ hoursNote: e.target.value })} />
            </Field>
          </div>
        </Card>

        {/* ---------------- delivery ---------------- */}
        <Card>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-espresso-950">
            <MapPin className="h-5 w-5 text-caramel-dark" /> Delivery charges
          </h3>

          <div className="mt-4 flex items-center gap-3">
            <Toggle checked={draft.delivery.enabled} onChange={(v) => set({ delivery: { ...draft.delivery, enabled: v } })} label="Enable delivery" />
            <span className="text-sm text-espresso-950/65">
              {draft.delivery.enabled ? 'Delivery available' : 'Pickup only'}
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {draft.delivery.zones.map((z, i) => (
              <div key={i} className="grid grid-cols-[1fr_auto_auto] items-end gap-2">
                <Field label={i === 0 ? 'Zone label' : ''}>
                  <input className="field !py-2.5" value={z.label} onChange={(e) => updateZone(i, { label: e.target.value })} />
                </Field>
                <Field label={i === 0 ? 'Fee (Rs.)' : ''}>
                  <input
                    type="number"
                    min="0"
                    className="field !py-2.5 !w-28"
                    value={z.fee}
                    onChange={(e) => updateZone(i, { fee: Number(e.target.value) })}
                  />
                </Field>
                <button
                  type="button"
                  aria-label="Remove zone"
                  onClick={() => set({ delivery: { ...draft.delivery, zones: draft.delivery.zones.filter((_, idx) => idx !== i) } })}
                  className="mb-1 grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="btn-ghost mt-3 !text-xs"
            onClick={() =>
              set({ delivery: { ...draft.delivery, zones: [...draft.delivery.zones, { label: 'New zone', fee: 150 }] } })
            }
          >
            <Plus className="h-4 w-4" /> Add zone
          </button>

          <div className="mt-4">
            <Field label="Free delivery above (Rs.)" hint="0 disables the free-delivery threshold">
              <input
                type="number"
                min="0"
                className="field"
                value={draft.delivery.freeAbove}
                onChange={(e) => set({ delivery: { ...draft.delivery, freeAbove: Number(e.target.value) } })}
              />
            </Field>
          </div>
        </Card>

        {/* ---------------- billing, taxes & coupons ---------------- */}
        <Card>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-espresso-950">
            <Percent className="h-5 w-5 text-caramel-dark" /> Billing, taxes &amp; coupons
          </h3>
          <p className="mt-1 text-xs text-espresso-950/50">
            These percentages are added to every online order at checkout. Nepal’s standard VAT is 13%.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Field label="VAT (%)" hint="Value added tax on orders">
              <input
                type="number"
                min="0"
                max="100"
                className="field"
                value={draft.billing.vat}
                onChange={(e) => set({ billing: { ...draft.billing, vat: Number(e.target.value) } })}
              />
            </Field>
            <Field label="Service charge (%)" hint="Applied after any discount">
              <input
                type="number"
                min="0"
                max="100"
                className="field"
                value={draft.billing.service}
                onChange={(e) => set({ billing: { ...draft.billing, service: Number(e.target.value) } })}
              />
            </Field>
            <Field label="Dining tables per slot" hint="Drives table-reservation availability">
              <input
                type="number"
                min="1"
                className="field"
                value={draft.tableCapacity}
                onChange={(e) => set({ tableCapacity: Number(e.target.value) })}
              />
            </Field>
          </div>

          <div className="mt-6">
            <p className="label">Discount coupons</p>
            <div className="flex flex-col gap-2.5">
              {(draft.coupons || []).map((c, i) => (
                <div key={i} className="grid grid-cols-[1fr_7rem_6rem_auto] items-end gap-2">
                  <Field label={i === 0 ? 'Code' : ''}>
                    <input
                      className="field !py-2.5 uppercase"
                      value={c.code}
                      onChange={(e) =>
                        set({ coupons: draft.coupons.map((x, idx) => (idx === i ? { ...x, code: e.target.value } : x)) })
                      }
                    />
                  </Field>
                  <Field label={i === 0 ? 'Type' : ''}>
                    <select
                      className="field !py-2.5"
                      value={c.type}
                      onChange={(e) =>
                        set({ coupons: draft.coupons.map((x, idx) => (idx === i ? { ...x, type: e.target.value } : x)) })
                      }
                    >
                      <option value="percent">% off</option>
                      <option value="flat">Rs. off</option>
                    </select>
                  </Field>
                  <Field label={i === 0 ? 'Value' : ''}>
                    <input
                      type="number"
                      min="0"
                      className="field !py-2.5"
                      value={c.value}
                      onChange={(e) =>
                        set({ coupons: draft.coupons.map((x, idx) => (idx === i ? { ...x, value: Number(e.target.value) } : x)) })
                      }
                    />
                  </Field>
                  <button
                    type="button"
                    aria-label="Remove coupon"
                    onClick={() => set({ coupons: draft.coupons.filter((_, idx) => idx !== i) })}
                    className="mb-1 grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {(draft.coupons || []).length === 0 && (
                <p className="rounded-xl bg-cream-soft px-4 py-3 text-xs text-espresso-950/55">
                  No coupons yet — guests can’t apply discount codes until you add one.
                </p>
              )}
            </div>
            <button
              type="button"
              className="btn-ghost mt-3 !text-xs"
              onClick={() =>
                set({ coupons: [...(draft.coupons || []), { code: 'NEWCODE', type: 'percent', value: 10, active: true }] })
              }
            >
              <Plus className="h-4 w-4" /> Add coupon
            </button>
          </div>
        </Card>

        {/* ---------------- payment ---------------- */}
        <Card>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-espresso-950">
            <Wallet className="h-5 w-5 text-caramel-dark" /> Scan &amp; Pay
          </h3>
          <p className="mt-1 text-xs text-espresso-950/50">
            Upload the official QR issued by your bank, eSewa or Khalti. Never upload a QR that is not
            registered to the hotel.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Provider">
              <select className="field" value={draft.payment.provider} onChange={(e) => set({ payment: { ...draft.payment, provider: e.target.value } })}>
                {['eSewa', 'Khalti', 'Bank', 'IME Pay', 'Other'].map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </Field>
            <Field label="Account holder name">
              <input className="field" value={draft.payment.accountName} onChange={(e) => set({ payment: { ...draft.payment, accountName: e.target.value } })} placeholder="As registered" />
            </Field>
            <Field label="Wallet ID / Account number">
              <input className="field" value={draft.payment.accountNumber} onChange={(e) => set({ payment: { ...draft.payment, accountNumber: e.target.value } })} placeholder="Not set" />
            </Field>
            <Field label="Bank name">
              <input className="field" value={draft.payment.bankName} onChange={(e) => set({ payment: { ...draft.payment, bankName: e.target.value } })} placeholder="Not set" />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Branch / reference">
                <input className="field" value={draft.payment.swiftOrBranch} onChange={(e) => set({ payment: { ...draft.payment, swiftOrBranch: e.target.value } })} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Instructions shown under the QR">
                <textarea rows={2} className="field resize-none" value={draft.payment.instructions} onChange={(e) => set({ payment: { ...draft.payment, instructions: e.target.value } })} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <ImageInput
                label="Official QR code image"
                square
                value={draft.payment.qrImage}
                onChange={(qrImage) => set({ payment: { ...draft.payment, qrImage } })}
              />
            </div>
            <div className="sm:col-span-2">
              <Field label="…or hosted QR image URL">
                <input className="field" value={draft.payment.qrUrl} onChange={(e) => set({ payment: { ...draft.payment, qrUrl: e.target.value } })} placeholder="https://…" />
              </Field>
            </div>
          </div>
        </Card>

        {/* ---------------- owner ---------------- */}
        <Card>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-espresso-950">
            <User className="h-5 w-5 text-caramel-dark" /> Founder profile
          </h3>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Name">
              <input className="field" value={draft.owner.name} onChange={(e) => set({ owner: { ...draft.owner, name: e.target.value } })} />
            </Field>
            <Field label="Position">
              <input className="field" value={draft.owner.role} onChange={(e) => set({ owner: { ...draft.owner, role: e.target.value } })} />
            </Field>
            <div className="sm:col-span-2">
              <ImageInput
                label="Owner photograph"
                value={draft.owner.photo}
                onChange={(photo) => set({ owner: { ...draft.owner, photo, photoIsSample: false } })}
              />
            </div>
            <div className="sm:col-span-2">
              <Field label="Biography">
                <textarea rows={4} className="field resize-none" value={draft.owner.bio} onChange={(e) => set({ owner: { ...draft.owner, bio: e.target.value } })} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Personal welcome message">
                <textarea rows={3} className="field resize-none" value={draft.owner.message} onChange={(e) => set({ owner: { ...draft.owner, message: e.target.value } })} />
              </Field>
            </div>
          </div>
        </Card>

        {/* ---------------- social ---------------- */}
        <Card>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-espresso-950">
            <Share2 className="h-5 w-5 text-caramel-dark" /> Social media
          </h3>
          <p className="mt-1 text-xs text-espresso-950/50">
            Icons stay dimmed until a real link is saved — no fake buttons on the site.
          </p>

          <div className="mt-4 grid gap-4">
            {socialKeys.map(([key, label]) => (
              <Field key={key} label={label}>
                <input
                  className="field"
                  value={draft.social[key]}
                  onChange={(e) => set({ social: { ...draft.social, [key]: e.target.value } })}
                  placeholder="https://…"
                />
              </Field>
            ))}
          </div>
        </Card>

        {/* ---------------- brand & newsletter ---------------- */}
        <Card>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-espresso-950">
            <Mail className="h-5 w-5 text-caramel-dark" /> Brand &amp; newsletter
          </h3>

          <div className="mt-4 grid gap-4">
            <Field label="Brand name">
              <input className="field" value={draft.brandName} onChange={(e) => set({ brandName: e.target.value })} />
            </Field>
            <Field label="Tagline">
              <input className="field" value={draft.tagline} onChange={(e) => set({ tagline: e.target.value })} />
            </Field>
            <Field label="Hero headline">
              <input className="field" value={draft.heroHeadline} onChange={(e) => set({ heroHeadline: e.target.value })} />
            </Field>
            <Field label="Newsletter endpoint (optional)" hint="Mailchimp / Formspree / Brevo POST URL">
              <input className="field" value={draft.newsletterEndpoint} onChange={(e) => set({ newsletterEndpoint: e.target.value })} placeholder="https://…" />
            </Field>
          </div>

          {newsletter.length > 0 && (
            <div className="mt-5">
              <p className="label">Subscribers ({newsletter.length})</p>
              <ul className="max-h-40 overflow-y-auto rounded-2xl bg-cream-soft p-3 text-sm">
                {newsletter.map((s) => (
                  <li key={s.id} className="flex justify-between border-b border-espresso-950/8 py-1.5 last:border-0">
                    <span className="text-espresso-950/75">{s.email}</span>
                    <span className="text-xs text-espresso-950/40">{new Date(s.at).toLocaleDateString()}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        {/* ---------------- legal ---------------- */}
        <Card className="lg:col-span-2">
          <h3 className="font-display text-lg font-bold text-espresso-950">
            Privacy policy &amp; terms
          </h3>
          <p className="mt-1 text-xs text-espresso-950/50">One paragraph per line.</p>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Field label="Privacy policy">
              <textarea
                rows={7}
                className="field resize-y font-mono !text-xs"
                value={draft.legal.privacy.join('\n')}
                onChange={(e) => set({ legal: { ...draft.legal, privacy: e.target.value.split('\n') } })}
              />
            </Field>
            <Field label="Terms & conditions">
              <textarea
                rows={7}
                className="field resize-y font-mono !text-xs"
                value={draft.legal.terms.join('\n')}
                onChange={(e) => set({ legal: { ...draft.legal, terms: e.target.value.split('\n') } })}
              />
            </Field>
          </div>
        </Card>

        {/* ---------------- backup ---------------- */}
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-bold text-espresso-950">Backup &amp; reset</h3>
              <p className="mt-1 text-sm text-espresso-950/55">
                Download all site content as JSON, restore it later, or reset to the shipped sample data.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn-outline !py-2.5 !text-xs" onClick={exportBackup}>
                <Download className="h-4 w-4" /> Export backup
              </button>
              <label className="btn-outline !cursor-pointer !py-2.5 !text-xs">
                <Upload className="h-4 w-4" /> Import backup
                <input
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={importBackup}
                />
              </label>
              <button
                type="button"
                className="btn !bg-red-600 !text-white hover:!bg-red-700 !py-2.5 !text-xs"
                onClick={() => setConfirmReset(true)}
              >
                <AlertTriangle className="h-4 w-4" /> Reset to sample data
              </button>
            </div>
          </div>

          {confirmReset && (
            <div className="mt-4 rounded-2xl bg-red-50 p-4 ring-1 ring-red-200">
              <p className="text-sm font-semibold text-red-700">
                This replaces all products, offers, reviews, settings and orders with the original
                sample data. It cannot be undone.
              </p>
              <div className="mt-3 flex gap-3">
                <button
                  type="button"
                  className="btn bg-red-600 text-white hover:bg-red-700 !py-2.5 !text-xs"
                  onClick={() => {
                    resetDemoData();
                    setDraft({ ...defaultSettings, legal: defaultLegal });
                    setConfirmReset(false);
                  }}
                >
                  Yes, reset everything
                </button>
                <button type="button" className="btn-ghost !text-xs" onClick={() => setConfirmReset(false)}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
