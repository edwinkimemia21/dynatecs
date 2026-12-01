"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { ShoppingCart, Trash2, Plus, Minus, ShieldCheck, Truck, RefreshCw, ArrowLeft, Package, CreditCard, MapPin, User, Mail, Phone, X } from "lucide-react";
import { useCart } from "./CartContext";
import { getPrice, formatKES } from "@/lib/ppePricing";

type Product = {
  slug: string;
  name: string;
  description: string;
  image: string | null;
  badge?: string | null;
  category: string;
};

type Category = { slug: string; name: string; products: any[] };

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function CheckoutClient({ categories }: { categories: Category[] }) {
  const { cart, removeFromCart, updateQty, setQty } = useCart();
  const [customer, setCustomer] = useState({ name: "", phone: "", email: "", location: "", notes: "" });
  const [step, setStep] = useState<1 | 2>(1);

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
    let text = `Hello Dynatec, I would like to place an order (Checkout):\n\n`;
    cartDetails.forEach((it, idx) => {
      text += `${idx + 1}. ${it.product.name} (${it.product.category}) — ${formatKES(it.price)} x ${it.qty} = ${formatKES(it.subtotal)}\n`;
    });
    text += `\n*Summary:* ${cartCount} items | Subtotal ${formatKES(subtotal)}`;
    if (bulkDiscount > 0) text += ` | Bulk ${bulkDiscount * 100}% (-${formatKES(discountAmount)})`;
    text += ` | Delivery ${delivery === 0 ? "FREE" : formatKES(delivery)} | *Total ${formatKES(total)}*`;
    text += `\n\nCustomer: ${customer.name || "-"}\nPhone: ${customer.phone || "-"}\nEmail: ${customer.email || "-"}\nDelivery: ${customer.location || "-"}`;
    if (customer.notes) text += `\nNotes: ${customer.notes}`;
    text += `\n\nSource: https://dynatecltd.com/checkout`;
    text += `\nPlease confirm availability, KEBS docs and send M-Pesa details.`;
    return text;
  }

  function handleWhatsAppCheckout() {
    if (!customer.name || !customer.phone || !customer.location) {
      toast.error("Please fill name, phone and delivery location");
      setStep(1);
      return;
    }
    if (cartDetails.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    const msg = buildWhatsAppMessage();
    window.open(`https://wa.me/254143293534?text=${encodeURIComponent(msg)}`, "_blank");
  }

  if (cartDetails.length === 0) {
    return (
      <div className="container py-12">
        <nav className="flex text-sm text-slate-500">
          <Link href="/" className="hover:text-brand">Home</Link><span className="mx-2">/</span><span className="font-medium text-steel">Checkout</span>
        </nav>
        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border bg-white p-10 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100"><ShoppingCart className="h-8 w-8 text-slate-400" /></div>
          <h1 className="mt-4 font-heading text-2xl text-steel">Your cart is empty</h1>
          <p className="mt-2 text-sm text-slate-500">Add PPE from the shop to checkout. No account needed — order via WhatsApp in 30 seconds.</p>
          <Link href="/ppe-products" className="mt-6 inline-flex rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">Browse PPE Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50">
      <div className="bg-white border-b">
        <div className="container py-4">
          <nav className="flex text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">Home</Link><span className="mx-2">/</span><Link href="/cart" className="hover:text-brand">Cart</Link><span className="mx-2">/</span><span className="font-medium text-steel">Checkout</span>
          </nav>
        </div>
      </div>

      <div className="container py-8">
        <div className="flex items-center gap-2">
          <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${step === 1 ? "bg-slate-900 text-white" : "bg-emerald-500 text-white"}`}>{step === 1 ? "1" : "✓"}</div>
          <span className={`text-sm font-semibold ${step === 1 ? "text-slate-900" : "text-emerald-700"}`}>Customer details</span>
          <span className="h-px w-12 bg-slate-200" />
          <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${step === 2 ? "bg-slate-900 text-white" : "bg-slate-200 text-slate-500"}`}>2</div>
          <span className={`text-sm font-semibold ${step === 2 ? "text-slate-900" : "text-slate-500"}`}>Review & pay</span>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {step === 1 && (
              <div className="rounded-2xl border bg-white p-6">
                <h2 className="font-semibold text-steel flex items-center gap-2"><User className="h-4 w-4" /> Customer & delivery</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Full name *</label>
                    <input value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} placeholder="John Doe" className="mt-1 w-full rounded-xl border px-3 py-2.5 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Phone (WhatsApp) *</label>
                    <input value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} placeholder="+254 7..." className="mt-1 w-full rounded-xl border px-3 py-2.5 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Email</label>
                    <input value={customer.email} onChange={(e) => setCustomer({ ...customer, email: e.target.value })} placeholder="you@company.com" className="mt-1 w-full rounded-xl border px-3 py-2.5 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Delivery location / site *</label>
                    <div className="relative mt-1">
                      <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input value={customer.location} onChange={(e) => setCustomer({ ...customer, location: e.target.value })} placeholder="Spur Mall, Ruiru or site address" className="w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm" />
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-xs font-semibold text-slate-700">Order notes (optional)</label>
                  <textarea value={customer.notes} onChange={(e) => setCustomer({ ...customer, notes: e.target.value })} placeholder="e.g., Need size 42 for boots, deliver after 2pm..." rows={3} className="mt-1 w-full rounded-xl border px-3 py-2.5 text-sm" />
                </div>
                <button onClick={() => { if (!customer.name || !customer.phone || !customer.location) toast.error("Fill name, phone, location"); else setStep(2); }} className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800">Continue to review →</button>
                <p className="mt-2 text-center text-xs text-slate-500">We’ll confirm on WhatsApp with KEBS docs & M-Pesa Till 123456 before you pay.</p>
              </div>
            )}

            {step === 2 && (
              <div className="rounded-2xl border bg-white p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-steel">Review order</h2>
                  <button onClick={() => setStep(1)} className="text-xs font-medium text-brand hover:underline">← Edit details</button>
                </div>
                <div className="mt-4 space-y-2 rounded-xl border bg-slate-50 p-3 text-sm">
                  <p><span className="font-semibold text-slate-700">Name:</span> {customer.name}</p>
                  <p><span className="font-semibold text-slate-700">Phone:</span> {customer.phone} {customer.email && `• ${customer.email}`}</p>
                  <p><span className="font-semibold text-slate-700">Delivery:</span> {customer.location}</p>
                  {customer.notes && <p><span className="font-semibold text-slate-700">Notes:</span> {customer.notes}</p>}
                </div>
                <div className="mt-6 space-y-3">
                  {cartDetails.map(({ product, qty, price, subtotal }) => (
                    <div key={product.slug} className="flex gap-3 rounded-xl border bg-white p-3">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-slate-50">
                        <Image src={product.image || "/assets/images/meta.jpg"} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-sm font-semibold text-steel">{product.name}</p>
                        <p className="text-xs text-slate-500">{product.category} • {formatKES(price)} ea</p>
                        <div className="mt-1 flex items-center gap-1.5">
                          <button onClick={() => updateQty(product.slug, -1)} className="flex h-6 w-6 items-center justify-center rounded-lg border bg-white"><Minus className="h-3 w-3" /></button>
                          <span className="w-8 text-center text-sm font-medium">{qty}</span>
                          <button onClick={() => updateQty(product.slug, 1)} className="flex h-6 w-6 items-center justify-center rounded-lg border bg-white"><Plus className="h-3 w-3" /></button>
                          <span className="ml-auto text-sm font-semibold text-steel">{formatKES(subtotal)}</span>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(product.slug)} className="h-6 w-6 shrink-0 rounded-full border bg-white p-1 text-slate-400 hover:text-red-600"><X className="h-4 w-4" /></button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl border bg-white p-4 flex gap-3 text-sm">
              <ShieldCheck className="h-5 w-5 text-brand shrink-0" />
              <p className="text-slate-600"><span className="font-semibold text-steel">KEBS certified, batch-tracked</span> — every lot comes with D-mark + EN test report. 7-day swap if size wrong.</p>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <div className="rounded-2xl border bg-white p-6">
                <h3 className="font-semibold text-steel flex items-center gap-2"><Package className="h-4 w-4" /> Order summary</h3>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">Subtotal ({cartCount} items)</span><span className="font-medium text-steel">{formatKES(subtotal)}</span></div>
                  {bulkDiscount > 0 && <div className="flex justify-between text-emerald-700"><span>Bulk {bulkDiscount * 100}%</span><span>-{formatKES(discountAmount)}</span></div>}
                  <div className="flex justify-between"><span className="text-slate-500">Delivery</span><span className="font-medium text-steel">{delivery === 0 ? "FREE" : formatKES(delivery)}</span></div>
                  <p className="text-xs text-slate-500">Nairobi metro 500 • Upcountry from 1,200 • Free over 25k</p>
                  <div className="flex justify-between border-t pt-3 text-base font-bold"><span>Total</span><span>{formatKES(total)}</span></div>
                </div>

                {step === 1 ? (
                  <button onClick={() => { if (!customer.name || !customer.phone || !customer.location) toast.error("Fill required fields"); else setStep(2); }} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800">Review order →</button>
                ) : (
                  <>
                    <button onClick={handleWhatsAppCheckout} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-bold text-white hover:brightness-110">
                      <WhatsAppIcon className="h-5 w-5" /> Checkout on WhatsApp • {formatKES(total)}
                    </button>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <a href="tel:+254143293534" className="inline-flex items-center justify-center gap-1.5 rounded-xl border bg-white py-2.5 text-sm font-semibold hover:bg-slate-50"><Phone className="h-4 w-4" /> Call</a>
                      <button
                        onClick={async () => {
                          if (!customer.name || !customer.phone) { toast.error("Add name & phone"); return; }
                          const summary = cartDetails.map((c) => `${c.product.name} x${c.qty}`).join(", ");
                          const res = await fetch("/api/quotes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: customer.name, phone: customer.phone, email: customer.email || `${customer.phone}@whatsapp.local`, serviceSlug: "safety-solutions", message: `Checkout (${cartCount} items): ${summary}. Total ${formatKES(total)}. Delivery: ${customer.location}.`, source: "/checkout" }) });
                          const j = await res.json().catch(() => null);
                          if (j?.success) toast.success("Quote sent — reply in 4h");
                          else toast.error(j?.message || "Failed");
                        }}
                        className="rounded-xl border bg-white py-2.5 text-sm font-semibold hover:bg-slate-50"
                      >
                        Email quote
                      </button>
                    </div>
                    <p className="mt-2 text-center text-xs text-slate-500">No payment until we confirm on WhatsApp with invoice & M-Pesa.</p>
                  </>
                )}

                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full border bg-slate-50 px-2.5 py-1"><CreditCard className="h-3 w-3" /> M-Pesa / COD</span>
                  <span className="inline-flex items-center gap-1 rounded-full border bg-slate-50 px-2.5 py-1"><Truck className="h-3 w-3" /> 24h dispatch</span>
                  <span className="inline-flex items-center gap-1 rounded-full border bg-slate-50 px-2.5 py-1"><RefreshCw className="h-3 w-3" /> 7-day swap</span>
                </div>
              </div>

              <Link href="/cart" className="flex w-full items-center justify-center gap-2 rounded-xl border bg-white py-3 text-sm font-semibold hover:bg-slate-50">
                <ArrowLeft className="h-4 w-4" /> Back to cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
