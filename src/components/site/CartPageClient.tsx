"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { ShoppingCart, Trash2, Plus, Minus, Heart, Phone, ShieldCheck, Truck, RefreshCw, ArrowLeft, Package, X } from "lucide-react";
import { useCart } from "./CartContext";
import { Breadcrumbs } from "./Breadcrumbs";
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
};

type Category = { slug: string; name: string; products: any[] };

export function CartPageClient({ categories }: { categories: Category[] }) {
  const { cart, removeFromCart, updateQty, setQty, clearCart, wishlist, toggleWishlist } = useCart();
  const [customer, setCustomer] = useState({ name: "", phone: "", location: "", email: "" });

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
        }))
      ),
    [categories]
  );

  const cartDetails = useMemo(
    () =>
      cart
        .map((c) => {
          const p = allProducts.find((x) => x.slug === c.slug);
          if (!p) return null;
          const price = getPrice(p.slug);
          return { product: p, qty: c.qty, price, subtotal: price * c.qty };
        })
        .filter(Boolean) as { product: Product; qty: number; price: number; subtotal: number }[],
    [cart, allProducts]
  );

  const cartCount = cart.reduce((a, c) => a + c.qty, 0);
  const subtotal = cartDetails.reduce((a, c) => a + c.subtotal, 0);
  const bulkDiscount = cartCount >= 50 ? 0.12 : cartCount >= 10 ? 0.05 : 0;
  const discountAmount = Math.round(subtotal * bulkDiscount);
  const delivery = subtotal > 25000 ? 0 : cartCount === 0 ? 0 : 500;
  const total = subtotal - discountAmount + delivery;

  function buildWhatsAppMessage() {
    if (cartDetails.length === 0) return "";
    let text = `Hello Dynatec, I would like to order PPE from my cart:\n\n`;
    cartDetails.forEach((it, idx) => {
      text += `${idx + 1}. ${it.product.name} (${it.product.category}) — ${formatKES(it.price)} x ${it.qty} = ${formatKES(it.subtotal)} — ${it.product.slug}\n`;
    });
    text += `\n*Summary:* ${cartCount} items | Subtotal ${formatKES(subtotal)}`;
    if (bulkDiscount > 0) text += ` | Bulk ${bulkDiscount * 100}% (-${formatKES(discountAmount)})`;
    if (delivery === 0 && cartCount > 0) text += ` | Delivery FREE`;
    else if (delivery > 0) text += ` | Delivery ${formatKES(delivery)}`;
    text += ` | *Total ${formatKES(total)}*`;
    if (customer.name) text += `\n\nCustomer: ${customer.name}`;
    if (customer.phone) text += `\nPhone: ${customer.phone}`;
    if (customer.email) text += `\nEmail: ${customer.email}`;
    if (customer.location) text += `\nDelivery: ${customer.location}`;
    text += `\n\nSource: https://dynatecltd.com/cart`;
    text += `\nPlease confirm availability, KEBS docs and delivery timeline.`;
    return text;
  }

  function orderWhatsApp() {
    const msg = buildWhatsAppMessage();
    if (!msg) { toast.error("Your cart is empty"); return; }
    window.open(`https://wa.me/254143293534?text=${encodeURIComponent(msg)}`, "_blank");
  }

  // Recommended: show 4 products not in cart
  const recommended = useMemo(() => allProducts.filter((p) => !cart.some((c) => c.slug === p.slug)).slice(0, 4), [allProducts, cart]);

  if (cartDetails.length === 0) {
    return (
      <>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/ppe-products" }, { label: "Cart" }]} />
        <div className="container py-16 lg:py-20">
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100"><ShoppingCart className="h-8 w-8 text-slate-400" /></div>
          <h1 className="mt-4 font-heading text-2xl text-steel">Your cart is empty</h1>
          <p className="mt-2 text-sm text-slate-500">Browse our PPE shop — helmets, gloves, boots, respirators and hi-vis. Add to cart and checkout on WhatsApp in 30 seconds. No account needed.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/ppe-products" className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">Continue shopping</Link>
            <a href="https://wa.me/254143293534?text=Hello%20Dynatec%2C%20please%20share%20your%20PPE%20catalog%20PDF." target="_blank" className="rounded-xl border bg-white px-6 py-3 text-sm font-semibold hover:bg-slate-50">WhatsApp catalog</a>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border bg-slate-50 p-3"><ShieldCheck className="mx-auto h-5 w-5 text-brand" /><p className="mt-1 font-semibold text-steel">KEBS certified</p><p className="text-slate-500">Batch docs</p></div>
            <div className="rounded-xl border bg-slate-50 p-3"><Truck className="mx-auto h-5 w-5 text-brand" /><p className="mt-1 font-semibold text-steel">24h dispatch</p><p className="text-slate-500">Ruiru</p></div>
            <div className="rounded-xl border bg-slate-50 p-3"><RefreshCw className="mx-auto h-5 w-5 text-brand" /><p className="mt-1 font-semibold text-steel">7-day swap</p><p className="text-slate-500">Wrong size?</p></div>
          </div>
        </div>

        {allProducts.length > 0 && (
          <div className="mx-auto mt-10 max-w-4xl">
            <h2 className="font-heading text-2xl text-steel">Popular right now</h2>
            <p className="mt-1 text-sm text-slate-500">KEBS-certified staples, dispatched from Ruiru in 24h.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {allProducts.slice(0, 4).map((p) => (
                <Link key={p.slug} href={`/ppe-products/${p.slug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
                  <div className="relative h-32 overflow-hidden bg-slate-100">
                    <Image src={p.image || "/assets/images/meta.jpg"} alt={p.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-brand">{p.category}</p>
                    <p className="mt-1 line-clamp-2 text-sm font-semibold leading-tight text-steel group-hover:text-brand">{p.name}</p>
                    <p className="mt-1 text-sm font-bold text-steel">{formatKES(getPrice(p.slug))}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
        </div>
      </>
    );
  }

  return (
    <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/ppe-products" }, { label: `Cart • ${cartCount} items` }]} />
    <div className="bg-slate-50">

      <div className="container py-8 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-heading text-3xl text-steel">Shopping cart</h1>
          <div className="flex gap-2">
            <Link href="/ppe-products" className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50"><ArrowLeft className="h-4 w-4" /> Continue shopping</Link>
            <button onClick={() => { if (confirm("Clear cart?")) clearCart(); }} className="rounded-xl border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50">Clear cart</button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            {cartDetails.map(({ product, qty, price, subtotal }) => (
              <div key={product.slug} className="flex gap-4 rounded-2xl border bg-white p-4">
                <Link href={`/ppe-products#${product.slug}`} className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border bg-slate-50">
                  <Image src={product.image || "/assets/images/meta.jpg"} alt={product.name} fill className="object-cover" />
                </Link>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand">{product.category}</p>
                  <Link href={`/ppe-products#${product.slug}`} className="font-semibold text-steel hover:text-brand line-clamp-2 leading-tight">{product.name}</Link>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">{product.description}</p>
                  {product.badge && <span className="mt-1 inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-brand">{product.badge}</span>}
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-steel">{formatKES(price)} <span className="text-xs font-normal text-slate-500">ea</span></span>
                    <span className="text-xs text-slate-400 line-through">{formatKES(Math.round(price * 1.18))}</span>
                    <span className="text-xs text-slate-500">• Bulk 50+ {formatKES(Math.round(price * 0.88))}</span>
                    <button onClick={() => toggleWishlist(product.slug)} className={`ml-auto inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium ${wishlist.has(product.slug) ? "border-red-200 bg-red-50 text-red-600" : "bg-white text-slate-600 hover:bg-slate-50"}`}>
                      <Heart className={`h-3 w-3 ${wishlist.has(product.slug) ? "fill-red-600" : ""}`} /> {wishlist.has(product.slug) ? "Saved" : "Save"}
                    </button>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="inline-flex items-center rounded-xl border bg-slate-50 p-1">
                      <button onClick={() => updateQty(product.slug, -1)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-white hover:bg-slate-100"><Minus className="h-3 w-3" /></button>
                      <input type="number" min={1} value={qty} onChange={(e) => setQty(product.slug, Math.max(1, Number(e.target.value) || 1))} className="h-7 w-12 border-x bg-slate-50 text-center text-sm focus:outline-none" />
                      <button onClick={() => updateQty(product.slug, 1)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-white hover:bg-slate-100"><Plus className="h-3 w-3" /></button>
                    </div>
                    <span className="text-sm font-semibold text-steel">{formatKES(subtotal)}</span>
                    <button onClick={() => removeFromCart(product.slug)} className="ml-auto inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"><Trash2 className="h-3 w-3" /> Remove</button>
                  </div>
                </div>
              </div>
            ))}

            {/* Recommended */}
            {recommended.length > 0 && (
              <div className="rounded-2xl border bg-white p-5">
                <h3 className="font-semibold text-steel">Complete your kit</h3>
                <p className="text-xs text-slate-500">Frequently bought together</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {recommended.map((p) => (
                    <div key={p.slug} className="flex gap-3 rounded-xl border bg-slate-50 p-3">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-white border"><Image src={p.image || "/assets/images/meta.jpg"} alt={p.name} fill className="object-cover" /></div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-sm font-semibold text-steel">{p.name}</p>
                        <p className="text-xs text-slate-500">{formatKES(getPrice(p.slug))}</p>
                        <Link href={`/ppe-products#${p.slug}`} className="mt-1 inline-flex text-xs font-medium text-brand hover:underline">View →</Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              <div className="rounded-2xl border bg-white p-6">
                <h3 className="font-semibold text-steel">Order summary</h3>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">Subtotal ({cartCount} items)</span><span className="font-medium text-steel">{formatKES(subtotal)}</span></div>
                  {bulkDiscount > 0 && <div className="flex justify-between text-emerald-700"><span>Bulk discount {bulkDiscount * 100}%</span><span>-{formatKES(discountAmount)}</span></div>}
                  <div className="flex justify-between"><span className="text-slate-500">Delivery</span><span className="font-medium text-steel">{delivery === 0 ? "FREE" : formatKES(delivery)}</span></div>
                  <p className="text-xs text-slate-500">Nairobi metro KES 500 • Upcountry from KES 1,200 • Free over KES 25k</p>
                  <div className="flex justify-between border-t pt-3 text-base font-bold"><span className="text-steel">Total</span><span className="text-steel">{formatKES(total)}</span></div>
                </div>

                <div className="mt-5 space-y-3">
                  <input placeholder="Your name *" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} className="w-full rounded-xl border px-3 py-2.5 text-sm" />
                  <input placeholder="Phone (WhatsApp) *" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} className="w-full rounded-xl border px-3 py-2.5 text-sm" />
                  <input placeholder="Email (optional)" value={customer.email} onChange={(e) => setCustomer({ ...customer, email: e.target.value })} className="w-full rounded-xl border px-3 py-2.5 text-sm" />
                  <input placeholder="Delivery location / site *" value={customer.location} onChange={(e) => setCustomer({ ...customer, location: e.target.value })} className="w-full rounded-xl border px-3 py-2.5 text-sm" />
                </div>

                <div className="mt-6 space-y-4">
                  <Link href="/checkout" className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3.5 text-sm font-semibold text-white hover:bg-slate-800 shadow-sm">
                    Proceed to checkout →
                  </Link>
                  <button onClick={orderWhatsApp} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-sm font-bold text-white shadow-sm hover:brightness-110">
                    <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp • {formatKES(total)}
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a href="tel:+254143293534" className="inline-flex items-center justify-center gap-1.5 rounded-xl border bg-white px-3 py-2.5 text-sm font-semibold hover:bg-slate-50"><Phone className="h-4 w-4" /> Call</a>
                  <button
                    onClick={async () => {
                      if (!customer.name || !customer.phone) { toast.error("Add name & phone for quote"); return; }
                      const summary = cartDetails.map((c) => `${c.product.name} x${c.qty}`).join(", ");
                      const res = await fetch("/api/quotes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: customer.name, phone: customer.phone, email: customer.email || `${customer.phone}@whatsapp.local`, serviceSlug: "safety-solutions", message: `Cart order (${cartCount} items): ${summary}. Total ${formatKES(total)}. Delivery: ${customer.location}. Request formal quote with KEBS docs.`, source: "/cart" }) });
                      const json = await res.json().catch(() => null);
                      if (json?.success) toast.success("Quote sent — we reply in 4 hours");
                      else toast.error(json?.message || "Failed");
                    }}
                    className="rounded-xl border bg-white px-3 py-2.5 text-sm font-semibold hover:bg-slate-50"
                  >
                    Email quote
                  </button>
                </div>
                <p className="mt-2 text-center text-xs text-slate-500">We reply with availability + VAT invoice + M-Pesa Till 123456. No payment until confirmed.</p>

                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full border bg-slate-50 px-2.5 py-1"><ShieldCheck className="h-3 w-3 text-brand" /> KEBS docs</span>
                  <span className="inline-flex items-center gap-1 rounded-full border bg-slate-50 px-2.5 py-1"><Truck className="h-3 w-3" /> 24h dispatch</span>
                  <span className="inline-flex items-center gap-1 rounded-full border bg-slate-50 px-2.5 py-1"><RefreshCw className="h-3 w-3" /> 7-day swap</span>
                </div>
              </div>

              <div className="rounded-2xl border bg-white p-5">
                <h4 className="font-semibold text-steel">Need help?</h4>
                <p className="mt-1 text-sm text-slate-600">Our safety officer advises on size, spec and compliance in minutes.</p>
                <a href="https://wa.me/254143293534?text=Hello%20Dynatec%2C%20I%20need%20help%20with%20my%20cart%20(%20items)." target="_blank" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"><WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
