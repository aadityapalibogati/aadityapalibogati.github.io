import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, X, Leaf, Plus, Minus, ShoppingBag, Sparkles, Flame, Star, Clock, Check,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import SmartImage from "../components/SmartImage";
import { useSite } from "../context/SiteContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatNPR, cn } from "../lib/utils";

const BADGES = {
  featured: { label: "Featured", Icon: Sparkles, cls: "bg-gold text-espresso-950" },
  bestseller: { label: "Best seller", Icon: Flame, cls: "bg-espresso-950 text-cream" },
  isNew: { label: "New", Icon: Star, cls: "bg-caramel text-white" },
};

const DIETS = [
  { id: "all", label: "All" },
  { id: "veg", label: "Veg" },
  { id: "non", label: "Non-veg" },
];

function VegMark() {
  return (
    <span
      className="grid h-4 w-4 shrink-0 place-items-center rounded-[4px] border-2 border-green-600"
      title="Vegetarian"
      aria-label="Vegetarian dish"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
    </span>
  );
}

/* ------------------------------- dish card ------------------------------- */
function DishCard({ product, index, categoryName, onOpen, onAdd }) {
  const badgeKey = ["featured", "bestseller", "isNew"].find((k) => product[k]);
  const badge = badgeKey ? BADGES[badgeKey] : null;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.03, 0.25) }}
      className={cn(
        "group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-espresso-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-card",
        !product.available && "opacity-70",
      )}
    >
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
        aria-label={`View details for ${product.name}`}
      >
        <div className="relative overflow-hidden">
          <SmartImage
            src={product.image}
            alt={product.name}
            ratio="aspect-[4/3]"
            imgClassName="object-cover transition duration-700 group-hover:scale-105"
          />
          {badge && (
            <span
              className={cn(
                "absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow",
                badge.cls,
              )}
            >
              <badge.Icon className="h-3 w-3" /> {badge.label}
            </span>
          )}
          {!product.available && (
            <span className="absolute inset-0 grid place-items-center bg-espresso-950/60 backdrop-blur-[2px]">
              <span className="rounded-full bg-cream px-4 py-1.5 text-center text-xs font-bold uppercase tracking-widest text-espresso-950">
                Currently unavailable
              </span>
            </span>
          )}
        </div>

        <div className="p-4 pb-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-bold leading-snug text-espresso-950">
              {product.name}
            </h3>
            {product.veg && <VegMark />}
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-espresso-950/55">
            {product.description}
          </p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-lg font-bold text-caramel-dark">
              {formatNPR(product.price)}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-950/40">
              sample price
            </span>
          </div>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-espresso-950/40">
            {categoryName}
          </p>
        </div>
      </button>

      <div className="flex flex-1 items-end p-4 pt-0">
        {product.available ? (
          <button
            type="button"
            className="btn-primary w-full !py-2.5 !text-xs"
            onClick={() => onAdd(product, 1)}
          >
            <Plus className="h-4 w-4" /> Add to cart
          </button>
        ) : (
          <button
            type="button"
            className="btn w-full cursor-not-allowed !py-2.5 !text-xs bg-espresso-950/5 text-espresso-950/40"
            disabled
          >
            <Clock className="h-4 w-4" /> Currently unavailable
          </button>
        )}
      </div>
    </motion.article>
  );
}

/* ------------------------------ dish modal ------------------------------- */
function DishModal({ product, categoryName, onClose, onAdd }) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const badgeKey = ["featured", "bestseller", "isNew"].find((k) => product[k]);
  const badge = badgeKey ? BADGES[badgeKey] : null;

  return (
    <motion.div
      className="fixed inset-0 z-[85] flex items-end justify-center bg-espresso-950/70 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <motion.div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-cream shadow-card sm:rounded-3xl"
        initial={{ y: 60, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <SmartImage
            src={product.image}
            alt={product.name}
            ratio="aspect-[16/9]"
            imgClassName="object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dish details"
            className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-espresso-950/70 text-cream backdrop-blur transition hover:bg-espresso-950"
          >
            <X className="h-5 w-5" />
          </button>
          {badge && (
            <span
              className={cn(
                "absolute left-4 top-4 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider shadow",
                badge.cls,
              )}
            >
              <badge.Icon className="h-3.5 w-3.5" /> {badge.label}
            </span>
          )}
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="eyebrow">{categoryName}</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-espresso-950 sm:text-3xl">
                {product.name}
              </h2>
            </div>
            {product.veg && <VegMark />}
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-caramel-dark">
              {formatNPR(product.price)}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-950/40">
              sample price
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-espresso-950/70 sm:text-base">
            {product.description}
          </p>

          {!product.available && (
            <p className="mt-4 flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-700 ring-1 ring-amber-200">
              <Clock className="h-4 w-4 shrink-0" /> Currently unavailable — the hotel manages
              availability in Admin → Menu.
            </p>
          )}

          {product.portion && (
            <div className="mt-5">
              <p className="label">Portion</p>
              <p className="text-sm text-espresso-950/70">{product.portion}</p>
            </div>
          )}

          {product.ingredients?.length > 0 && (
            <div className="mt-5">
              <p className="label">Ingredients</p>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-espresso-950/70 ring-1 ring-espresso-950/10"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {product.customizations?.length > 0 && (
            <div className="mt-5">
              <p className="label">Make it your way</p>
              <ul className="flex flex-col gap-2">
                {product.customizations.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-sm text-espresso-950/70">
                    <Check className="h-4 w-4 shrink-0 text-green-600" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-4 border-t border-espresso-950/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white p-1.5 ring-1 ring-espresso-950/10">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1}
                aria-label="Decrease quantity"
                className="grid h-10 w-10 place-items-center rounded-full bg-espresso-950/5 text-espresso-950 transition hover:bg-espresso-950 hover:text-cream disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span
                className="min-w-[2.5rem] text-center font-display text-lg font-bold tabular-nums text-espresso-950"
                aria-live="polite"
              >
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                disabled={qty >= 99}
                aria-label="Increase quantity"
                className="grid h-10 w-10 place-items-center rounded-full bg-espresso-950/5 text-espresso-950 transition hover:bg-espresso-950 hover:text-cream disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-1 flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
              <div className="sm:text-right">
                <p className="font-display text-xl font-bold text-espresso-950">
                  {formatNPR(product.price * qty)}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-espresso-950/45">
                  total · sample price
                </p>
              </div>
              <button
                type="button"
                className="btn-primary"
                disabled={!product.available}
                onClick={() => onAdd(product, qty)}
              >
                <ShoppingBag className="h-4 w-4" />
                {product.available ? "Add to cart" : "Currently unavailable"}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* --------------------------------- page ---------------------------------- */
export default function Menu() {
  const { categories, products } = useSite();
  const { add, count, subtotal, setOpen } = useCart();
  const toast = useToast();
  const [params, setParams] = useSearchParams();

  const catParam = params.get("cat");
  const [activeCat, setActiveCat] = useState(() =>
    catParam && categories.some((c) => c.id === catParam) ? catParam : "all",
  );
  const [diet, setDiet] = useState("all");
  const [query, setQuery] = useState("");
  const [openDish, setOpenDish] = useState(null);

  /* Keep the chip selection in step with the ?cat= search param. */
  useEffect(() => {
    const p = params.get("cat");
    const valid = p && categories.some((c) => c.id === p) ? p : "all";
    setActiveCat((prev) => (prev === valid ? prev : valid));
  }, [params, categories]);

  const selectCat = (id) => {
    setActiveCat(id);
    const next = new URLSearchParams(params);
    if (id === "all") next.delete("cat");
    else next.set("cat", id);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const okCat = activeCat === "all" || p.category === activeCat;
      const okDiet = diet === "all" || (diet === "veg" ? p.veg : !p.veg);
      const okQuery =
        !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return okCat && okDiet && okQuery;
    });
  }, [products, activeCat, diet, query]);

  const activeCategory = categories.find((c) => c.id === activeCat);
  const hasFilters = activeCat !== "all" || diet !== "all" || query.trim().length > 0;

  const clearFilters = () => {
    setDiet("all");
    setQuery("");
    selectCat("all");
  };

  const handleAdd = (product, qty = 1) => {
    if (!product.available) return;
    add(product, qty);
    toast.success("Added to cart", product.name);
  };

  const addFromModal = (product, qty) => {
    setOpenDish(null);
    handleAdd(product, qty);
  };

  const categoryNameOf = (id) => categories.find((c) => c.id === id)?.name || "";

  return (
    <main>
      <PageHeader
        eyebrow="Order Online"
        title="The full menu, ready when you are."
        subtitle="Browse all twelve categories, filter by diet, search a dish and add it to your cart — every price is an editable sample in Nepalese Rupees."
        crumbs={[{ label: "Food Menu" }]}
      />

      <div className="container-x pb-16 pt-8 sm:pt-10">
        {/* ---------- cart summary ---------- */}
        {count > 0 && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-espresso-950 px-4 py-3 text-cream shadow-card ring-1 ring-gold/30">
            <span className="flex items-center gap-2 text-sm font-semibold">
              <ShoppingBag className="h-4 w-4 text-gold-light" />
              {count} {count === 1 ? "item" : "items"} in your cart
            </span>
            <button type="button" className="btn-gold !py-2.5 !text-xs" onClick={() => setOpen(true)}>
              View cart · {count} {count === 1 ? "item" : "items"} · {formatNPR(subtotal)}
            </button>
          </div>
        )}

        {/* ---------- sticky filter bar ---------- */}
        <div className="sticky top-[76px] z-30 -mx-4 mb-8 bg-cream/92 px-4 pb-4 pt-2 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="rounded-3xl bg-white p-3 shadow-soft ring-1 ring-espresso-950/5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-950/40" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search a dish or ingredient…"
                  aria-label="Search the menu"
                  className="w-full rounded-full border border-espresso-950/10 bg-cream-soft py-3 pl-11 pr-10 text-sm text-espresso-950 placeholder:text-espresso-950/40 focus:border-caramel focus:outline-none focus:ring-4 focus:ring-caramel/15"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-espresso-950/10 text-espresso-950/60 transition hover:bg-espresso-950/20"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div
                className="flex items-center gap-1 rounded-full bg-cream-soft p-1 ring-1 ring-espresso-950/8"
                role="group"
                aria-label="Dietary filter"
              >
                {DIETS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={diet === d.id}
                    onClick={() => setDiet(d.id)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition",
                      diet === d.id
                        ? "bg-espresso-950 text-cream"
                        : "text-espresso-950/60 hover:text-espresso-950",
                    )}
                  >
                    {d.id === "veg" && <Leaf className="h-3.5 w-3.5" />}
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 flex gap-2 overflow-x-auto border-t border-espresso-950/8 pt-3 no-scrollbar">
              <button
                type="button"
                onClick={() => selectCat("all")}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition",
                  activeCat === "all"
                    ? "bg-espresso-950 text-cream"
                    : "bg-cream-soft text-espresso-950/70 hover:bg-espresso-950/10",
                )}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => selectCat(c.id)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition",
                    activeCat === c.id
                      ? "bg-espresso-950 text-cream"
                      : "bg-cream-soft text-espresso-950/70 hover:bg-espresso-950/10",
                  )}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- results ---------- */}
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">{activeCategory ? activeCategory.name : "Full menu"}</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-espresso-950 sm:text-3xl">
              {list.length} {list.length === 1 ? "dish" : "dishes"}
              {diet !== "all" && (
                <span className="text-caramel-dark">
                  {" "}
                  · {diet === "veg" ? "vegetarian" : "non-vegetarian"}
                </span>
              )}
            </h2>
          </div>
          {hasFilters && (
            <button type="button" className="btn-ghost !py-2 !text-xs" onClick={clearFilters}>
              <X className="h-4 w-4" /> Clear filters
            </button>
          )}
        </div>

        {list.length === 0 ? (
          <div className="card p-12 text-center">
            <Search className="mx-auto h-10 w-10 text-espresso-950/25" />
            <p className="mt-4 font-display text-xl font-bold text-espresso-950">
              No dishes match those filters
            </p>
            <p className="mt-1.5 text-sm text-espresso-950/55">
              Try another category, clear the search or switch the diet filter.
            </p>
            <button type="button" className="btn-outline mt-5" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p, i) => (
              <DishCard
                key={p.id}
                product={p}
                index={i}
                categoryName={categoryNameOf(p.category)}
                onOpen={setOpenDish}
                onAdd={handleAdd}
              />
            ))}
          </div>
        )}

        {/* ---------- footer note ---------- */}
        <div className="mt-12 rounded-3xl bg-cream-soft p-6 text-center ring-1 ring-espresso-950/8">
          <p className="text-sm font-medium leading-relaxed text-espresso-950/70">
            Prices are editable samples; availability is managed by the hotel in Admin → Menu.
          </p>
          <p className="mt-1.5 text-xs text-espresso-950/45">
            All amounts are shown in Nepalese Rupees (NPR).
          </p>
        </div>
      </div>

      <AnimatePresence>
        {openDish && (
          <DishModal
            product={openDish}
            categoryName={categoryNameOf(openDish.category)}
            onClose={() => setOpenDish(null)}
            onAdd={addFromModal}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
