import React from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  ArrowRight, BedDouble, CalendarCheck, HelpCircle, LogOut, Mail, PackageSearch,
  Phone, UtensilsCrossed, Wallet,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { useAccount } from "../context/AccountContext";
import { useSite } from "../context/SiteContext";
import { useToast } from "../context/ToastContext";
import { orderStatusLabel, orderStatusClass } from "../lib/status";
import { formatNPR, formatDate, cn } from "../lib/utils";

/* The dashboard writes "pending"/"rejected"; the public flow speaks
   "received"/"cancelled". Map them so guests see one consistent journey. */
const normalizeStatus = (s) =>
  s === "pending" ? "received" : s === "rejected" ? "cancelled" : s;

const orderDate = (at) =>
  at ? formatDate(new Date(at).toISOString().slice(0, 10)) : "—";

const QUICK_LINKS = [
  { to: "/menu", label: "Browse menu", Icon: UtensilsCrossed },
  { to: "/rooms", label: "Book a room", Icon: BedDouble },
  { to: "/payments", label: "Payments", Icon: Wallet },
  { to: "/faq", label: "FAQ", Icon: HelpCircle },
];

export default function Account() {
  const { user, isAuthed, logout } = useAccount();
  const { orders } = useSite();
  const toast = useToast();
  const navigate = useNavigate();

  if (!isAuthed) return <Navigate to="/login" replace />;

  const myOrders = orders.filter(
    (o) => o.customer?.email && o.customer.email.toLowerCase() === user.email.toLowerCase(),
  );

  const signOut = () => {
    logout();
    toast.info("You have been signed out.");
    navigate("/");
  };

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <main>
      <PageHeader
        eyebrow="Guest area"
        title="My account"
        subtitle={`Welcome back, ${user.name}. Here is everything this browser has saved for you.`}
        crumbs={[{ label: "Account" }]}
      />

      <div className="container-x py-14 sm:py-20">
        {/* ---------- profile + quick links ---------- */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal variant="left" className="lg:col-span-2">
            <div className="card h-full p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-espresso-950 font-display text-xl font-bold text-gold-light">
                    {initials}
                  </span>
                  <div>
                    <p className="eyebrow">Profile</p>
                    <h2 className="mt-1.5 font-display text-2xl font-bold text-espresso-950">
                      {user.name}
                    </h2>
                  </div>
                </div>
                <button type="button" onClick={signOut} className="btn-outline !text-red-600">
                  <LogOut className="h-4 w-4" /> Sign out
                </button>
              </div>

              <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-cream-soft p-4 ring-1 ring-espresso-950/5">
                  <dt className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-espresso-950/45">
                    <Mail className="h-3.5 w-3.5" /> E-mail
                  </dt>
                  <dd className="mt-1.5 break-all text-sm font-medium text-espresso-950">
                    {user.email}
                  </dd>
                </div>
                <div className="rounded-2xl bg-cream-soft p-4 ring-1 ring-espresso-950/5">
                  <dt className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-espresso-950/45">
                    <Phone className="h-3.5 w-3.5" /> Phone
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-espresso-950">
                    {user.phone || "Not provided"}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-espresso-950/45">
                Profile editing is not available yet — this account lives in this browser only (local
                mode). The project README describes how to connect Firebase for production accounts.
              </p>
            </div>
          </Reveal>

          <Reveal variant="right">
            <div className="card h-full p-6">
              <p className="eyebrow">Quick links</p>
              <ul className="mt-4 flex flex-col gap-2">
                {QUICK_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group flex items-center justify-between gap-3 rounded-2xl px-3 py-3 text-sm font-semibold text-espresso-950/75 transition hover:bg-cream-soft hover:text-espresso-950"
                    >
                      <span className="flex items-center gap-3">
                        <l.Icon className="h-4 w-4 text-caramel-dark" /> {l.label}
                      </span>
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ---------- orders ---------- */}
        <section className="mt-14">
          <SectionHeading
            align="left"
            eyebrow="Your orders"
            title="Orders placed from this account"
            subtitle="Orders are matched to the e-mail address you signed in with."
          />

          {myOrders.length === 0 ? (
            <div className="card flex flex-col items-center gap-4 p-10 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-espresso-950/5">
                <PackageSearch className="h-8 w-8 text-espresso-950/35" />
              </span>
              <div>
                <p className="font-display text-xl font-bold text-espresso-950">No orders yet</p>
                <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-espresso-950/55">
                  No order has been placed from this browser with{" "}
                  <span className="font-semibold">{user.email}</span>. Orders are stored locally on
                  this device, so they are not visible from other browsers.
                </p>
              </div>
              <Link to="/menu" className="btn-primary">
                Browse the menu <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {myOrders.map((o, i) => {
                const status = normalizeStatus(o.status);
                const total = o.bill?.total ?? o.total ?? 0;
                return (
                  <Reveal
                    key={o.id}
                    variant="fade"
                    delay={Math.min(i * 0.05, 0.3)}
                    className="card flex h-full flex-col p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-xs font-bold text-caramel-dark">{o.id}</p>
                        <p className="mt-1 text-xs text-espresso-950/45">{orderDate(o.at)}</p>
                      </div>
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-[10px] font-bold uppercase",
                          orderStatusClass(status),
                        )}
                      >
                        {orderStatusLabel(status)}
                      </span>
                    </div>

                    <ul className="mt-4 flex flex-col gap-1.5 border-t border-dashed border-espresso-950/15 pt-4">
                      {(o.items || []).slice(0, 4).map((it) => (
                        <li key={it.id} className="flex justify-between gap-3 text-sm">
                          <span className="text-espresso-950/70">
                            {it.name} <span className="text-espresso-950/40">×{it.qty}</span>
                          </span>
                          <span className="font-medium text-espresso-950">
                            {formatNPR(it.price * it.qty)}
                          </span>
                        </li>
                      ))}
                      {(o.items || []).length > 4 && (
                        <li className="text-xs text-espresso-950/45">
                          + {o.items.length - 4} more item(s)
                        </li>
                      )}
                    </ul>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-espresso-950/10 pt-4">
                      <span className="font-display text-lg font-bold text-espresso-950">
                        {formatNPR(total)}
                      </span>
                      <Link
                        to={`/orders?ref=${o.id}`}
                        className="btn-primary !px-4 !py-2 !text-xs"
                      >
                        Track order <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}
        </section>

        {/* ---------- reservations ---------- */}
        <Reveal variant="fade" className="mt-14">
          <div className="relative overflow-hidden rounded-3xl bg-espresso-950 p-6 text-cream sm:p-8">
            <div className="grain absolute inset-0" aria-hidden="true" />
            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="eyebrow !text-gold-light">
                  <span className="h-px w-8 bg-gold/70" />
                  Reservations
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                  Reservations are not linked to accounts yet.
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cream/65">
                  Room and table bookings are confirmed by the hotel team and are not tied to guest
                  logins in this version. Book one below and keep the reference the hotel sends you.
                </p>
              </div>
              <Link to="/reservations" className="btn-gold shrink-0">
                <CalendarCheck className="h-4 w-4" /> Make a reservation
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
