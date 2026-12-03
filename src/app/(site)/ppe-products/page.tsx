import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { getPpeCatalog } from "@/lib/data";
import { PpeShop } from "@/components/site/PpeShop";
import { PpeBundleBuilder } from "@/components/site/PpeBundleBuilder";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "PPE Workers Actually Wear — KEBS Certified, 24h Dispatch | Dynatec",
  description:
    "32 certified products, fit-tested on your site, 7-day swap, bulk crews from KES 8,200/kit. Order on WhatsApp in 30 seconds — dispatched from Ruiru in 24h.",
  path: "/ppe-products",
});

export default async function PpePage() {
  const categories = await getPpeCatalog();
  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "PPE Shop", item: "https://dynatecltd.com/ppe-products" },
  ]);
  const hasData = categories.length > 0;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "PPE Shop" }]} />

      {/* Hero - shop focused */}
      <section className="section-tight border-b border-slate-200 bg-white">
        <div className="container">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="eyebrow">PPE that stays on • No Kariokor gamble • WhatsApp ordering</p>
              <h1 className="font-heading text-4xl leading-tight text-steel sm:text-5xl">PPE your team will still be wearing at 2pm.</h1>
              <p className="text-slate-600 mt-4 leading-relaxed">Comfort-fit, KEBS-certified, batch-documented — add to cart and check out on WhatsApp in 30 seconds. We confirm stock, attach your OSHA docs and dispatch from Ruiru in 24h. Crews of 50+ from <span className="font-bold text-steel">KES 8,200 / kit</span>, fit-tested free on your site.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#shop" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800">Shop now ↓</a>
                <a href="https://wa.me/254143293534?text=Hello%20Dynatec%2C%20please%20share%20your%20PPE%20catalog%20PDF%20and%20bulk%20price%20list." target="_blank" className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:brightness-110">WhatsApp catalog</a>
                <a href="tel:+254143293534" className="inline-flex items-center gap-2 rounded-xl border bg-white px-5 py-3 text-sm font-semibold hover:bg-slate-50">Call +254 143 293 534</a>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5 rounded-full border bg-slate-50 px-3 py-1"><span className="h-2 w-2 rounded-full bg-emerald-500" /> M-Pesa Till: 123456</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border bg-slate-50 px-3 py-1">COD available</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border bg-slate-50 px-3 py-1">KEBS certified</span>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <div className="relative h-[280px] overflow-hidden rounded-xl sm:h-[340px]">
                <Image src="/assets/images/stocking.png" alt="PPE assortment" fill className="object-cover" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl border bg-white p-2.5"><p className="font-bold text-steel">32</p><p className="text-slate-500">Products</p></div>
                <div className="rounded-xl border bg-white p-2.5"><p className="font-bold text-steel">24h</p><p className="text-slate-500">Dispatch</p></div>
                <div className="rounded-xl border bg-white p-2.5"><p className="font-bold text-steel">7-day</p><p className="text-slate-500">Swap</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!hasData && (
        <section className="section-tight bg-slate-50">
          <div className="container text-center">
            <p className="text-slate-600">Shop is updating. WhatsApp us on <a href="https://wa.me/254143293534" className="text-brand font-semibold">+254 143 293 534</a> or <Link href="/quote" className="text-brand font-semibold">request a quote</Link>.</p>
          </div>
        </section>
      )}

      {hasData && (
        <section id="shop">
          <Suspense fallback={<div className="container py-8 text-center text-sm text-slate-500">Loading shop…</div>}>
            <PpeShop categories={JSON.parse(JSON.stringify(categories))} />
          </Suspense>
        </section>
      )}

      {hasData && (
        <section id="bundle" className="section-tight border-t border-slate-200 bg-white">
          <div className="container">
            <div className="mb-6 text-center">
              <h2 className="font-heading text-2xl text-steel">Still want a bundle quote?</h2>
              <p className="text-sm text-slate-500">Tick items below — we reply with bulk price + docs in 4 hours. Or use the shop cart above for instant WhatsApp order.</p>
            </div>
            <PpeBundleBuilder
              products={categories.flatMap((cat: any) =>
                cat.products.map((p: any) => ({ slug: p.slug, name: p.name, category: cat.name, image: p.image, badge: p.badge }))
              )}
            />
          </div>
        </section>
      )}

      <section className="section border-t border-slate-200 bg-slate-50">
        <div className="container">
          <div className="section-head mx-auto max-w-3xl text-center">
            <p className="eyebrow">Why buy from Dynatec</p>
            <h2 className="font-heading text-2xl leading-tight text-steel sm:text-3xl">Why Kenyan safety officers buy PPE from Dynatec — not Kariokor.</h2>
            <p className="mt-2 text-sm text-slate-500">32 products • 8 categories • 180 crews kitted • 12 → 0 OSHA observations (Kwale, 6 months) • 4.5/5 (100+ reviews)</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border bg-white p-5">
              <h3 className="font-semibold text-steel">KEBS D-Mark + Batch Docs</h3>
              <p className="text-sm text-slate-600 leading-relaxed mt-1">Every lot: KEBS D-mark + EN test report — EN 397 helmets, EN 388/374 gloves, EN ISO 20345 S3 boots, EN 149 masks. Docs stapled to delivery note for your DOSHS file. Pass first time.</p>
              <p className="mt-2 text-xs font-semibold text-brand">Batch-tracked • Not Kariokor sticker</p>
            </div>
            <div className="rounded-2xl border bg-white p-5">
              <h3 className="font-semibold text-steel">3 Sizes, Fit-Tested on Site</h3>
              <p className="text-sm text-slate-600 leading-relaxed mt-1">We bring S/M/L for helmets, 38–48 for boots, 7–11 for gloves. Workers try, we kit. Thika sized 30 workers in 45 min. 70% fewer blisters.</p>
              <p className="mt-2 text-xs font-semibold text-emerald-700">7-day swap • No questions • 3-month stitching warranty</p>
            </div>
            <div className="rounded-2xl border bg-white p-5">
              <h3 className="font-semibold text-steel">Toolbox Talk in Swahili/Sheng</h3>
              <p className="text-sm text-slate-600 leading-relaxed mt-1">15-min talk + A1 inspection poster + PPE register + fit log for OSHA file. Workers actually keep PPE on — 30% non-wear → 0 at Kwale.</p>
              <p className="mt-2 text-xs font-semibold text-brand">Training included with every bulk kit (50+)</p>
            </div>
            <div className="rounded-2xl border bg-white p-5">
              <h3 className="font-semibold text-steel">24h Dispatch from Ruiru</h3>
              <p className="text-sm text-slate-600 leading-relaxed mt-1">Spur Mall warehouse, 30 min from Nairobi CBD. Nairobi metro 24h, Thika/Athi 24–48h, Mombasa/Kisumu/Nakuru 48–72h. Real-time stock on WhatsApp.</p>
              <p className="mt-2 text-xs font-semibold text-slate-600">8 left? We tell you before you pay.</p>
            </div>
            <div className="rounded-2xl border bg-white p-5">
              <h3 className="font-semibold text-steel">M-Pesa Till + COD + Bulk Price</h3>
              <p className="text-sm text-slate-600 leading-relaxed mt-1"><strong>M-Pesa Till 123456</strong> + COD (Nairobi metro). Starter kit KES 9,500 → bulk 50+ KES 8,200/kit (−14%). 10+ = 5% off. Free delivery &gt;KES 25k.</p>
              <p className="mt-2 text-xs font-semibold text-brand">No account • WhatsApp checkout in 30s</p>
            </div>
            <div className="rounded-2xl border bg-white p-5">
              <h3 className="font-semibold text-steel">2-Year Workmanship, Not Just Sale</h3>
              <p className="text-sm text-slate-600 leading-relaxed mt-1">We do maintenance & audits too — so PPE is part of your OSHA system, not a box. 180 crews, 200+ installs, NCA 3, EBK, insured. We answer at 2am.</p>
              <p className="mt-2 text-xs font-semibold text-brand">Same team that cut Thika downtime -72%</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 text-center">
            <strong>32 products across 8 categories</strong> — shop above and <a href="https://wa.me/254143293534" target="_blank" className="text-brand font-semibold hover:underline">order on WhatsApp</a> or build a <Link href="#bundle" className="text-brand font-semibold hover:underline">bundle</Link> for bulk (reply in 4h). Need sizing? <Link href="/quote?service=safety-solutions" className="text-brand font-semibold hover:underline">Book 45-min fit test</Link> — we bring the kit.
          </p>
        </div>
      </section>

      <section className="section-tight bg-slate-900 text-white">
        <div className="container text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">Need help choosing?</p>
          <h2 className="mt-2 font-heading text-3xl leading-tight">Talk to a safety officer before you order.</h2>
          <p className="mt-2 text-slate-300">We advise on size, spec and compliance in minutes — no account needed.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="https://wa.me/254143293534?text=Hello%20Dynatec%2C%20I%20need%20help%20choosing%20PPE%20for%20my%20site%20(Thika%2C%2020%20workers)." target="_blank" className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:brightness-110">Chat on WhatsApp</a>
            <a href="tel:+254143293534" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold hover:bg-white/20">Call +254 143 293 534</a>
            <Link href="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900">Request a Quote</Link>
          </div>
        </div>
      </section>
    </>
  );
}
