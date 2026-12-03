import Image from "next/image";
import Link from "next/link";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { getServices } from "@/lib/data";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Services — Dynatec Industrial Solutions | 6 Services, One Audit File",
  description:
    "Mechanical install from KES 85k/mo, electrical audit from KES 45k, 250h PM at 98.2%, CCTV 8-cam KES 280k, PPE kit KES 9,500. Ruiru → Nairobi 24h, 200+ installs.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();
  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "Services", item: "https://dynatecltd.com/services" },
  ]);

  const images: Record<string, string> = {
    "mechanical-engineering": "/assets/images/fact.jpg",
    "electrical-engineering": "/assets/images/mann.jpg",
    "industrial-maintenance": "/assets/images/factory.jpg",
    "cctv-installation": "/assets/images/cctv.jpg",
    "safety-solutions": "/assets/images/stocking.png",
    "project-management": "/assets/images/factory.jpg",
  };

  const enrich: Record<string, { badge: string; bullets: string[]; metric: string; price: string; compliance: string; caseLink: string; caseLabel: string }> = {
    "mechanical-engineering": { badge: "Thika: -72% downtime", bullets: ["Laser alignment ±0.05mm + load test", "Carbon/stainless/HDPE + 6G welding + NDT", "Spares kitting — 24h Ruiru dispatch"], metric: "14% → 3% in 4 wks", price: "From KES 85k/mo per line", compliance: "NCA 3 • EBK • KEBS NDT", caseLink: "/projects/manufacturing-plant-upgrade", caseLabel: "Thika case study" },
    "electrical-engineering": { badge: "Athi: penalties 0", bullets: ["11kV/415V, MCC/PCC, PFC 20–35% saving", "200kVA genset + AMF/ATS 8s sync", "Thermography + 7-day load log"], metric: "Penalties KES 120k → 0", price: "Audit from KES 45k", compliance: "EBK • EPRA • IEEE 446", caseLink: "/projects/power-system-installation", caseLabel: "Athi River case" },
    "industrial-maintenance": { badge: "Kwale: 98.1% availability", bullets: ["Vibration + thermography + oil analysis", "250h in-pit service, 38 checks", "CMMS + spares + monthly report"], metric: "98.1% on 340t fleet", price: "From KES 85k/mo per line", compliance: "OSHA 2007 • KEBS • NCA", caseLink: "/projects/industrial-maintenance-mining", caseLabel: "Kwale mining" },
    "cctv-installation": { badge: "Nairobi: theft -90%", bullets: ["32× 4K + thermal/ANPR + PoE", "NVR 30-day + NAS + mobile", "Motion alerts + access link"], metric: "-90% theft in 60d", price: "8-cam kit KES 280k", compliance: "CA • KEBS • Data Act", caseLink: "/projects/cctv-surveillance-project", caseLabel: "Nairobi IA" },
    "safety-solutions": { badge: "Kwale: 0 observations", bullets: ["EN 397 helmet, EN 388 gloves, S3 boots", "3 sizes, fit-test on site, 7-day swap", "Toolbox Swahili + KEBS docs"], metric: "12 → 0 obs in 6 mo", price: "Kit KES 9,500 • Bulk 8,200", compliance: "KEBS D-mark • OSHA", caseLink: "/projects/safety-ppe-rollout", caseLabel: "Kwale PPE" },
    "project-management": { badge: "One PMO, one date", bullets: ["Baseline + S-curve + EVM (SPI/CPI)", "Vendor prequal + kitting + expediting", "QA/QC + NDT + O&M + training"], metric: "On time + audit file", price: "Fee 8–12% or KES 150k", compliance: "NCA • EBK • PPRA", caseLink: "/projects", caseLabel: "All projects" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Dynatec Services",
        itemListElement: services.map((s: any, i: number) => ({ "@type": "ListItem", position: i+1, name: s.title, url: `https://dynatecltd.com/service/${s.slug}` }))
      })}} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />

      <section className="section bg-white">
        <div className="container">
          <div className="grid items-end gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
            <div>
              <p className="eyebrow">Our 6 services • Ruiru HQ • Spur Mall • 200+ installs since 2015</p>
              <h1 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
                Six services, one audit file — mechanical, electrical, maintenance, CCTV, safety and PPE.
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                One NCA-licensed partner from <strong>Thika to Kwale</strong>: we audit in 1 day (free in Nairobi metro for contracts &gt;3 months), propose fixed-price in 24h with spares, timeline and KEBS docs, and hand over with a 2-year warranty. No four-contractor chase.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-steel">200+ installs • 47 lines at 98.2%</span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-steel">Thika -72% downtime • Athi penalties 0</span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-steel">24h audit → 24h proposal • 4.2h reply</span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-steel">Ruiru 24h • National 72h</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/quote" className="inline-flex rounded-xl bg-brand px-6 py-3 font-semibold text-white shadow-md shadow-brand/20 transition hover:brightness-110">Get fixed-price quote in 24h</Link>
                <a href="tel:+254143293534" className="inline-flex rounded-xl border border-slate-300 px-6 py-3 font-semibold transition hover:border-brand hover:text-brand">Call engineer +254 143 293 534</a>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Why one partner</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {["One audit covers all six trades", "One fixed price with spares and warranty", "One handover file for NCA, KEBS and OSHA", "One number to call when the line stops"].map((item) => (
                  <li key={item} className="flex gap-2"><span className="mt-0.5 font-bold text-brand">✓</span><span>{item}</span></li>
                ))}
              </ul>
              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-sm font-semibold text-steel">47 lines at 98.2% uptime today.</p>
                <p className="mt-1 text-xs text-slate-500">Avg. reply 4.2h • 127 quotes last 30 days</p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.map((s: any) => {
              const e = enrich[s.slug] || { badge: "Licensed", bullets: [s.summary], metric: "Turnkey", price: "Quote in 24h", compliance: "NCA • EBK", caseLink: `/service/${s.slug}`, caseLabel: "Details" };
              return (
              <Link key={s.slug} href={`/service/${s.slug}`} className="group rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden hover:shadow-lg hover:border-brand/20 transition-all flex flex-col">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image src={images[s.slug] || "/assets/images/fact.jpg"} alt={s.title} fill className="object-cover group-hover:scale-105 transition duration-500" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand shadow">{e.badge}</span>
                  <span className="absolute right-3 top-3 rounded-full bg-slate-900 text-white px-3 py-1 text-xs font-semibold">{e.price}</span>
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <h3 className="font-heading text-xl leading-snug text-steel group-hover:text-brand">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.summary}</p>
                  <ul className="mt-3 space-y-1.5">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-2 text-xs text-slate-600"><span className="font-bold text-brand">✓</span><span>{b}</span></li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">{e.metric}</span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600">{e.compliance}</span>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                    <span className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition group-hover:bg-brand">View service →</span>
                    <span className="text-xs font-semibold text-brand">{e.caseLabel}</span>
                  </div>
                </div>
              </Link>
            )})}
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">Mechanical KES 85k/mo • Electrical audit KES 45k • PM KES 85k/mo • CCTV KES 280k • PPE KES 9,500/kit • PM fee 8–12% — all fixed-price in 24h after audit. Spares kit included.</p>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container">
          <div className="section-head max-w-2xl">
            <p className="eyebrow">Why Kenyan factories choose Dynatec</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">One partner. Zero handoffs. A file that passes audit.</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-steel">One partner, zero handoffs</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Mechanical, electrical, maintenance and PPE from one NCA-licensed team. No chasing four contractors when the line stops at 2am.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-steel">Audit-ready every time</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">EBK-stamped drawings, KEBS certs, NDT, thermography and O&M manuals — pass NCA/OSHA first time, as 95% of our clients do. Thika, Athi and Kwale all passed.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-steel">Fixed price in 24h — not dayworks</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">1-day audit (free in Nairobi metro for contracts &gt;3 months) → fixed-price proposal in 24h with spares, timeline and a 2-year warranty. Average reply 4.2h.</p>
            </div>
          </div>
        </div>
      </section>


      <section className="section border-t border-slate-100 bg-white">
        <div className="container">
          <div className="section-head mx-auto max-w-2xl text-center">
            <p className="eyebrow">Service deep dives — choose with evidence</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">Every service, from audit to handover — what you actually get.</h2>
            <p className="mt-3 text-slate-600">Pricing, compliance and deliverables for each trade. No brochure promises.</p>
          </div>
          <div className="space-y-6 lg:space-y-8">
            <div className="grid items-start gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:grid-cols-2 lg:gap-8 lg:p-8">
              <div>
                <h3 className="font-heading text-2xl text-steel mb-3">Mechanical Engineering — Laser-Aligned, NDT-Traced, 2-Year Warrantied</h3>
                <Link href="/service/mechanical-engineering" className="inline-flex text-sm font-semibold text-brand hover:underline">Explore Mechanical Engineering →</Link>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 lg:p-6">
                <h4 className="font-semibold text-steel">Deliverables You Keep</h4>
                <ul className="text-sm text-slate-600 space-y-1.5">
                  <li>• 12-page photo audit, EBK-stamped GA, mill certs 3.1, 6G + NDT (MPI/DPI)</li>
                  <li>• Laser alignment ±0.05mm + vibration baseline + thermography at 110%</li>
                  <li>• 87-page O&M + CMMS + spares kit (6-month) + training register</li>
                  <li>• 2-year workmanship warranty — realign free if drift beyond ±0.05mm</li>
                </ul>
                <p className="text-xs text-slate-500">Thika Cloth Mills, Bamburi, Bidco — renewed because we make them look good in audits.</p>
              </div>
            </div>

            <div className="grid items-start gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:grid-cols-2 lg:gap-8 lg:p-8">
              <div>
                <h3 className="font-heading text-2xl text-steel mb-3">Electrical Engineering — Load-Studied, EBK-Stamped, 8-Second ATS</h3>
                <Link href="/service/electrical-engineering" className="inline-flex text-sm font-semibold text-brand hover:underline">Explore Electrical Engineering →</Link>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 lg:p-6">
                <h4 className="font-semibold text-steel">The Bill Proves It</h4>
                <ul className="text-sm text-slate-600 space-y-1.5">
                  <li>• 7-day load + earth + thermography report (15 pages, graphs, hot spots)</li>
                  <li>• EBK stamped single-line, cable schedule, PFC calc, earthing ≤5Ω</li>
                  <li>• Load bank + ATS 8s failover proven under load — or we replace free</li>
                  <li>• Insurer premium cut 12% at Athi after EBK file — your finance team will love it</li>
                </ul>
              </div>
            </div>

            <div className="grid items-start gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:grid-cols-2 lg:gap-8 lg:p-8">
              <div>
                <h3 className="font-heading text-2xl text-steel mb-3">Industrial Maintenance — 250h Service, 38 Checks, 98.1% Availability</h3>
                <Link href="/service/industrial-maintenance" className="inline-flex text-sm font-semibold text-brand hover:underline">Explore Industrial Maintenance →</Link>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 lg:p-6">
                <h4 className="font-semibold text-steel">A/B/C Ranked, CMMS-Loaded</h4>
                <ul className="text-sm text-slate-600 space-y-1.5">
                  <li>• Registry + ranking (A stops line) in 1 day, no shutdown</li>
                  <li>• Fiix/CMMS QR + Swahili tick-box — overdue red on phone</li>
                  <li>• KES 8M consignment on shelf — labelled, vendor-managed</li>
                  <li>• Monthly one-PDF report for Monday ops review</li>
                </ul>
              </div>
            </div>

            <div className="grid items-start gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:grid-cols-2 lg:gap-8 lg:p-8">
              <div>
                <h3 className="font-heading text-2xl text-steel mb-3">CCTV Installation — 4K H.265, 30-Day + NAS, 0 Packet Loss</h3>
                <Link href="/service/cctv-installation" className="inline-flex text-sm font-semibold text-brand hover:underline">Explore CCTV Installation →</Link>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 lg:p-6">
                <h4 className="font-semibold text-steel">Evidence, Not Video</h4>
                <ul className="text-sm text-slate-600 space-y-1.5">
                  <li>• Lens/storage/PoE calc on plan — blind 40% → 3% on paper before ladder</li>
                  <li>• 0 packet loss tested, privacy masks, signage, CA/Data Act file</li>
                  <li>• Export MP4 with hash + timestamp — DCI-ready, not “DVR overwrote”</li>
                  <li>• 1-year warranty + quarterly cleaning — dusty lens = blind camera</li>
                </ul>
              </div>
            </div>

            <div className="grid items-start gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:grid-cols-2 lg:gap-8 lg:p-8">
              <div>
                <h3 className="font-heading text-2xl text-steel mb-3">PPE Supply — KEBS D-Mark, EN-Tested, Fit-Tested 3 Sizes</h3>
                <Link href="/service/safety-solutions" className="inline-flex text-sm font-semibold text-brand hover:underline">Explore PPE Supply →</Link>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 lg:p-6">
                <h4 className="font-semibold text-steel">Worn, Not Issued</h4>
                <ul className="text-sm text-slate-600 space-y-1.5">
                  <li>• Fit test 3 sizes on site — helmet 53/58/63, boots 38–48, palm 7–11</li>
                  <li>• 6 talks + posters + inspection checklist — register 180 rows, signed</li>
                  <li>• 7-day swap + 10% spares in Kwale/Ruiru — no “bring to Ruiru”</li>
                  <li>• KES 22/day vs KES 44/day imports — 2× cheaper per worn day</li>
                </ul>
              </div>
            </div>

            <div className="grid items-start gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:grid-cols-2 lg:gap-8 lg:p-8">
              <div>
                <h3 className="font-heading text-2xl text-steel mb-3">Project Management — MSP/Primavera, EVM at -5%, One File on Day 23</h3>
                <Link href="/service/project-management" className="inline-flex text-sm font-semibold text-brand hover:underline">Explore Project Planning →</Link>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 lg:p-6">
                <h4 className="font-semibold text-steel">One Owner, Not Five Foremen</h4>
                <ul className="text-sm text-slate-600 space-y-1.5">
                  <li>• WBS 200 + critical path + S-curve + risk + EVM — see -5% early</li>
                  <li>• Kitting + laydown — 40% less search, artisans install not hunt</li>
                  <li>• Punch zero before handover — NCA 0 day 23, not day 73 chase</li>
                  <li>• Fee 8–12% saves 15% overrun (KES 2.7M on KES 18M) — you pay for control</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container">
          <div className="section-head mx-auto max-w-2xl text-center">
            <p className="eyebrow">The Dynatec standard</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">What “done” means every time.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-steel">Stocked, not listed — Ruiru warehouse</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">SKF/FAG bearings, S3 SRC boots, 4K cams, 11kV cable, 150kVAR PFC — on shelf, not in catalogue. 24h dispatch Nairobi metro, 72h nationally. 3 mobile teams, Spur Mall HQ. When you call at 2am, we pick — not quote.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-steel">Stamped, tested, logged — every handover</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">EBK stamps, 6G weld + NDT, 1.5× hydro, laser ±0.05mm, vibration 0.8 mm/s, thermography at 110%, megger &gt;100MΩ, RCD 30mA, earth ≤5Ω, 7-day load log, 87-page O&M — your file, not your word.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-steel">Trained, logged, supported — after we leave</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Swahili/Sheng toolbox talks, register 180 rows, QR on machines, CMMS, WhatsApp 4.2h average, visits week 1/4/12, monthly MTBF report, quarterly thermography/lens cleaning, 24/7 standby 4h. We stay.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight bg-brand text-white">
        <div className="container text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">One partner, six trades</p>
          <h2 className="mt-2 font-heading text-3xl leading-tight sm:text-4xl">Need one partner for mechanical, electrical, maintenance, CCTV, safety and projects?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-white/90">1-day audit → 24h fixed price → 72h mobilization. Ruiru warehouse, 3 mobile teams, 47 lines at 98.2% today.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/quote" className="rounded-xl bg-white px-7 py-3 font-semibold text-brand transition hover:bg-slate-100">Request a quote in 24h</Link>
            <a href="tel:+254143293534" className="rounded-xl border border-white/50 px-7 py-3 font-semibold text-white transition hover:bg-white/10">Call engineer +254 143 293 534</a>
          </div>
        </div>
      </section>
    </>
  );
}
