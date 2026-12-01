import Image from "next/image";
import Link from "next/link";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { getIndustries } from "@/lib/data";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Industries Served in Kenya | 8 Sectors, 200+ Installs | Dynatec",
  description: "Manufacturing -72% downtime, construction penalties 0, mining 98.1% availability, energy PFC 0, logistics -90% theft. 8 playbooks, 24–72h mobilization from Ruiru.",
  path: "/industries",
});

export default async function IndustriesPage() {
  const industries = await getIndustries();
  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "Industries", item: "https://dynatecltd.com/industries" },
  ]);

  const industryDetails: Record<string, { img: string; desc: string; metric: string; regs: string; pains: string[]; services: string[]; caseSlug: string }> = {
    manufacturing: { img: "/assets/images/fact.jpg", desc: "Flour/cement lines where 1h = KES 500k. OEE 98%+ via 250h PM + vibration.", metric: "Thika 14%→3% • +18%", regs: "OSHA • NCA 3 • EBK", pains: ["Downtime 8–15% • backlog", "PFC penalties 20–35%"], services: ["Conveyors ±0.05mm", "VFDs + PFC 32% saving"], caseSlug: "manufacturing-plant-upgrade" },
    construction: { img: "/assets/images/factory.jpg", desc: "5–30 floor sites: NCA power + theft -90% + OSHA 0 obs.", metric: "Nairobi theft -90% • 0 audit", regs: "NCA • OSHA Const.", pains: ["Site power trips • 63A on 100A", "Theft KES 2M/mo, no evidence"], services: ["80–200kVA genset + ATS", "32× 4K CCTV + NVR"], caseSlug: "cctv-surveillance-project" },
    "energy-utilities": { img: "/assets/images/power.jpg", desc: "Cement/milling where penalties KES 120k/mo. We guarantee 0.", metric: "Athi penalties 0 • 8s sync", regs: "EPRA • EBK • IEEE 446", pains: ["PF 0.78 • no PFC", "Earthing 48Ω (need ≤5Ω)"], services: ["PFC 150kVAR • earthing 3.2Ω", "200kVA + AMF"], caseSlug: "power-system-installation" },
    mining: { img: "/assets/images/skill.jpg", desc: "100–340t excavators in dust/heat. 98.1% availability, 250h in-pit.", metric: "98.1% on 340t", regs: "Mining Act • MSD", pains: ["<90% avail • 3 stops/wk", "Boots delam • respirator leak"], services: ["250h in-pit 38 checks", "Hydraulics + undercarriage"], caseSlug: "industrial-maintenance-mining" },
    "logistics-warehousing": { img: "/assets/images/house.jpg", desc: "5k-pallet warehouses: forklift SLA 4h + ANPR CCTV.", metric: "-90% shrinkage proof", regs: "OSHA Wh • KEBS 1522", pains: ["Forklift down 2 days", "Shrinkage 2% no proof"], services: ["Forklifts 250h mobile", "32ch CCTV + ANPR"], caseSlug: "cctv-surveillance-project" },
    "healthcare-commercial": { img: "/assets/images/hospital.jpg", desc: "Theatres/cold rooms: N+1 power, 8s ATS, HVAC 250h.", metric: "N+1 • 8s failover", regs: "MOH • EBK • PPB", pains: ["Theatre on office DB", "20-min blackout risk"], services: ["UPS 40kVA N+1", "HVAC/chiller 250h"], caseSlug: "electrical-infrastructure" },
    "oil-gas": { img: "/assets/images/power.jpg", desc: "Depots/stations: ATEX Zone 1/2, 316L piping, FR PPE.", metric: "ATEX Ex d/e • 316L", regs: "Petroleum Act • EPRA", pains: ["Uncertified fittings • ATEX fail", "Carbon pipe 2y leak"], services: ["316L + NDT + passivation", "Gas detection + FR"], caseSlug: "manufacturing-plant-upgrade" },
    government: { img: "/assets/images/fact.jpg", desc: "PPRA audit-ready: EVM, EOT, as-builts, 10% bond.", metric: "PPRA pass • EOT on time", regs: "PPRA • PFM Act • NCA", pains: ["Audit query • no certs", "6 months over • no EOT"], services: ["Baseline + EVM + EOT", "EBK-stamped docs"], caseSlug: "electrical-infrastructure" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries" }]} />

      <section className="section bg-white">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">8 industry playbooks • 200+ installs • Ruiru → national</p>
            <h1 className="font-heading text-4xl leading-tight text-steel sm:text-5xl lg:text-6xl">Tailored engineering for every industry — measured in downtime, not brochures.</h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">One engineering partner with 8 checklists, spares and docs for your regulations: <strong>OSHA 2007, NCA 3, EBK, KEBS, EPRA, MSD, PPRA</strong>. Manufacturing -72% downtime • Construction theft -90% • Mining 98.1% • Energy penalties 0.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs">
              <span className="rounded-full border bg-slate-50 px-3 py-1.5 font-semibold text-steel">Thika -72% (manufacturing)</span>
              <span className="rounded-full border bg-slate-50 px-3 py-1.5 font-semibold text-steel">Athi 0 penalties (energy)</span>
              <span className="rounded-full border bg-slate-50 px-3 py-1.5 font-semibold text-steel">Kwale 98.1% (mining)</span>
              <span className="rounded-full border bg-slate-50 px-3 py-1.5 font-semibold text-steel">Nairobi -90% theft (construction)</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container">
          <div className="section-head flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Find your sector playbook</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">Choose your industry. See the proof.</h2>
            </div>
            <p className="text-sm text-slate-500">Checklists, spares and compliance docs per sector.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {industries.map((ind: any) => {
              const detail = industryDetails[ind.slug] || { img: ind.image || "/assets/images/fact.jpg", desc: ind.description, metric: "NCA 3 • EBK", regs: "OSHA • KEBS", pains: ["Delays", "Breakdowns"], services: ["Mechanical", "Electrical"], caseSlug: "manufacturing-plant-upgrade" };
              return (
                <Link key={ind.slug} href={`/industries/${ind.slug}`} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand/20 hover:shadow-lg lg:p-5">
                  <div className="mb-3 relative h-44 w-full overflow-hidden rounded-2xl">
                    <Image src={detail.img} alt={ind.name} fill className="object-cover group-hover:scale-105 transition duration-500" />
                    <span className="absolute left-2 top-2 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand shadow">{detail.metric}</span>
                    <span className="absolute right-2 bottom-2 rounded-full bg-slate-900 text-white px-2.5 py-1 text-[11px] font-semibold">{detail.regs}</span>
                  </div>
                  <h3 className="font-heading text-xl text-steel group-hover:text-brand">{ind.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mt-1 line-clamp-2">{detail.desc}</p>
                  <ul className="mt-3 space-y-1">
                    {detail.pains.map((p) => (
                      <li key={p} className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1">• {p}</li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {detail.services.map((s) => (
                      <span key={s} className="rounded-full bg-slate-50 border px-2.5 py-1 text-xs font-medium text-slate-600">{s}</span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex text-sm font-semibold text-brand">Explore the {ind.name} playbook →</span>
                </Link>
              );
            })}
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">8 industries • 1 audit template • 24h proposal with spares + KEBS docs. Ruiru 24h • National 72h • Free audit Nairobi metro (&gt;3 mo contract).</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="section-head mx-auto max-w-2xl text-center">
            <p className="eyebrow">Built for Kenyan industry</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">The realities we plan for — before we mobilize.</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <p className="font-heading text-2xl text-brand">8</p>
              <p className="text-sm font-semibold text-steel">Industry Playbooks</p>
              <p className="text-xs text-slate-500">Checklist + spares + docs per sector. Not learn-on-your-time.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <p className="font-heading text-2xl text-brand">24–72h</p>
              <p className="text-sm font-semibold text-steel">Mobilization</p>
              <p className="text-xs text-slate-500">Ruiru warehouse + 3 mobile teams. Nairobi 24h, Kwale 72h.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <p className="font-heading text-2xl text-brand">95%</p>
              <p className="text-sm font-semibold text-steel">First-Time Pass</p>
              <p className="text-xs text-slate-500">NCA/KEBS/OSHA — stamped, NDT, thermography, O&M.</p>
            </div>
          </div>
          <div className="mt-8 max-w-5xl space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              Every industry has a different definition of downtime. For <Link href="/industries/manufacturing" className="text-brand font-semibold hover:underline">manufacturing</Link>, it’s a jammed conveyor at 2am. For <Link href="/industries/construction" className="text-brand font-semibold hover:underline">construction</Link>, it’s a tripped site panel. For <Link href="/industries/mining" className="text-brand font-semibold hover:underline">mining</Link>, it’s a 340t excavator that won’t start.
            </p>
            <p>
              Dynatec’s 8 industry playbooks mean we don’t learn on your time — we arrive with checklists, spares, and docs for your sector’s regs: <strong>OSHA 2007, WIBA, NCA, EBK, KEBS, EPRA, MSD</strong>. From <Link href="/service/mechanical-engineering" className="text-brand font-semibold hover:underline">mechanical</Link> and <Link href="/service/electrical-engineering" className="text-brand font-semibold hover:underline">electrical</Link> to <Link href="/service/safety-solutions" className="text-brand font-semibold hover:underline">PPE</Link> and <Link href="/projects" className="text-brand font-semibold hover:underline">projects</Link>, we tailor scope, spares, and schedule to your shift pattern — not ours.
            </p>
            <p>
              Explore how we serve <Link href="/industries/manufacturing" className="text-brand font-semibold hover:underline">manufacturing plants</Link>, <Link href="/industries/energy-utilities" className="text-brand font-semibold hover:underline">energy and utilities</Link>, <Link href="/industries/logistics-warehousing" className="text-brand font-semibold hover:underline">warehousing</Link>, <Link href="/industries/healthcare-commercial" className="text-brand font-semibold hover:underline">healthcare</Link>, and <Link href="/industries/government" className="text-brand font-semibold hover:underline">government</Link> — each with a dedicated page showing pains, services, compliance, case study, and PPE bundle. Or <Link href="/quote" className="text-brand font-semibold hover:underline">tell us your industry</Link> and we’ll map your 3 priority levers in 24h.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs">
            {["Manufacturing: Thika -72%", "Construction: Nairobi -90%", "Mining: Kwale 98.1%", "Energy: Athi 0 penalties", "PPRA: audit-ready", "OSHA: 0 observations"].map((k) => (
              <span key={k} className="rounded-full border bg-slate-50 px-3 py-1 font-medium text-slate-600">{k}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="quote-form" className="section bg-slate-50">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
            <div className="lg:col-span-2">
              <p className="eyebrow">Request a quote • 4.2h reply</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">Start your project — get a 24h fixed price.</h2>
              <p className="mt-4 leading-relaxed text-slate-600">Tell us your industry, shift pattern and top two pains. We reply with an audit date, spares list and priced plan.</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                {["Free audit in Nairobi metro", "47 lines at 98.2% today", "8 sector playbooks ready", "KEBS docs and 2-year warranty"].map((item) => (
                  <li key={item} className="flex gap-2"><span className="mt-0.5 font-bold text-brand">✓</span><span>{item}</span></li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
