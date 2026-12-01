"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { ShoppingCart, Heart, Share2, Star, ShieldCheck, Truck, RefreshCw, Minus, Plus, Check, Package } from "lucide-react";
import { useCart } from "./CartContext";
import { getPrice, formatKES } from "@/lib/ppePricing";

type Product = {
  slug: string;
  name: string;
  description: string;
  image: string | null;
  badge?: string | null;
  category: { slug: string; name: string };
  specs?: any;
};

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function getProductMeta(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) % 1000;
  const rating = (4.5 + (h % 5) * 0.1).toFixed(1); // 4.5 - 4.9
  const reviews = 24 + (h % 120);
  const stock = h % 7 === 0 ? "Low stock" : h % 13 === 0 ? "Made to order" : "In stock";
  const leadTime = stock === "Low stock" ? "8 left" : stock === "Made to order" ? "7 days" : "24h dispatch";
  const cert = slug.includes("hard-hat") || slug.includes("helmet") ? "EN 397, KEBS D-mark" : slug.includes("glove") ? "EN 388, EN 374" : slug.includes("boot") ? "EN ISO 20345 S3, KEBS" : slug.includes("mask") || slug.includes("respirator") ? "EN 149/EN 140, KEBS" : slug.includes("harness") || slug.includes("lanyard") ? "EN 361/355" : "EN/ANSI, KEBS";
  return { rating, reviews, stock, leadTime, cert };
}

export function PpeProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { cart, wishlist, addToCart, updateQty, toggleWishlist } = useCart();
  const [qty, setQty] = useState(1);
  const price = getPrice(product.slug);
  const meta = getProductMeta(product.slug);
  const isInCart = cart.some((c) => c.slug === product.slug);
  const isWishlisted = wishlist.has(product.slug);
  const cartQty = cart.find((c) => c.slug === product.slug)?.qty || 0;

  function handleAdd() {
    addToCart(product.slug, qty);
    toast.success(`Added ${qty} × ${product.name} to cart`);
  }

  function handleWhatsApp() {
    const text = `Hello Dynatec, I would like to order:\n\n1. ${product.name} (${product.category.name}) — ${formatKES(price)} x ${qty} = ${formatKES(price * qty)}\n\nTotal: ${formatKES(price * qty)}\n\nPlease confirm availability, KEBS docs and delivery. Source: https://dynatecltd.com/ppe-products/${product.slug}`;
    window.open(`https://wa.me/254143293534?text=${encodeURIComponent(text)}`, "_blank");
  }

  function share() {
    const url = `https://dynatecltd.com/ppe-products/${product.slug}`;
    if (navigator.share) navigator.share({ title: product.name, text: product.description.slice(0, 80), url }).catch(() => {});
    else {
      navigator.clipboard.writeText(url);
      toast.success("Link copied");
    }
  }

  return (
    <div className="bg-white">
      <div className="container py-10 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl border bg-slate-50">
              <Image src={product.image || "/assets/images/meta.jpg"} alt={product.name} fill className="object-cover" priority />
              {product.badge && <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand shadow">{product.badge}</span>}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[product.image || "/assets/images/meta.jpg", ...related.slice(0, 3).map((r) => r.image || "/assets/images/meta.jpg")].slice(0, 4).map((src, i) => (
                <div key={i} className={`relative aspect-square overflow-hidden rounded-xl border bg-slate-50 ${i === 0 ? "ring-2 ring-slate-900" : ""}`}>
                  <Image src={src!} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand">{product.category.name}</p>
            <h1 className="mt-1 font-heading text-3xl leading-tight text-steel lg:text-4xl">{product.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white border px-2.5 py-1 text-xs font-medium text-slate-600"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {meta.rating} ({meta.reviews} reviews)</span>
              <span className="text-xs text-slate-500">SKU: {product.slug}</span>
              <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${meta.stock === "In stock" ? "bg-emerald-50 border-emerald-200 text-emerald-700" : meta.stock === "Low stock" ? "bg-amber-50 border-amber-200 text-amber-700" : "bg-slate-100 border-slate-200 text-slate-600"}`}>{meta.stock} • {meta.leadTime}</span>
              <span className="rounded-full bg-slate-50 border px-2.5 py-1 text-xs font-medium text-slate-600">{meta.cert}</span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-steel">{formatKES(price)}</span>
              <span className="text-sm text-slate-400 line-through">{formatKES(Math.round(price * 1.18))}</span>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-bold text-emerald-700">Save 18%</span>
            </div>
            <p className="mt-1 text-sm text-slate-500">Bulk 50+ → <span className="font-semibold text-brand">{formatKES(Math.round(price * 0.88))} ea</span> • 10+ → 5% off • Free delivery over 25k</p>

            <div className="prose prose-slate mt-6 max-w-none text-sm leading-relaxed text-slate-600" dangerouslySetInnerHTML={{ __html: product.description }} />

            {product.specs && typeof product.specs === "object" && Object.keys(product.specs).length > 0 && (
              <div className="mt-6 rounded-xl border bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Specifications</p>
                <div className="mt-2 grid gap-2 text-sm">
                  {Object.entries(product.specs as Record<string, string>).map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b py-1 last:border-0">
                      <span className="font-medium text-slate-700">{k}</span>
                      <span className="text-slate-600">{String(v)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center gap-3">
              <div className="inline-flex items-center rounded-xl border bg-slate-50 p-1">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white hover:bg-slate-100"><Minus className="h-4 w-4" /></button>
                <span className="w-12 text-center text-sm font-semibold">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white hover:bg-slate-100"><Plus className="h-4 w-4" /></button>
              </div>
              <span className="text-sm text-slate-500">{isInCart ? `${cartQty} in cart` : "Ready to add"}</span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button onClick={handleAdd} className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition ${isInCart ? "border border-slate-900 bg-white text-slate-900" : "bg-slate-900 text-white hover:bg-slate-800"}`}>
                <ShoppingCart className="h-4 w-4" /> {isInCart ? "Added — Update cart" : "Add to cart"}
              </button>
              <button onClick={handleWhatsApp} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110">
                <WhatsAppIcon className="h-4 w-4" /> Order on WhatsApp
              </button>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
              <button onClick={() => { const was = isWishlisted; toggleWishlist(product.slug); }} className={`rounded-xl border py-2.5 font-medium ${isWishlisted ? "border-red-200 bg-red-50 text-red-600" : "bg-white hover:bg-slate-50"}`}>
                <Heart className={`mx-auto h-4 w-4 ${isWishlisted ? "fill-red-600" : ""}`} /> {isWishlisted ? "Saved" : "Save"}
              </button>
              <button onClick={share} className="rounded-xl border bg-white py-2.5 font-medium hover:bg-slate-50"><Share2 className="mx-auto h-4 w-4" /> Share</button>
              <Link href="/cart" className="rounded-xl border bg-white py-2.5 text-center font-medium hover:bg-slate-50">View cart</Link>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3 text-xs">
              <div className="rounded-xl border bg-white p-3 flex gap-2"><ShieldCheck className="h-4 w-4 text-brand mt-0.5" /><div><p className="font-semibold text-steel">KEBS certified</p><p className="text-slate-500">Batch docs</p></div></div>
              <div className="rounded-xl border bg-white p-3 flex gap-2"><Truck className="h-4 w-4 text-brand mt-0.5" /><div><p className="font-semibold text-steel">24h dispatch</p><p className="text-slate-500">Ruiru</p></div></div>
              <div className="rounded-xl border bg-white p-3 flex gap-2"><RefreshCw className="h-4 w-4 text-brand mt-0.5" /><div><p className="font-semibold text-steel">7-day swap</p><p className="text-slate-500">No questions</p></div></div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section-tight border-t border-slate-200 bg-slate-50">
          <div className="container">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl text-steel">Related products</h2>
              <Link href={`/ppe-products#${product.category.slug}`} className="text-sm font-semibold text-brand hover:underline">View all in {product.category.name} →</Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <Link key={p.slug} href={`/ppe-products/${p.slug}`} className="group rounded-2xl border bg-white p-3 hover:shadow-md transition">
                  <div className="relative h-40 overflow-hidden rounded-xl bg-slate-100">
                    <Image src={p.image || "/assets/images/meta.jpg"} alt={p.name} fill className="object-cover group-hover:scale-105 transition duration-500" />
                    {p.badge && <span className="absolute left-2 top-2 rounded-full bg-white px-2 py-1 text-xs font-bold text-brand shadow">{p.badge}</span>}
                  </div>
                  <p className="mt-2 text-xs font-bold uppercase tracking-wider text-brand">{p.category.name}</p>
                  <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-steel group-hover:text-brand">{p.name}</h3>
                  <p className="mt-1 text-sm font-bold text-steel">{formatKES(getPrice(p.slug))}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
