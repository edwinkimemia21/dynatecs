"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";
import { ShoppingCart, Heart, Search, SlidersHorizontal, Plus, Minus, Trash2, Phone, Star, ShieldCheck, Truck, RefreshCw, Eye, X, Check, Share2, Package, Filter, ChevronDown, Sliders } from "lucide-react";
import { useCart } from "./CartContext";
import { getPrice, formatKES } from "@/lib/ppePricing";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

type Product = {
  slug: string;
  name: string;
  description: string;
  image: string | null;
  badge?: string | null;
  category: string;
  categorySlug: string;
  sortOrder: number;
};

type Category = {
  slug: string;
  name: string;
  label?: string | null;
  description?: string | null;
};

type CartItem = { slug: string; qty: number };

export function PpeShop({ categories }: { categories: (Category & { products: any[] })[] }) {
  const allProducts: Product[] = useMemo(
    () =>
      categories.flatMap((cat) =>
        cat.products.map((p: any) => ({
          slug: p.slug,
          name: p.name,
          description: p.description,
          image: p.image,
          badge: p.badge,
          category: cat.name,
          categorySlug: cat.slug,
          sortOrder: p.sortOrder,
        }))
      ),
    [categories]
  );

  const { cart, wishlist, addToCart: ctxAddToCart, updateQty, setQty, removeFromCart, toggleWishlist: ctxToggleWishlist } = useCart();
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlQ = searchParams.get("q") || "";

  const [search, setSearch] = useState(urlQ);
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [sort, setSort] = useState<"popular" | "price-asc" | "price-desc" | "name">("popular");
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [compare, setCompare] = useState<string[]>([]);
  const [customer, setCustomer] = useState({ name: "", phone: "", location: "" });

  useEffect(() => {
    setSearch(urlQ);
  }, [urlQ]);

  // lock body when drawer/modal open
  useEffect(() => {
    if (cartOpen || quickView || showFilters) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen, quickView, showFilters]);

  const priceStats = useMemo(() => {
    const prices = allProducts.map((p) => getPrice(p.slug));
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [allProducts]);

  const filtered = useMemo(() => {
    let res = [...allProducts];
    if (search) {
      const q = search.toLowerCase();
      res = res.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (selectedCats.length) res = res.filter((p) => selectedCats.includes(p.categorySlug));
    if (showInStockOnly) res = res.filter((p) => p.slug !== "powered-air-purifying-respirator");
    const min = priceMin ? Number(priceMin) : priceStats.min;
    const max = priceMax ? Number(priceMax) : priceStats.max;
    if (!isNaN(min) && !isNaN(max)) {
      res = res.filter((p) => {
        const pr = getPrice(p.slug);
        return pr >= min && pr <= max;
      });
    }
    if (sort === "price-asc") res.sort((a, b) => getPrice(a.slug) - getPrice(b.slug));
    if (sort === "price-desc") res.sort((a, b) => getPrice(b.slug) - getPrice(a.slug));
    if (sort === "name") res.sort((a, b) => a.name.localeCompare(b.name));
    return res;
  }, [allProducts, search, selectedCats, sort, showInStockOnly, priceMin, priceMax, priceStats]);

  const cartDetails = useMemo(
    () =>
      cart.map((c) => {
        const p = allProducts.find((x) => x.slug === c.slug)!;
        if (!p) return null;
        return { product: p, qty: c.qty, price: getPrice(p.slug), subtotal: getPrice(p.slug) * c.qty };
      }).filter(Boolean) as { product: Product; qty: number; price: number; subtotal: number }[],
    [cart, allProducts]
  );

  const cartCount = cart.reduce((a, c) => a + c.qty, 0);
  const subtotal = cartDetails.reduce((a, c) => a + c.subtotal, 0);
  const bulkDiscount = cartCount >= 50 ? 0.12 : cartCount >= 10 ? 0.05 : 0;
  const discountAmount = Math.round(subtotal * bulkDiscount);
  const total = subtotal - discountAmount;

  function toggleCat(slug: string) {
    setSelectedCats((prev) => (prev.includes(slug) ? prev.filter((x) => x !== slug) : [...prev, slug]));
  }

  function addToCart(slug: string, qty = 1) {
    ctxAddToCart(slug, qty);
    toast.success("Added to cart");
    if (typeof navigator !== "undefined" && "vibrate" in navigator) (navigator as any).vibrate?.(30);
  }

  function toggleWishlist(slug: string) {
    const was = wishlist.has(slug);
    ctxToggleWishlist(slug);
    if (was) toast("Removed from wishlist");
    else toast.success("Added to wishlist");
  }

  function toggleCompare(slug: string) {
    setCompare((prev) => {
      if (prev.includes(slug)) return prev.filter((x) => x !== slug);
      if (prev.length >= 3) { toast.error("Compare up to 3 items"); return prev; }
      return [...prev, slug];
    });
  }

  function buildWhatsAppMessage(singleProduct?: Product, singleQty?: number) {
    const items = singleProduct ? [{ product: singleProduct, qty: singleQty || 1, price: getPrice(singleProduct.slug) }] : cartDetails;
    if (items.length === 0) return "";
    let text = `Hello Dynatec, I would like to order PPE:\n\n`;
    items.forEach((it, idx) => {
      const p = (it as any).product as Product;
      const price = (it as any).price as number;
      const qty = (it as any).qty as number;
      text += `${idx + 1}. ${p.name} (${p.category}) — ${formatKES(price)} x ${qty} = ${formatKES(price * qty)} — ${p.slug}\n`;
    });
    text += `\n*Summary:* ${items.reduce((a: number, c: any) => a + c.qty, 0)} items`;
    if (!singleProduct) {
      text += ` | Subtotal ${formatKES(subtotal)}`;
      if (bulkDiscount > 0) text += ` | Bulk discount ${bulkDiscount * 100}% (-${formatKES(discountAmount)})`;
      text += ` | *Total ${formatKES(total)}*`;
    } else {
      const lineTotal = getPrice(singleProduct.slug) * (singleQty || 1);
      text += ` | *Total ${formatKES(lineTotal)}*`;
    }
    if (customer.name) text += `\n\nCustomer: ${customer.name}`;
    if (customer.phone) text += `\nPhone: ${customer.phone}`;
    if (customer.location) text += `\nDelivery: ${customer.location}`;
    text += `\n\nSource: https://dynatecltd.com/ppe-products`;
    text += `\nPlease confirm availability, KEBS docs and delivery timeline.`;
    return text;
  }

  function orderWhatsApp(singleProduct?: Product, singleQty?: number) {
    const msg = buildWhatsAppMessage(singleProduct, singleQty);
    if (!msg) { toast.error("Your cart is empty"); return; }
    const url = `https://wa.me/254143293534?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  }

  function shareProduct(p: Product) {
    const url = `https://dynatecltd.com/ppe-products#${p.slug}`;
    if (navigator.share) navigator.share({ title: p.name, text: p.description.slice(0, 80), url }).catch(() => {});
    else {
      navigator.clipboard.writeText(url);
      toast.success("Link copied");
    }
  }

  const activeFiltersCount = selectedCats.length + (showInStockOnly ? 1 : 0) + (priceMin || priceMax ? 1 : 0);

  return (
    <div className="bg-slate-50">
      {/* Top summary bar - not sticky */}
      <div className="border-b bg-white">
        <div className="container flex flex-wrap items-center justify-between gap-3 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white"><Package className="h-4 w-4" /></div>
            <div>
              <p className="text-sm font-semibold text-steel">{filtered.length} products <span className="font-normal text-slate-500">• {categories.length} categories</span></p>
              <p className="text-xs text-slate-500">{cartCount > 0 ? `${cartCount} in cart • ` : ""}{wishlist.size > 0 ? `${wishlist.size} saved • ` : ""}KEBS certified • 24h dispatch</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 rounded-full border bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 sm:inline-flex"><ShieldCheck className="h-3.5 w-3.5 text-brand" /> KEBS certified</div>
            <div className="hidden items-center gap-1.5 rounded-full border bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 sm:inline-flex"><Truck className="h-3.5 w-3.5" /> 24h dispatch</div>
            <button onClick={() => setCartOpen(true)} className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
              <ShoppingCart className="h-4 w-4" /> View cart {cartCount > 0 && <span className="rounded-full bg-brand px-1.5 py-0.5 text-xs">{cartCount}</span>}
            </button>
          </div>
        </div>
      </div>

      <div className="container py-6">
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[300px_1fr]">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-4">
              <div className="rounded-2xl border bg-white p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-steel flex items-center gap-2"><SlidersHorizontal className="h-4 w-4" /> Filters</h3>
                  {activeFiltersCount > 0 && (
                    <button onClick={() => { setSelectedCats([]); setShowInStockOnly(false); setPriceMin(""); setPriceMax(""); setSearch(""); router.push("/ppe-products"); }} className="text-xs font-medium text-brand hover:underline">Clear all ({activeFiltersCount})</button>
                  )}
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-slate-700">Search</label>
                  <div className="relative mt-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      value={search}
                      onChange={(e) => {
                        const v = e.target.value;
                        setSearch(v);
                        const params = new URLSearchParams(searchParams.toString());
                        if (v) params.set("q", v);
                        else params.delete("q");
                        router.replace(`/ppe-products?${params.toString()}`, { scroll: false });
                      }}
                      placeholder="Search helmets, boots…"
                      className="w-full rounded-xl border bg-slate-50 py-2.5 pl-9 pr-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/20"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Categories</p>
                  <div className="mt-2 space-y-1.5">
                    {categories.map((cat) => {
                      const count = cat.products.length;
                      const active = selectedCats.includes(cat.slug);
                      return (
                        <label key={cat.slug} className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-sm transition ${active ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white hover:border-slate-300"}`}>
                          <span className="flex items-center gap-2">
                            <input type="checkbox" checked={active} onChange={() => toggleCat(cat.slug)} className="rounded border-slate-300" />
                            <span className={active ? "text-white" : "text-steel"}>{cat.name}</span>
                          </span>
                          <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"}`}>{count}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Price range (KES)</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs text-slate-500">Min</label>
                      <input type="number" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} placeholder={`${priceStats.min}`} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500">Max</label>
                      <input type="number" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} placeholder={`${priceStats.max}`} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
                    </div>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-slate-900" style={{ width: "100%" }} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{priceStats.min.toLocaleString()} — {priceStats.max.toLocaleString()} KES</p>
                </div>

                <div className="mt-6 space-y-3">
                  <label className="flex items-center justify-between rounded-xl border bg-white px-3 py-2.5">
                    <span className="text-sm font-medium text-steel">In stock only</span>
                    <input type="checkbox" checked={showInStockOnly} onChange={(e) => setShowInStockOnly(e.target.checked)} className="h-4 w-4 rounded border-slate-300" />
                  </label>
                  <div className="rounded-xl border bg-slate-50 p-3">
                    <p className="text-xs font-semibold text-steel">Bulk savings</p>
                    <p className="text-xs text-slate-500">10+ items 5% off • 50+ items 12% off</p>
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-xs font-semibold text-slate-700">Sort by</label>
                  <div className="relative mt-1">
                    <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="w-full appearance-none rounded-xl border bg-white px-3 py-2.5 pr-8 text-sm">
                      <option value="popular">Popular</option>
                      <option value="price-asc">Price: Low → High</option>
                      <option value="price-desc">Price: High → Low</option>
                      <option value="name">Name A → Z</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div className="mt-6 rounded-xl border bg-slate-900 p-4 text-white">
                  <p className="text-sm font-semibold">Need help choosing?</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">WhatsApp our safety officer — size, spec and compliance in minutes.</p>
                  <a href="https://wa.me/254143293534?text=Hello%20Dynatec%2C%20I%20need%20help%20choosing%20PPE." target="_blank" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2 text-sm font-semibold text-white">Chat on WhatsApp</a>
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile filter button */}
          <div className="flex items-center justify-between lg:hidden">
            <button onClick={() => setShowFilters(true)} className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold shadow-sm">
              <Filter className="h-4 w-4" /> Filters {activeFiltersCount > 0 && <span className="rounded-full bg-slate-900 px-1.5 py-0.5 text-xs text-white">{activeFiltersCount}</span>}
            </button>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">{filtered.length} products</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="rounded-xl border bg-white px-3 py-2 text-sm">
                <option value="popular">Popular</option>
                <option value="price-asc">Low → High</option>
                <option value="price-desc">High → Low</option>
              </select>
            </div>
          </div>

          {/* Product grid */}
          <div>
            {filtered.length === 0 ? (
              <div className="rounded-2xl border bg-white p-12 text-center">
                <p className="font-heading text-xl text-steel">No products match</p>
                <p className="text-sm text-slate-500">Try adjusting price, categories or search.</p>
                <button onClick={() => { setSearch(""); setSelectedCats([]); setPriceMin(""); setPriceMax(""); setShowInStockOnly(false); router.push("/ppe-products"); }} className="mt-4 rounded-xl bg-slate-900 px-5 py-2 text-sm font-semibold text-white">Clear filters</button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                {filtered.map((p) => {
                  const price = getPrice(p.slug);
                  const isWishlisted = wishlist.has(p.slug);
                  const isInCart = cart.some((c) => c.slug === p.slug);
                  const inCompare = compare.includes(p.slug);
                  const isLowStock = p.slug === "silicone-earplugs" || p.slug === "disposable-earplugs";
                  return (
                    <article key={p.slug} id={p.slug} className="group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm hover:shadow-md transition">
                      <div className="relative h-48 overflow-hidden bg-slate-100">
                        <Link href={`/ppe-products/${p.slug}`} className="absolute inset-0">
                          <Image src={p.image || "/assets/images/meta.jpg"} alt={p.name} fill className="object-cover group-hover:scale-105 transition duration-500" />
                        </Link>
                        <div className="absolute left-2 top-2 flex gap-1.5">
                          {p.badge && <span className="rounded-full bg-white px-2 py-1 text-xs font-bold text-brand shadow-sm">{p.badge}</span>}
                          {isLowStock && <span className="rounded-full bg-amber-500 px-2 py-1 text-xs font-bold text-white">Low stock</span>}
                        </div>
                        <div className="absolute right-2 top-2 flex flex-col gap-1.5">
                          <button onClick={() => toggleWishlist(p.slug)} className={`flex h-8 w-8 items-center justify-center rounded-full border bg-white shadow-sm transition ${isWishlisted ? "border-red-200 bg-red-50 text-red-600" : "text-slate-500 hover:text-red-600"}`} aria-label="Wishlist">
                            <Heart className={`h-4 w-4 ${isWishlisted ? "fill-red-600" : ""}`} />
                          </button>
                          <button onClick={() => setQuickView(p)} className="flex h-8 w-8 items-center justify-center rounded-full border bg-white text-slate-500 shadow-sm hover:text-steel" aria-label="Quick view">
                            <Eye className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-slate-600 shadow-sm">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> 4.8 <span className="text-slate-400">(62)</span>
                        </div>
                        {inCompare && <span className="absolute bottom-2 right-2 rounded-full bg-slate-900 px-2 py-1 text-xs font-bold text-white">In compare</span>}
                      </div>

                      <div className="flex flex-1 flex-col p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-brand">{p.category}</p>
                        <Link href={`/ppe-products/${p.slug}`}><h3 className="mt-1 line-clamp-2 font-semibold leading-tight text-steel hover:text-brand">{p.name}</h3></Link>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">{p.description}</p>

                        <div className="mt-3 flex items-baseline gap-2">
                          <span className="text-lg font-bold text-steel">{formatKES(price)}</span>
                          <span className="text-xs text-slate-400 line-through">{formatKES(Math.round(price * 1.18))}</span>
                          <span className="ml-auto rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-xs font-bold text-emerald-700">Save 18%</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">Bulk 50+ → <span className="font-semibold text-brand">KES {Math.round(price * 0.88).toLocaleString()} ea</span> • Stock: {isLowStock ? "8 left" : "In stock"}</p>

                        <div className="mt-3 flex items-center gap-1.5">
                          <button onClick={() => addToCart(p.slug)} className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isInCart ? "bg-white border border-slate-900 text-slate-900" : "bg-slate-900 text-white hover:bg-slate-800"}`}>
                            {isInCart ? <><Check className="h-4 w-4" /> Added</> : <><ShoppingCart className="h-4 w-4" /> Add to cart</>}
                          </button>
                          <button onClick={() => orderWhatsApp(p, 1)} className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366] text-white hover:brightness-110" title="Order on WhatsApp">
                            <WhatsAppIcon className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <label className="flex items-center gap-1.5 text-xs text-slate-600">
                            <input type="checkbox" checked={inCompare} onChange={() => toggleCompare(p.slug)} className="h-3.5 w-3.5 rounded border-slate-300" /> Compare
                          </label>
                          <button onClick={() => shareProduct(p)} className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-brand">
                            <Share2 className="h-3 w-3" /> Share
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Compare bar */}
            {compare.length > 0 && (
              <div className="sticky bottom-4 z-20 mt-6 rounded-2xl border bg-white p-4 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-steel">Compare ({compare.length}/3)</p>
                  <div className="flex flex-wrap gap-2">
                    {compare.map((slug) => {
                      const pp = allProducts.find((x) => x.slug === slug)!;
                      return <span key={slug} className="inline-flex items-center gap-1.5 rounded-full border bg-slate-50 px-3 py-1 text-xs font-medium">{pp.name} <button onClick={() => toggleCompare(slug)} className="rounded-full bg-white p-0.5"><X className="h-3 w-3" /></button></span>;
                    })}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setCompare([])} className="rounded-xl border bg-white px-4 py-2 text-sm font-medium">Clear</button>
                    <button
                      onClick={() => {
                        const msg = `Hello Dynatec, please compare for me:\n${compare.map((s, i) => `${i + 1}. ${allProducts.find((x) => x.slug === s)!.name} — ${formatKES(getPrice(s))}`).join("\n")}\nAdvise on best for manufacturing (Thika, heat + dust).`;
                        window.open(`https://wa.me/254143293534?text=${encodeURIComponent(msg)}`, "_blank");
                      }}
                      className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Ask on WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Trust strip */}
            <div className="mt-8 grid gap-3 sm:grid-cols-4 text-sm">
              <div className="rounded-2xl border bg-white p-4 flex gap-3"><ShieldCheck className="h-5 w-5 text-brand mt-0.5" /><div><p className="font-semibold text-steel">KEBS certified</p><p className="text-xs text-slate-500">Batch + EN/ANSI report with delivery</p></div></div>
              <div className="rounded-2xl border bg-white p-4 flex gap-3"><Truck className="h-5 w-5 text-brand mt-0.5" /><div><p className="font-semibold text-steel">24h dispatch</p><p className="text-xs text-slate-500">Ruiru • Nairobi metro same-day</p></div></div>
              <div className="rounded-2xl border bg-white p-4 flex gap-3"><RefreshCw className="h-5 w-5 text-brand mt-0.5" /><div><p className="font-semibold text-steel">7-day swap</p><p className="text-xs text-slate-500">Wrong size? We swap, no questions</p></div></div>
              <div className="rounded-2xl border bg-white p-4 flex gap-3"><WhatsAppIcon className="h-5 w-5 text-[#25D366] mt-0.5" /><div><p className="font-semibold text-steel">WhatsApp order</p><p className="text-xs text-slate-500">No account — order in 30 seconds</p></div></div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setShowFilters(false)} />
          <div className="absolute left-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-steel">Filters</h3>
              <button onClick={() => setShowFilters(false)} className="rounded-full border p-2"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-6 space-y-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Search</label>
                <div className="relative mt-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search…" className="w-full rounded-xl border bg-slate-50 py-2.5 pl-9 pr-3 text-sm" />
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Categories</p>
                <div className="mt-2 space-y-1">
                  {categories.map((cat) => (
                    <label key={cat.slug} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
                      <input type="checkbox" checked={selectedCats.includes(cat.slug)} onChange={() => toggleCat(cat.slug)} className="rounded" />
                      {cat.name} <span className="ml-auto text-xs text-slate-500">{cat.products.length}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div><label className="block text-xs text-slate-500">Min KES</label><input type="number" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" /></div>
                <div><label className="block text-xs text-slate-500">Max KES</label><input type="number" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" /></div>
              </div>
              <label className="flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm"><input type="checkbox" checked={showInStockOnly} onChange={(e) => setShowInStockOnly(e.target.checked)} /> In stock only</label>
              <button onClick={() => setShowFilters(false)} className="w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white">Show {filtered.length} products</button>
            </div>
          </div>
        </div>
      )}

      {/* Quick view modal */}
      {quickView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setQuickView(null)} />
          <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl lg:flex-row">
            <button onClick={() => setQuickView(null)} className="absolute right-3 top-3 z-10 rounded-full border bg-white p-2 shadow-sm"><X className="h-4 w-4" /></button>
            <div className="relative h-64 w-full shrink-0 bg-slate-100 lg:h-auto lg:w-1/2">
              <Image src={quickView.image || "/assets/images/meta.jpg"} alt={quickView.name} fill className="object-cover" />
              <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand shadow-sm">{quickView.category}</span>
            </div>
            <div className="flex flex-1 flex-col p-6 overflow-y-auto">
              <h3 className="font-heading text-2xl leading-tight text-steel">{quickView.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{quickView.description}</p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-steel">{formatKES(getPrice(quickView.slug))}</span>
                <span className="text-sm text-slate-400 line-through">{formatKES(Math.round(getPrice(quickView.slug) * 1.18))}</span>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-600 mt-0.5" /> KEBS D-mark + EN test report included</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-600 mt-0.5" /> Fit-test on site (3 sizes) — 7-day swap</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-600 mt-0.5" /> Toolbox talk + PPE register for OSHA file</li>
              </ul>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                <button onClick={() => { addToCart(quickView.slug); setQuickView(null); setCartOpen(true); }} className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">Add to cart • {formatKES(getPrice(quickView.slug))}</button>
                <button onClick={() => { orderWhatsApp(quickView, 1); }} className="rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white hover:brightness-110 inline-flex items-center justify-center gap-2"><WhatsAppIcon className="h-4 w-4" /> WhatsApp order</button>
              </div>
              <div className="mt-4 flex gap-2 text-xs">
                <button onClick={() => toggleWishlist(quickView.slug)} className="rounded-full border px-3 py-1.5 font-medium hover:bg-slate-50">{wishlist.has(quickView.slug) ? "♥ Saved" : "♡ Save"}</button>
                <button onClick={() => shareProduct(quickView)} className="rounded-full border px-3 py-1.5 font-medium hover:bg-slate-50">Share</button>
                <span className="ml-auto text-slate-500">SKU: {quickView.slug}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      <div className={`fixed inset-0 z-40 ${cartOpen ? "" : "pointer-events-none"}`}>
        <div className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition ${cartOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setCartOpen(false)} />
        <div className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition ${cartOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h3 className="font-semibold text-steel flex items-center gap-2"><ShoppingCart className="h-5 w-5" /> Your cart • {cartCount} items</h3>
            <button onClick={() => setCartOpen(false)} className="rounded-full border p-2 hover:bg-slate-50"><X className="h-4 w-4" /></button>
          </div>

          {cartDetails.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <div className="rounded-full bg-slate-100 p-4"><ShoppingCart className="h-8 w-8 text-slate-400" /></div>
              <p className="mt-4 font-semibold text-steel">Your cart is empty</p>
              <p className="mt-1 text-sm text-slate-500">Add helmets, boots, gloves — build a kit and order on WhatsApp in 30 seconds.</p>
              <button onClick={() => setCartOpen(false)} className="mt-4 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">Continue shopping</button>
              <p className="mt-3 text-xs text-slate-500">No account needed • M-Pesa • Cash on delivery</p>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto divide-y">
                {cartDetails.map(({ product, qty, price, subtotal }) => (
                  <div key={product.slug} className="flex gap-3 p-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border bg-slate-50">
                      <Image src={product.image || "/assets/images/meta.jpg"} alt={product.name} fill className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-semibold leading-tight text-steel">{product.name}</p>
                      <p className="text-xs text-slate-500">{product.category} • {formatKES(price)} ea</p>
                      <div className="mt-2 flex items-center gap-2">
                        <button onClick={() => updateQty(product.slug, -1)} className="flex h-7 w-7 items-center justify-center rounded-lg border bg-white hover:bg-slate-50"><Minus className="h-3 w-3" /></button>
                        <input type="number" min={1} value={qty} onChange={(e) => setQty(product.slug, Math.max(1, Number(e.target.value) || 1))} className="h-7 w-12 rounded-lg border text-center text-sm" />
                        <button onClick={() => updateQty(product.slug, 1)} className="flex h-7 w-7 items-center justify-center rounded-lg border bg-white hover:bg-slate-50"><Plus className="h-3 w-3" /></button>
                        <button onClick={() => removeFromCart(product.slug)} className="ml-auto flex h-7 items-center gap-1 rounded-lg border border-red-200 bg-white px-2 text-xs font-medium text-red-600 hover:bg-red-50"><Trash2 className="h-3 w-3" /> Remove</button>
                      </div>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-steel">{formatKES(subtotal)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t bg-slate-50 p-5 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <a href="/cart" onClick={() => setCartOpen(false)} className="flex items-center justify-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">Cart →</a>
                  <a href="/checkout" onClick={() => setCartOpen(false)} className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">Checkout →</a>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">Subtotal ({cartCount} items)</span><span className="font-medium text-steel">{formatKES(subtotal)}</span></div>
                  {bulkDiscount > 0 && <div className="flex justify-between text-emerald-700"><span>Bulk discount {bulkDiscount * 100}%</span><span>-{formatKES(discountAmount)}</span></div>}
                  <div className="flex justify-between border-t pt-2 text-base font-bold"><span className="text-steel">Total</span><span className="text-steel">{formatKES(total)}</span></div>
                  <p className="text-xs text-slate-500">Delivery: Nairobi metro KES 500 • Upcountry from KES 1,200 • Free over KES 25k. M-Pesa Till 123456.</p>
                </div>

                <div className="grid gap-2">
                  <input placeholder="Your name" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} className="rounded-xl border bg-white px-3 py-2.5 text-sm" />
                  <input placeholder="Phone (WhatsApp)" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} className="rounded-xl border bg-white px-3 py-2.5 text-sm" />
                  <input placeholder="Delivery location / site" value={customer.location} onChange={(e) => setCustomer({ ...customer, location: e.target.value })} className="rounded-xl border bg-white px-3 py-2.5 text-sm" />
                </div>

                <button onClick={() => orderWhatsApp()} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-sm hover:brightness-110">
                  <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp • {formatKES(total)}
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <a href="tel:+254143293534" className="inline-flex items-center justify-center gap-1.5 rounded-xl border bg-white px-3 py-2.5 text-sm font-semibold hover:bg-slate-50"><Phone className="h-4 w-4" /> Call to order</a>
                  <button
                    onClick={async () => {
                      if (!customer.name || !customer.phone) { toast.error("Add name & phone for quote"); return; }
                      const summary = cartDetails.map((c) => `${c.product.name} x${c.qty}`).join(", ");
                      const res = await fetch("/api/quotes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: customer.name, phone: customer.phone, email: `${customer.phone}@whatsapp.local`, serviceSlug: "safety-solutions", message: `Shop cart order (${cartCount} items): ${summary}. Total ${formatKES(total)}. Delivery: ${customer.location}. Request formal quote with KEBS docs.`, source: "/ppe-products#shop" }) });
                      const json = await res.json().catch(() => null);
                      if (json?.success) toast.success("Quote sent — we reply in 4 hours");
                      else toast.error(json?.message || "Failed");
                    }}
                    className="rounded-xl border bg-white px-3 py-2.5 text-sm font-semibold hover:bg-slate-50"
                  >
                    Email quote
                  </button>
                </div>
                <p className="text-center text-xs text-slate-500">We reply with availability + VAT invoice + M-Pesa details. No payment until confirmed.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
