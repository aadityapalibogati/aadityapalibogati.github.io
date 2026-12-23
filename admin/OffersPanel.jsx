import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react';
import { Card, PanelTitle, EmptyState, Toggle, Field, ImageInput, Modal } from './ui';
import { useSite } from '../context/SiteContext';
import { uid } from '../lib/utils';

const blank = () => ({
  id: '',
  type: '',
  title: '',
  description: '',
  badge: '',
  discount: '',
  accent: 'from-caramel to-gold',
  image: '',
  active: true,
});

export default function OffersPanel() {
  const { offers, saveOffer, deleteOffer } = useSite();
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const save = (e) => {
    e.preventDefault();
    if (!editing.title.trim()) return;
    saveOffer({ ...editing, id: editing.id || uid('offer') });
    setEditing(null);
  };

  return (
    <div>
      <PanelTitle
        title="Special Offers"
        subtitle="Update promotions whenever you like — stay packages, dining offers, festival discounts and combos."
        action={
          <button type="button" className="btn-primary !py-2.5 !text-xs" onClick={() => setEditing(blank())}>
            <Plus className="h-4 w-4" /> New offer
          </button>
        }
      />

      {offers.length === 0 ? (
        <EmptyState title="No offers yet" text="Create your first promotion to show it in the Offers section." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {offers.map((offer) => (
            <Card key={offer.id} className="!p-0 overflow-hidden">
              <div className="relative h-32 bg-gradient-to-br from-espresso-800 to-espresso-950">
                {offer.image && (
                  <img
                    src={offer.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover opacity-70"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                )}
                <span className="absolute left-3 top-3 rounded-full bg-espresso-950/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-light">
                  {offer.type || 'Offer'}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-[10px] font-black text-espresso-950">
                  {offer.badge}
                </span>
                {!offer.active && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-red-600 px-3 py-1 text-[10px] font-bold uppercase text-white">
                    Hidden
                  </span>
                )}
              </div>

              <div className="p-4">
                <p className="font-display text-base font-bold leading-snug text-espresso-950">
                  {offer.title}
                </p>
                <p className="mt-1.5 line-clamp-2 text-xs text-espresso-950/55">{offer.description}</p>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-espresso-950/60">
                    <Toggle
                      checked={offer.active !== false}
                      onChange={(v) => saveOffer({ ...offer, active: v })}
                      label={`Toggle ${offer.title}`}
                    />
                    Live on site
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditing(offer)}
                      aria-label="Edit offer"
                      className="grid h-8 w-8 place-items-center rounded-full bg-cream-soft text-espresso-950/70 transition hover:bg-espresso-950 hover:text-cream"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(offer)}
                      aria-label="Delete offer"
                      className="grid h-8 w-8 place-items-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={editing?.id ? 'Edit offer' : 'New offer'} wide>
        {editing && (
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <Field label="Offer type *">
              <input
                className="field"
                value={editing.type}
                onChange={(e) => setEditing({ ...editing, type: e.target.value })}
                placeholder="Today's Special"
                required
              />
            </Field>
            <Field label="Badge text">
              <input
                className="field"
                value={editing.badge}
                onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
                placeholder="15% OFF"
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Headline *">
                <input
                  className="field"
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  placeholder="Stay 3 nights, pay for 2"
                  required
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Description">
                <textarea
                  rows={3}
                  className="field resize-none"
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                />
              </Field>
            </div>
            <Field label="Discount corner text">
              <input
                className="field"
                value={editing.discount}
                onChange={(e) => setEditing({ ...editing, discount: e.target.value })}
                placeholder="FREE / 20%"
              />
            </Field>
            <Field label="Visible">
              <div className="flex items-center gap-3 pt-2">
                <Toggle checked={editing.active} onChange={(v) => setEditing({ ...editing, active: v })} label="Visible" />
                <span className="text-sm text-espresso-950/65">{editing.active ? 'Shown on site' : 'Hidden'}</span>
              </div>
            </Field>
            <div className="sm:col-span-2">
              <ImageInput label="Offer image" value={editing.image} onChange={(image) => setEditing({ ...editing, image })} />
            </div>
            <div className="flex gap-3 sm:col-span-2">
              <button type="submit" className="btn-primary flex-1">
                <Check className="h-4 w-4" /> Save offer
              </button>
              <button type="button" className="btn-ghost" onClick={() => setEditing(null)}>
                <X className="h-4 w-4" /> Cancel
              </button>
            </div>
          </form>
        )}
      </Modal>

      <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} title="Delete offer?">
        <p className="text-sm text-espresso-950/70">“{confirmDelete?.title}” will be removed from the site.</p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            className="btn flex-1 bg-red-600 text-white hover:bg-red-700"
            onClick={() => {
              deleteOffer(confirmDelete.id);
              setConfirmDelete(null);
            }}
          >
            <Trash2 className="h-4 w-4" /> Delete
          </button>
          <button type="button" className="btn-ghost" onClick={() => setConfirmDelete(null)}>
            Cancel
          </button>
        </div>
      </Modal>
    </div>
  );
}
