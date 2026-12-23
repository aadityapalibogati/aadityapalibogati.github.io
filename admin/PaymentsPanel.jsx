import React, { useMemo, useState } from 'react';
import { Copy, Check, Trash2, ShieldCheck, QrCode } from 'lucide-react';
import { Card, PanelTitle, EmptyState, Modal } from './ui';
import { useSite } from '../context/SiteContext';
import { formatNPR, cn, normalizePhone } from '../lib/utils';
import { paymentStatusLabel, paymentStatusClass } from '../lib/status';

export default function PaymentsPanel() {
  const { payments, updatePaymentStatus, deletePayment } = useSite();
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [copied, setCopied] = useState('');

  const stats = useMemo(() => {
    const pending = payments.filter((p) => p.status === 'pending').length;
    const verifiedTotal = payments
      .filter((p) => p.status === 'verified')
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
    return { total: payments.length, pending, verifiedTotal };
  }, [payments]);

  const copy = (ref) => {
    if (!ref || !navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(ref).then(() => {
      setCopied(ref);
      window.setTimeout(() => setCopied(''), 1600);
    });
  };

  return (
    <div>
      <PanelTitle
        title="Payment Records"
        subtitle="Scan & Pay references submitted by guests are verified here — nothing is auto-verified."
      />

      {/* ---------- summary ---------- */}
      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Total records', value: String(stats.total) },
          { label: 'Awaiting verification', value: String(stats.pending) },
          { label: 'Verified total', value: formatNPR(stats.verifiedTotal) },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-espresso-950/5">
            <p className="font-display text-2xl font-bold text-espresso-950">{value}</p>
            <p className="text-xs uppercase tracking-wider text-espresso-950/50">{label}</p>
          </div>
        ))}
      </div>

      {/* ---------- reminder ---------- */}
      <Card className="mb-5">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-cream-deep text-caramel-dark">
            <QrCode className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-espresso-950">Where the QR lives</h3>
            <p className="mt-1 text-sm leading-relaxed text-espresso-950/60">
              The QR image and account details themselves are configured in{' '}
              <strong>Admin → Settings → Payments</strong>. Guests pay with their own app and paste
              the transaction reference here — every record starts as <em>awaiting verification</em>{' '}
              and only you can verify or reject it.
            </p>
          </div>
        </div>
      </Card>

      {payments.length === 0 ? (
        <EmptyState
          title="No payment references submitted yet."
          text="When a guest completes a Scan & Pay transfer and shares the reference from the website’s payments page, it will appear here for verification."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {payments.map((p) => {
            const digits = normalizePhone(p.phone);
            const telOk = digits.length >= 7;

            return (
              <div
                key={p.id}
                className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-espresso-950/5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'grid h-11 w-11 shrink-0 place-items-center rounded-2xl font-display text-sm font-bold',
                        p.status === 'verified'
                          ? 'bg-green-100 text-green-700'
                          : p.status === 'rejected'
                            ? 'bg-red-100 text-red-600'
                            : 'bg-amber-100 text-amber-700',
                      )}
                    >
                      {p.method ? p.method.slice(0, 3).toUpperCase() : 'NPR'}
                    </span>
                    <div>
                      <p className="font-semibold text-espresso-950">{p.name}</p>
                      <p className="text-xs text-espresso-950/50">
                        {telOk ? (
                          <a href={`tel:${digits}`} className="hover:text-espresso-950">
                            {p.phone}
                          </a>
                        ) : (
                          p.phone || 'No phone'
                        )}
                        {' · '}
                        {new Date(p.at).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-display text-lg font-bold text-espresso-950">
                        {formatNPR(p.amount)}
                      </p>
                      <p className="text-[11px] uppercase tracking-wider text-espresso-950/45">
                        {p.method || 'Method not stated'}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'rounded-full px-3 py-1 text-[10px] font-bold uppercase',
                        paymentStatusClass(p.status),
                      )}
                    >
                      {paymentStatusLabel(p.status)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-espresso-950/8 pt-3.5 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-espresso-950/40">
                    Reference
                  </span>
                  <button
                    type="button"
                    onClick={() => copy(p.reference)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-cream-soft px-3 py-1.5 font-mono font-bold text-espresso-950/80 transition hover:bg-espresso-950/10"
                    title="Copy reference"
                  >
                    {copied === p.reference ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-green-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> {p.reference || '—'}
                      </>
                    )}
                  </button>

                  {p.orderId && (
                    <span className="rounded-full bg-cream-soft px-3 py-1.5 font-mono text-espresso-950/70">
                      Order {p.orderId}
                    </span>
                  )}

                  {p.note && (
                    <span className="text-espresso-950/55">“{p.note}”</span>
                  )}

                  <div className="ml-auto flex gap-1.5">
                    {p.status !== 'verified' && (
                      <button
                        type="button"
                        onClick={() => updatePaymentStatus(p.id, 'verified')}
                        className="btn btn-ghost !px-3 !py-1.5 !text-xs !text-green-600"
                      >
                        <Check className="h-3.5 w-3.5" /> Verify
                      </button>
                    )}
                    {p.status !== 'rejected' && (
                      <button
                        type="button"
                        onClick={() => updatePaymentStatus(p.id, 'rejected')}
                        className="btn btn-ghost !px-3 !py-1.5 !text-xs !text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Reject
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(p)}
                      aria-label="Delete payment record"
                      className="grid h-8 w-8 place-items-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="mt-5 flex items-center justify-center gap-2 text-xs text-espresso-950/45">
        <ShieldCheck className="h-3.5 w-3.5" /> Verification is manual by design — always match the
        reference in your bank or wallet app before confirming.
      </p>

      <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} title="Delete payment record?">
        <p className="text-sm text-espresso-950/70">
          The reference {confirmDelete?.reference || confirmDelete?.id} from {confirmDelete?.name}{' '}
          will be removed permanently. This does not reverse the transfer itself.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            className="btn flex-1 bg-red-600 text-white hover:bg-red-700"
            onClick={() => {
              deletePayment(confirmDelete.id);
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
