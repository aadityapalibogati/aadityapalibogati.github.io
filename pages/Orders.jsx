import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, Check, Clock, Info, MapPin, PackageSearch, Phone, Search, Truck, XCircle,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { useSite } from "../context/SiteContext";
import { ORDER_FLOW, orderStatusLabel, orderStatusClass } from "../lib/status";
import { formatNPR, formatDate, cn, isConfigured } from "../lib/utils";

/* The dashboard writes "pending"/"rejected"; the public flow speaks
   "received"/"cancelled". One consistent vocabulary for guests. */
const normalizeStatus = (s) =>
  s === "pending" ? "received" : s === "rejected" ? "cancelled" : s;

const orderDate = (at) =>
  at ? formatDate(new Date(at).toISOString().slice(0, 10)) : "—";

function StatusChip({ status }) {
  const s = normalizeStatus(status);
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-[10px] font-bold uppercase",
        orderStatusClass(s),
      )}
    >
      {orderStatusLabel(s)}
    </span>
  );
}

function BillRow({ label, value, muted = false }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 py-1.5 text-sm",
        muted ? "text-espresso-950/55" : "text-espresso-950/70",
      )}
    >
      <span>{label}</span>
      <span className="font-medium text-espresso-950">{value}</span>
    </div>
  );
}

/* Vertical progress stepper through the six public order steps. */
function Stepper({ status }) {
  const s = normalizeStatus(status);
  const idx = ORDER_FLOW.indexOf(s);

  return (
    <ol className="mt-4 flex flex-col">
      {ORDER_FLOW.map((step, i) => {
        const done = i <= idx;
        const current = i === idx;
        return (
          <li key={step} className="relative flex gap-4 pb-6 last:pb-0">
            {i < ORDER_FLOW.length - 1 && (
              <span
                className={cn(
                  "absolute left-[15px] top-9 h-[calc(100%-2rem)] w-0.5 rounded",
                  i < idx ? "bg-green-500" : "bg-espresso-950/10",
                )}
                aria-hidden="true"
              />
            )}
            <motion.span
              className={cn(
                "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold",
                done
                  ? "bg-espresso-950 text-gold-light ring-4 ring-gold/25"
                  : "bg-white text-espresso-950/40 ring-1 ring-espresso-950/15",
              )}
              animate={current ? { scale: [1, 1.09, 1] } : { scale: 1 }}
              transition={
                current
                  ? { repeat: Infinity, duration: 1.9, ease: "easeInOut" }
                  : { duration: 0.3 }
              }
            >
              {current ? (
                <Clock className="h-4 w-4" />
              ) : done ? (
                <Check className="h-4 w-4" />
              ) : (
                i + 1
              )}
            </motion.span>
            <div className="pt-1">
              <p
                className={cn(
                  "text-sm font-semibold",
                  done ? "text-espresso-950" : "text-espresso-950/45",
                )}
              >
                {orderStatusLabel(step)}
              </p>
              {current && (
                <>
                  <p className="mt-0.5 text-xs font-medium text-caramel-dark">Current step</p>
                  {(s === "received" || s === "confirmed") && (
                    <p className="mt-0.5 text-xs text-espresso-950/50">
                      Awaiting confirmation from the hotel team.
                    </p>
                  )}
                </>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function Orders() {
  const { orders, settings } = useSite();
  const [params, setParams] = useSearchParams();
  const ref = (params.get("ref") || "").trim();
  const [query, setQuery] = useState("");

  const order = ref
    ? orders.find((o) => String(o.id).toLowerCase() === ref.toLowerCase())
    : null;
  const notFound = Boolean(ref) && !order;

  const lookup = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    const next = new URLSearchParams(params);
    next.set("ref", q);
    setParams(next);
  };

  const clearRef = () => {
    setQuery("");
    const next = new URLSearchParams(params);
    next.delete("ref");
    setParams(next, { replace: true });
  };

  const browserOrders = orders.slice(0, 8);
  const cancelled = order && normalizeStatus(order.status) === "cancelled";

  return (
    <main>
      <PageHeader
        eyebrow="Order tracking"
        title="Where is my order?"
        subtitle="Enter the reference from your order confirmation to see the latest status, the items and the bill."
        crumbs={[{ label: "Track order" }]}
      />

      <div className="container-x py-14 sm:py-20">
        {/* ---------- tracking card ---------- */}
        {order && (
          <Reveal variant="fade" className="grid gap-6 lg:grid-cols-3">
            <div className="card p-6 sm:p-8 lg:col-span-2">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="eyebrow">Order</p>
                  <p className="mt-2 font-mono text-lg font-bold text-espresso-950">{order.id}</p>
                  <p className="mt-1 text-sm text-espresso-950/50">
                    Placed on {orderDate(order.at)}
                  </p>
                </div>
                <StatusChip status={order.status} />
              </div>

              {cancelled && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl bg-red-50 p-4 ring-1 ring-red-100">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <div>
                    <p className="font-semibold text-red-600">This order was cancelled</p>
                    <p className="mt-1 text-sm leading-relaxed text-red-600/80">
                      If you believe this is a mistake, please contact the hotel quoting your order
                      reference.
                    </p>
                  </div>
                </div>
              )}

              {/* items */}
              <p className="mt-6 text-[10px] font-bold uppercase tracking-wider text-espresso-950/45">
                Items
              </p>
              <table className="mt-2 w-full text-sm">
                <thead>
                  <tr className="border-b border-espresso-950/10 text-left text-[10px] font-bold uppercase tracking-wider text-espresso-950/45">
                    <th className="pb-2">Dish</th>
                    <th className="pb-2 text-center">Qty</th>
                    <th className="pb-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {(order.items || []).map((it) => (
                    <tr
                      key={it.id}
                      className="border-b border-espresso-950/5 last:border-0"
                    >
                      <td className="py-2.5 text-espresso-950/75">{it.name}</td>
                      <td className="py-2.5 text-center text-espresso-950/60">×{it.qty}</td>
                      <td className="py-2.5 text-right font-medium text-espresso-950">
                        {formatNPR(it.price * it.qty)}
                      </td>
                    </tr>
                  ))}
                  {(order.items || []).length === 0 && (
                    <tr>
                      <td colSpan="3" className="py-4 text-center text-sm text-espresso-950/50">
                        No item details were saved with this order.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {/* bill */}
              <div className="mt-5 rounded-2xl bg-cream-soft p-4 ring-1 ring-espresso-950/5">
                {order.bill ? (
                  <>
                    <BillRow label="Subtotal" value={formatNPR(order.bill.subtotal)} />
                    {order.bill.discount > 0 && (
                      <BillRow
                        label={`Discount${
                          order.bill.couponCode ? ` (${order.bill.couponCode})` : ""
                        }`}
                        value={`-${formatNPR(order.bill.discount)}`}
                      />
                    )}
                    <BillRow
                      label={`VAT${order.bill.vatRate ? ` (${order.bill.vatRate}%)` : ""}`}
                      value={formatNPR(order.bill.vat)}
                    />
                    <BillRow
                      label={`Service charge${
                        order.bill.serviceRate ? ` (${order.bill.serviceRate}%)` : ""
                      }`}
                      value={formatNPR(order.bill.service)}
                    />
                    <div className="mt-2 flex items-center justify-between gap-3 border-t border-dashed border-espresso-950/15 pt-2.5">
                      <span className="font-semibold text-espresso-950">Total</span>
                      <span className="font-display text-xl font-bold text-caramel-dark">
                        {formatNPR(order.bill.total)}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    {order.subtotal != null && (
                      <BillRow label="Subtotal" value={formatNPR(order.subtotal)} />
                    )}
                    {order.deliveryFee > 0 && (
                      <BillRow label="Delivery" value={formatNPR(order.deliveryFee)} />
                    )}
                    <div className="mt-2 flex items-center justify-between gap-3 border-t border-dashed border-espresso-950/15 pt-2.5">
                      <span className="font-semibold text-espresso-950">Total</span>
                      <span className="font-display text-xl font-bold text-caramel-dark">
                        {formatNPR(order.total ?? 0)}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-espresso-950/55">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-caramel-dark" />
                Status is updated by the hotel team — this page only reflects what the team has
                recorded.
              </p>
            </div>

            {/* progress + fulfilment */}
            <div className="flex flex-col gap-6">
              <div className="card p-6">
                <p className="eyebrow">Progress</p>
                {cancelled ? (
                  <div className="mt-4 flex items-start gap-3 rounded-2xl bg-red-50 p-4 ring-1 ring-red-100">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    <p className="text-sm font-medium leading-relaxed text-red-600">
                      This order will not progress further. Please contact the hotel if you need
                      help.
                    </p>
                  </div>
                ) : (
                  <Stepper status={order.status} />
                )}
              </div>

              <div className="card p-6">
                <p className="eyebrow">Fulfilment</p>
                <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-espresso-950">
                  {order.customer?.fulfilment === "Pickup" ? (
                    <Clock className="h-4 w-4 text-caramel-dark" />
                  ) : (
                    <Truck className="h-4 w-4 text-caramel-dark" />
                  )}
                  {order.customer?.fulfilment || "Not specified"}
                </p>
                {order.customer?.address && (
                  <p className="mt-2 flex items-start gap-2 text-sm text-espresso-950/60">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
                    {order.customer.address}
                  </p>
                )}
                {order.customer?.name && (
                  <p className="mt-3 border-t border-dashed border-espresso-950/15 pt-3 text-sm text-espresso-950/60">
                    {order.customer.name}
                    {order.customer.phone ? ` · ${order.customer.phone}` : ""}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        )}

        {/* ---------- lookup form ---------- */}
        {(!order || notFound) && (
          <div className="mx-auto max-w-xl">
            <div className="card p-6 sm:p-8">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-espresso-950/5">
                <PackageSearch className="h-7 w-7 text-espresso-950/40" />
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-espresso-950">
                {notFound ? "Look up another order" : "Track an order"}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-espresso-950/60">
                Enter the order reference from your confirmation — it looks like{" "}
                <span className="font-mono font-semibold text-espresso-950">ORD-XXXXXX</span>.
              </p>

              <form onSubmit={lookup} className="mt-5 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/40" />
                  <input
                    className="field !pl-11"
                    placeholder="ORD-…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Order reference"
                  />
                </div>
                <button type="submit" className="btn-primary">
                  Track order
                </button>
              </form>

              {notFound && (
                <div className="mt-5 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-200">
                  <p className="text-sm font-semibold text-amber-800">
                    No order with that reference on this device
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-amber-800/85">
                    Orders are tracked from the device/browser they were placed on, or call the
                    hotel. Nothing was found for{" "}
                    <span className="font-mono font-semibold">{ref}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={clearRef}
                    className="mt-3 text-xs font-bold uppercase tracking-wider text-amber-800 underline-offset-4 hover:underline"
                  >
                    Clear and try again
                  </button>
                </div>
              )}

              {isConfigured(settings.phone) && (
                <a
                  href={`tel:${settings.phone.replace(/\s/g, "")}`}
                  className="btn-ghost mt-4 w-full"
                >
                  <Phone className="h-4 w-4" /> Call the hotel instead
                </a>
              )}
            </div>
          </div>
        )}

        {/* ---------- orders from this browser ---------- */}
        <section className="mt-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">This browser</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-espresso-950 sm:text-3xl">
                Orders saved on this device
              </h2>
            </div>
            <Link to="/menu" className="btn-outline !py-2.5 !text-xs">
              Order again <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {browserOrders.length === 0 ? (
            <div className="card p-10 text-center">
              <PackageSearch className="mx-auto h-10 w-10 text-espresso-950/25" />
              <p className="mt-4 font-display text-xl font-bold text-espresso-950">
                No orders from this browser yet
              </p>
              <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-espresso-950/55">
                When you place an order on this device it appears here and can be tracked with its
                reference.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {browserOrders.map((o, i) => (
                <Reveal
                  key={o.id}
                  variant="fade"
                  delay={Math.min(i * 0.04, 0.24)}
                  className="card p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-mono text-sm font-bold text-caramel-dark">{o.id}</p>
                      <p className="mt-1 text-xs text-espresso-950/45">{orderDate(o.at)}</p>
                      <p className="mt-2 flex flex-wrap items-center gap-3">
                        <StatusChip status={o.status} />
                        <span className="text-sm font-semibold text-espresso-950">
                          {formatNPR(o.bill?.total ?? o.total ?? 0)}
                        </span>
                      </p>
                    </div>
                    <Link
                      to={`/orders?ref=${o.id}`}
                      className={cn(
                        "btn !px-4 !py-2 !text-xs shrink-0",
                        order && order.id === o.id
                          ? "bg-espresso-950/5 text-espresso-950/50"
                          : "btn-primary",
                      )}
                    >
                      {order && order.id === o.id ? "Viewing" : "View"}
                    </Link>
                  </div>
                </Reveal>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
