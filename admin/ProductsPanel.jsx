import React, { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, Check, X } from 'lucide-react';
import { Card, PanelTitle, EmptyState, Toggle, Field, ImageInput, Modal } from './ui';
import { useSite } from '../context/SiteContext';
import { formatNPR, cn, uid } from '../lib/utils';

const blank = (category) => ({
  id: '',
  name: '',
  category,
  description: '',
  price: '',
  image: '',
  veg: true,
  portion: '1 serving',
  ingredients: [],
  customizations: [],
  available: true,
  featured: false,
  bestseller: false,
  isNew: false,
});

const toList = (value) =>
  String(value || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

export default function ProductsPanel() {
  const { products, categories, saveProduct, deleteProduct, toggleAvailability } = useSite();
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (filter === 'all' || p.category === filter) &&
        (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)),
    );
  }, [products, query, filter]);

  const startNew = () => setEditing(blank(filter === 'all' ? categories[0].id : filter));

  const save = (e) => {
    e.preventDefault();
    if (!editing.name.trim() || editing.price === '') return;
    const payload = {
      ...editing,
      id: editing.id || uid('p'),
      name: editing.name.trim(),
      description: editing.description.trim(),
      price: Math.max(0, Number(editing.price) || 0),
      portion: (editing.portion || '').trim() || '1 serving',
      ingredients: toList(editing.ingredients),
      customizations: toList(editing.customizations),
      image:
        editing.image ||
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=70',
    };
    saveProduct(payload);
    setEditing(null);
  };

  return (
    <div>
      <PanelTitle
        title="Food Menu"
        subtitle="Add, edit, reprice, photograph and hide dishes across all 12 categories. Changes appear on the website instantly."
        action={
          <button type="button" className="btn-primary !py-2.5 !text-xs" onClick={startNew}>
            <Plus className="h-4 w-4" /> Add dish
          </button>
        }
      />

      <div className="mb-5 flex flex-col gap-3 rounded-3xl bg-white p-3 shadow-soft ring-1 ring-espresso-950/5 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/40" />
          <input
            className="field !py-2.5 !pl-10"
            placeholder="Search products…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[{ id: 'all', name: 'All' }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilter(c.id)}
              className={cn(
                'shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition',
                filter === c.id ? 'bg-espresso-950 text-cream' : 'bg-cream-soft text-espresso-950/65',
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No dishes found" text="Try a different search or add a new dish to this category." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="flex gap-3 rounded-3xl bg-white p-3.5 shadow-soft ring-1 ring-espresso-950/5">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-cream-soft">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.opacity = '0';
                  }}
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-espresso-950">{p.name}</p>
                    <p className="text-[11px] uppercase tracking-wider text-caramel-dark">
                      {categories.find((c) => c.id === p.category)?.name || p.category}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-espresso-950">{formatNPR(p.price)}</span>
                </div>

                <p className="mt-1 line-clamp-2 text-xs text-espresso-950/50">{p.description}</p>

                <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                    <Toggle checked={p.available} onChange={() => toggleAvailability(p.id)} label={`Toggle availability of ${p.name}`} />
                    <span className={p.available ? 'text-green-600' : 'text-espresso-950/45'}>
                      {p.available ? 'Available' : 'Sold out'}
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditing(p)}
                      aria-label={`Edit ${p.name}`}
                      className="grid h-8 w-8 place-items-center rounded-full bg-cream-soft text-espresso-950/70 transition hover:bg-espresso-950 hover:text-cream"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(p)}
                      aria-label={`Delete ${p.name}`}
                      className="grid h-8 w-8 place-items-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ---------- editor ---------- */}
      <Modal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={editing?.id ? `Edit ${editing.name}` : 'Add a new product'}
        wide
      >
        {editing && (
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <Field label="Product name *">
              <input
                className="field"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                placeholder="e.g. Chicken Momo"
                required
              />
            </Field>

            <Field label="Category *">
              <select
                className="field"
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Price (NPR) *" hint="Editable sample price — the owner decides the real price.">
              <input
                type="number"
                min="0"
                step="10"
                className="field"
                value={editing.price}
                onChange={(e) => setEditing({ ...editing, price: e.target.value })}
                placeholder="250"
                required
              />
            </Field>

            <Field label="Availability">
              <div className="flex items-center gap-3 pt-2">
                <Toggle
                  checked={editing.available}
                  onChange={(v) => setEditing({ ...editing, available: v })}
                  label="Available"
                />
                <span className="text-sm text-espresso-950/65">
                  {editing.available ? 'Shown as available' : 'Shown as sold out'}
                </span>
              </div>
            </Field>

            <Field label="Vegetarian">
              <div className="flex items-center gap-3 pt-2">
                <Toggle
                  checked={editing.veg}
                  onChange={(v) => setEditing({ ...editing, veg: v })}
                  label="Vegetarian dish"
                />
                <span className="text-sm text-espresso-950/65">
                  {editing.veg ? 'Marked vegetarian 🌱' : 'Marked non-vegetarian'}
                </span>
              </div>
            </Field>

            <Field label="Portion" hint="Shown next to the price, e.g. “1 plate (serves 1)”.">
              <input
                className="field"
                value={editing.portion || ''}
                onChange={(e) => setEditing({ ...editing, portion: e.target.value })}
                placeholder="1 plate (serves 1)"
              />
            </Field>

            <div className="sm:col-span-2">
              <Field label="Description">
                <textarea
                  rows={3}
                  className="field resize-none"
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  placeholder="Short, appetising description shown on the card."
                />
              </Field>
            </div>

            <div className="sm:col-span-2 grid gap-4 sm:grid-cols-2">
              <Field label="Ingredients" hint="Comma separated — shown in the dish details.">
                <input
                  className="field"
                  value={(editing.ingredients || []).join(', ')}
                  onChange={(e) => setEditing({ ...editing, ingredients: toList(e.target.value) })}
                  placeholder="rice, lentils, vegetables"
                />
              </Field>
              <Field label="Customisations" hint="Comma separated — shown as options.">
                <input
                  className="field"
                  value={(editing.customizations || []).join(', ')}
                  onChange={(e) => setEditing({ ...editing, customizations: toList(e.target.value) })}
                  placeholder="Less spicy, No onion"
                />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <ImageInput
                label="Product photo"
                value={editing.image}
                onChange={(image) => setEditing({ ...editing, image })}
              />
            </div>

            <div className="sm:col-span-2">
              <span className="label">Show as</span>
              <div className="flex flex-wrap gap-4 pt-1">
                {[
                  ['featured', 'Featured'],
                  ['bestseller', 'Best seller'],
                  ['isNew', 'Recently added'],
                ].map(([key, label]) => (
                  <label key={key} className="flex cursor-pointer items-center gap-2 text-sm text-espresso-950/75">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-espresso-950/25 accent-caramel"
                      checked={editing[key]}
                      onChange={(e) => setEditing({ ...editing, [key]: e.target.checked })}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-3 sm:col-span-2">
              <button type="submit" className="btn-primary flex-1">
                <Check className="h-4 w-4" /> Save product
              </button>
              <button type="button" className="btn-ghost" onClick={() => setEditing(null)}>
                <X className="h-4 w-4" /> Cancel
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* ---------- delete confirm ---------- */}
      <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} title="Delete product?">
        <p className="text-sm text-espresso-950/70">
          “{confirmDelete?.name}” will be removed from the menu and from any existing carts. This
          cannot be undone from the dashboard.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            className="btn flex-1 bg-red-600 text-white hover:bg-red-700"
            onClick={() => {
              deleteProduct(confirmDelete.id);
              setConfirmDelete(null);
            }}
          >
            <Trash2 className="h-4 w-4" /> Delete permanently
          </button>
          <button type="button" className="btn-ghost" onClick={() => setConfirmDelete(null)}>
            Keep it
          </button>
        </div>
      </Modal>
    </div>
  );
}
