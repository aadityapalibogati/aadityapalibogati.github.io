import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertTriangle, ArrowLeft, ArrowRight, Eye, EyeOff, LayoutDashboard, Lock, Mail,
  Phone, ShieldCheck, User,
} from "lucide-react";
import { LogoMark } from "../components/Logo";
import { useAccount } from "../context/AccountContext";
import { useToast } from "../context/ToastContext";
import { cn } from "../lib/utils";

const EMPTY = { name: "", phone: "", email: "", password: "", confirm: "" };

function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  icon: Icon,
  placeholder,
  autoComplete,
  inputMode,
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label className="label" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/35" />
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          className="field !pl-10"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={Boolean(error)}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-espresso-950/40 transition hover:bg-espresso-950/5 hover:text-espresso-950"
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

const TABS = [
  { id: "signin", label: "Sign in" },
  { id: "register", label: "Create account" },
];

export default function Login() {
  const { user, isAuthed, login, register } = useAccount();
  const toast = useToast();
  const navigate = useNavigate();

  const [mode, setMode] = useState("signin");
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setServerError("");
  };

  const switchMode = (next) => {
    if (next === mode) return;
    setMode(next);
    setErrors({});
    setServerError("");
    setForm((prev) => ({ ...EMPTY, email: prev.email }));
  };

  const validate = () => {
    const next = {};
    const mail = form.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
      next.email = "Please enter a valid e-mail address.";
    }
    if (form.password.length < 6) {
      next.password = "Password must be at least 6 characters.";
    }
    if (mode === "register") {
      if (form.name.trim().length < 2) next.name = "Please enter your name.";
      if (form.phone.trim().length < 7) next.phone = "Please enter a valid phone number.";
      if (form.confirm !== form.password) next.confirm = "The two passwords do not match.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setBusy(true);
    const res =
      mode === "signin"
        ? await login({ email: form.email.trim(), password: form.password })
        : await register({
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            password: form.password,
          });
    setBusy(false);

    if (!res.ok) {
      setServerError(res.error || "Something went wrong. Please try again.");
      return;
    }

    toast.success(
      mode === "signin" ? "Welcome back to your account." : "Your guest account is ready.",
      "Signed in",
    );
    navigate("/account", { replace: true });
  };

  return (
    <main>
      {/* ---------- compact dark header ---------- */}
      <header className="relative overflow-hidden bg-espresso-950 pb-36 pt-28 sm:pb-44">
        <div className="absolute inset-0 loader-gradient" aria-hidden="true" />
        <div className="grain absolute inset-0" aria-hidden="true" />
        <div
          className="absolute -bottom-24 left-1/2 h-64 w-[46rem] -translate-x-1/2 rounded-full bg-gold/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-x relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cream/60 transition hover:text-gold-light"
            >
              <ArrowLeft className="h-4 w-4" /> Back to website
            </Link>

            <Link to="/" className="flex items-center gap-3" aria-label="Hotel Himalayan Palace home">
              <LogoMark size={40} />
              <span className="hidden flex-col leading-none sm:flex">
                <span className="font-display text-base font-bold text-cream">
                  HIMALAYAN PALACE
                </span>
                <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.3em] text-gold-light">
                  Hotel · Lakeside, Pokhara
                </span>
              </span>
            </Link>

            <Link
              to="/admin"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cream/60 transition hover:text-gold-light"
            >
              Hotel owner? <LayoutDashboard className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 text-center">
            <div className="flex justify-center">
              <p className="eyebrow !text-gold-light">
                <span className="h-px w-8 bg-gold/70" />
                Guest area
                <span className="h-px w-8 bg-gold/70" />
              </p>
            </div>
            <h1 className="mt-4 font-display text-3xl leading-tight text-cream sm:text-4xl">
              Your orders, in one place.
            </h1>
          </div>
        </div>
      </header>

      {/* ---------- card ---------- */}
      <div className="container-x -mt-24 pb-16 sm:-mt-28">
        <div className="mx-auto w-full max-w-md">
          {isAuthed && user && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-espresso-950/5">
              <p className="text-sm text-espresso-950/70">
                Signed in as{" "}
                <span className="font-semibold text-espresso-950">{user.email}</span>
              </p>
              <Link
                to="/account"
                className="text-xs font-bold uppercase tracking-wider text-caramel-dark hover:underline"
              >
                Go to my account →
              </Link>
            </div>
          )}

          <div className="card p-6 sm:p-8">
            {/* tabs with sliding pill */}
            <div className="relative grid grid-cols-2 rounded-full bg-cream-soft p-1 ring-1 ring-espresso-950/10">
              <motion.span
                layoutId="auth-pill"
                className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-espresso-950"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
                aria-hidden="true"
              />
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => switchMode(t.id)}
                  aria-pressed={mode === t.id}
                  className={cn(
                    "relative z-10 rounded-full py-2.5 text-sm font-semibold transition",
                    mode === t.id
                      ? "text-cream"
                      : "text-espresso-950/55 hover:text-espresso-950",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-4">
              {serverError && (
                <p
                  className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600 ring-1 ring-red-100"
                  role="alert"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {serverError}
                </p>
              )}

              {mode === "register" && (
                <>
                  <Field
                    id="lg-name"
                    label="Full name *"
                    icon={User}
                    placeholder="Your full name"
                    value={form.name}
                    onChange={set("name")}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <Field
                    id="lg-phone"
                    label="Phone number *"
                    icon={Phone}
                    placeholder="98XXXXXXXX"
                    inputMode="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    error={errors.phone}
                    autoComplete="tel"
                  />
                </>
              )}

              <Field
                id="lg-email"
                label="E-mail address *"
                type="email"
                icon={Mail}
                placeholder="you@example.com"
                value={form.email}
                onChange={set("email")}
                error={errors.email}
                autoComplete="email"
              />
              <Field
                id="lg-password"
                label="Password *"
                type="password"
                icon={Lock}
                placeholder="Minimum 6 characters"
                value={form.password}
                onChange={set("password")}
                error={errors.password}
                autoComplete={mode === "register" ? "new-password" : "current-password"}
              />
              {mode === "register" && (
                <Field
                  id="lg-confirm"
                  label="Confirm password *"
                  type="password"
                  icon={Lock}
                  placeholder="Repeat your password"
                  value={form.confirm}
                  onChange={set("confirm")}
                  error={errors.confirm}
                  autoComplete="new-password"
                />
              )}

              <button type="submit" className="btn-primary w-full" disabled={busy}>
                {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create my account"}
                {!busy && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-espresso-950/60">
              {mode === "signin" ? "New to the hotel website?" : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={() => switchMode(mode === "signin" ? "register" : "signin")}
                className="font-semibold text-caramel-dark underline-offset-4 hover:underline"
              >
                {mode === "signin" ? "Create one" : "Sign in instead"}
              </button>
            </p>

            <div className="mt-4 border-t border-espresso-950/10 pt-4 text-center">
              <Link
                to="/account"
                className="text-sm font-semibold text-espresso-950/70 transition hover:text-caramel-dark"
              >
                View my account page →
              </Link>
            </div>
          </div>

          <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-espresso-950/50">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
            Accounts are stored locally in this browser (local mode) — only a salted hash of your
            password is saved. For production, the project README describes the Firebase setup.
          </p>
        </div>
      </div>
    </main>
  );
}
