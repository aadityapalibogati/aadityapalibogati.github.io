import React, { useState } from 'react';
import { Plus, Pencil, Trash2, BedDouble, Check, X, ShieldCheck } from 'lucide-react';
import { Card, PanelTitle, EmptyState, Toggle, Field, Modal } from './ui';
import { useSite } from '../context/SiteContext';
import { formatNPR, uid } from '../lib/utils';

const blankRoom = () => ({
  id: '',
  name: '',
  tagline: '',
  description: '',
  price: '',
  occupancy: 2,
  bed: '',
  size: '',
  view: '',
  count: 1,
  available: true,
  featured: false,
  amenitiesText: '',
  imagesText: '',
});

/** Open the editor with array fields flattened into plain text inputs. */
const toDraft = (room) => ({
  ...room,
  amenitiesText: (room.amenities || []).join(', '),
  imagesText: (room.images || []).join('\n'),
});

export default function RoomsPanel() {
  const { rooms, saveRoom, deleteRoom, toggleRoomAvailability } = useSite();
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const save = (e) => {
    e.preventDefault();
    if (!editing.name.trim()) return;

    const existing = editing.id ? rooms.find((r) => r.id === editing.id) : null;
    const draft = {
      ...editing,
      name: editing.name.trim(),
      tagline: editing.tagline.trim(),
      description: editing.description.trim(),
      price: Math.max(0, Number(editing.price) || 0),
      occupancy: Math.max(1, Number(editing.occupancy) || 1),
      count: Math.max(0, Number(editing.count) || 0),
      amenities: editing.amenitiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      images: editing.imagesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    delete draft.amenitiesText;
    delete draft.imagesText;

    saveRoom({ ...(existing || {}), ...draft, id: existing?.id || editing.id || uid('room') });
    setEditing(null);
  };

  return (
    <div>
      <PanelTitle
        title="Rooms & Suites"
        subtitle="Manage room categories, sample rates and inventory for Hotel Himalayan Palace."
        action={
          <button type="button" className="btn-primary !py-2.5 !text-xs" onClick={() => setEditing(toDraft(blankRoom()))}>
            <Plus className="h-4 w-4" /> Add room
          </button>
        }
      />

      {/* ---------- live availability explainer ---------- */}
      <Card className="mb-5">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-cream-deep text-caramel-dark">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-espresso-950">Live availability</h3>
            <p className="mt-1 text-sm leading-relaxed text-espresso-950/60">
              Each category keeps a live count: <strong>capacity (the room count)</strong> minus every
              non-cancelled reservation that overlaps the requested nights. The website only confirms
              a room booking when enough rooms are free for those exact dates — so double bookings
              are impossible. The <em>count</em> field below is what drives that check.
            </p>
          </div>
        </div>
      </Card>

      {rooms.length === 0 ? (
        <EmptyState
          title="No rooms yet"
          text="Add the first room category — name, sample rate and how many physical rooms exist."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rooms.map((room) => (
            <div key={room.id} className="flex flex-col rounded-3xl bg-white p-5 shadow-soft ring-1 ring-espresso-950/5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-cream-deep text-caramel-dark">
                    <BedDouble className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-espresso-950">{room.name}</p>
                    <p className="text-xs text-espresso-950/50">
                      {room.count} room{room.count === 1 ? '' : 's'} · Sleeps {room.occupancy}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-bold text-espresso-950">{formatNPR(room.price)}</p>
                  <span className="rounded-full bg-cream-deep px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-caramel-dark">
                    sample
                  </span>
                </div>
              </div>

              <dl className="mt-4 grid gap-1.5 text-xs text-espresso-950/65">
                <div className="flex gap-2">
                  <dt className="w-16 shrink-0 text-espresso-950/45">Bed</dt>
                  <dd className="font-medium text-espresso-950/80">{room.bed || '—'}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-16 shrink-0 text-espresso-950/45">Size</dt>
                  <dd className="font-medium text-espresso-950/80">{room.size || '—'}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-16 shrink-0 text-espresso-950/45">View</dt>
                  <dd className="font-medium text-espresso-950/80">{room.view || '—'}</dd>
                </div>
              </dl>

              {room.tagline && (
                <p className="mt-3 line-clamp-2 text-xs italic text-espresso-950/50">{room.tagline}</p>
              )}

              <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                  <Toggle
                    checked={room.available}
                    onChange={() => toggleRoomAvailability(room.id)}
                    label={`Toggle availability of ${room.name}`}
                  />
                  <span className={room.available ? 'text-green-600' : 'text-espresso-950/45'}>
                    {room.available ? 'Bookable' : 'Hidden'}
                  </span>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditing(toDraft(room))}
                    aria-label={`Edit ${room.name}`}
                    className="grid h-8 w-8 place-items-center rounded-full bg-cream-soft text-espresso-950/70 transition hover:bg-espresso-950 hover:text-cream"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(room)}
                    aria-label={`Delete ${room.name}`}
                    className="grid h-8 w-8 place-items-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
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
        title={editing?.id ? `Edit ${editing.name}` : 'Add a room category'}
        wide
      >
        {editing && (
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <Field label="Room name *">
              <input
                className="field"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                placeholder="e.g. Deluxe Room"
                required
              />
            </Field>

            <Field label="Sample rate (NPR) *">
              <input
                type="number"
                min="0"
                step="50"
                className="field"
                value={editing.price}
                onChange={(e) => setEditing({ ...editing, price: e.target.value })}
                placeholder="3500"
                required
              />
            </Field>

            <div className="sm:col-span-2">
              <Field label="Tagline">
                <input
                  className="field"
                  value={editing.tagline}
                  onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
                  placeholder="One short line shown on the room card."
                />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field label="Description">
                <textarea
                  rows={4}
                  className="field resize-none"
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  placeholder="What makes this room special."
                />
              </Field>
            </div>

            <Field label="Occupancy (guests)">
              <input
                type="number"
                min="1"
                className="field"
                value={editing.occupancy}
                onChange={(e) => setEditing({ ...editing, occupancy: e.target.value })}
              />
            </Field>

            <Field
              label="Physical rooms (count) *"
              hint="Drives the live availability check that prevents overbooking."
            >
              <input
                type="number"
                min="0"
                className="field"
                value={editing.count}
                onChange={(e) => setEditing({ ...editing, count: e.target.value })}
                required
              />
            </Field>

            <Field label="Bed">
              <input
                className="field"
                value={editing.bed}
                onChange={(e) => setEditing({ ...editing, bed: e.target.value })}
                placeholder="1 King bed"
              />
            </Field>

            <Field label="Size">
              <input
                className="field"
                value={editing.size}
                onChange={(e) => setEditing({ ...editing, size: e.target.value })}
                placeholder="24 sq. m."
              />
            </Field>

            <Field label="View">
              <input
                className="field"
                value={editing.view}
                onChange={(e) => setEditing({ ...editing, view: e.target.value })}
                placeholder="Lake / mountain view"
              />
            </Field>

            <Field label="Featured">
              <div className="flex items-center gap-3 pt-2">
                <Toggle
                  checked={editing.featured}
                  onChange={(v) => setEditing({ ...editing, featured: v })}
                  label="Featured"
                />
                <span className="text-sm text-espresso-950/65">
                  {editing.featured ? 'Shown as featured' : 'Standard listing'}
                </span>
              </div>
            </Field>

            <div className="sm:col-span-2">
              <Field label="Amenities" hint="Comma-separated, e.g. Hot water, Wi-Fi, Room service">
                <input
                  className="field"
                  value={editing.amenitiesText}
                  onChange={(e) => setEditing({ ...editing, amenitiesText: e.target.value })}
                  placeholder="En-suite bathroom, Hot water, Daily housekeeping"
                />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field
                label="Photos"
                hint="One image URL per line. The first image is used as the card photo."
              >
                <textarea
                  rows={4}
                  className="field resize-none"
                  value={editing.imagesText}
                  onChange={(e) => setEditing({ ...editing, imagesText: e.target.value })}
                  placeholder={'https://…/room-1.jpg\nhttps://…/room-2.jpg'}
                />
              </Field>
            </div>

            <div className="flex gap-3 sm:col-span-2">
              <button type="submit" className="btn-primary flex-1">
                <Check className="h-4 w-4" /> Save room
              </button>
              <button type="button" className="btn-ghost" onClick={() => setEditing(null)}>
                <X className="h-4 w-4" /> Cancel
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* ---------- delete confirm ---------- */}
      <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} title="Delete room category?">
        <p className="text-sm text-espresso-950/70">
          “{confirmDelete?.name}” will be removed from the website. Existing reservations keep their
          record, but the availability check for this category stops working.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            className="btn flex-1 bg-red-600 text-white hover:bg-red-700"
            onClick={() => {
              deleteRoom(confirmDelete.id);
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
