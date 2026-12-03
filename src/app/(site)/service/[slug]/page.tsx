import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getServiceBySlug, getServices } from "@/lib/data";
import { buildMetadata, jsonLdService, jsonLdBreadcrumb } from "@/lib/seo";
import { FAQ } from "@/components/site/FAQ";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";


export const revalidate = 3600;

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s: any) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = await getServiceBySlug(slug);
  if (!svc) return {};
  return buildMetadata({
    title: `${svc.title} Services in Kenya | Dynatec Industrial Solutions`,
    description: svc.summary,
    path: `/service/${slug}`,
    image: svc.heroImage || "https://dynatecltd.com/assets/images/meta.jpg",
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "Services", item: "https://dynatecltd.com/services" },
    { name: service.title, item: `https://dynatecltd.com/service/${service.slug}` },
  ]);

  const h1Suffix: Record<string, string> = {
    "mechanical-engineering": "that cuts downtime 72% in 4 weeks",
    "electrical-engineering": "that kills KPLC penalties & blackouts",
    "safety-solutions": "that passes OSHA with zero observations",
    "industrial-maintenance": "that holds 98.1% availability in dust & heat",
    "cctv-installation": "that cuts theft 90% with 4K + mobile view",
    "project-management": "with one PMO, one date, one audit file",
  };

  const offerPricing: Record<string, { minPrice: string; priceNote: string }> = {
    "mechanical-engineering": { minPrice: "85000", priceNote: "Preventive from KES 85k/mo per line — fixed-price install in 24h after audit" },
    "electrical-engineering": { minPrice: "45000", priceNote: "Electrical audit from KES 45k — genset + ATS from KES 1.2M (80kVA) with 1-year service" },
    "safety-solutions": { minPrice: "9500", priceNote: "Starter kit (helmet + goggles + gloves + vest + boots) from KES 9,500 — bulk 50+ KES 8,200/kit with docs + training" },
    "industrial-maintenance": { minPrice: "85000", priceNote: "Preventive contracts from KES 85k/mo per line — spares kit + CMMS + 4h response" },
    "cctv-installation": { minPrice: "280000", priceNote: "8-cam HD IP kit from KES 280k installed (NVR + 2TB + mobile) — 1-year service + quarterly cleaning" },
    "project-management": { minPrice: "150000", priceNote: "PM fee 8–12% of install or lump sum from KES 150k — baseline, EVM, EOT, O&M" },
  };

  const svcPricing = offerPricing[service.slug] || { minPrice: "85000", priceNote: "Quoted after site audit — fixed price in 24h, no hidden costs" };
  const svcH1 = h1Suffix[service.slug] || "that actually reduces downtime";
  const serviceJson = {
    ...jsonLdService({ name: service.title, url: `https://dynatecltd.com/service/${service.slug}`, description: service.summary }),
    offers: { "@type": "Offer", priceCurrency: "KES", availability: "https://schema.org/InStock", price: svcPricing.minPrice, priceSpecification: { "@type": "PriceSpecification", priceCurrency: "KES", minPrice: svcPricing.minPrice, description: svcPricing.priceNote } } as any,
  };

  // Pillar content for 3 key services
  const pillars: Record<string, any> = {
    "mechanical-engineering": {
      hero: "/assets/images/engineers.png",
      painTitle: "Is your line losing output to mechanical failures?",
      pains: ["Conveyors jamming weekly, bearings overheating", "Energy bill spiking 15–30% on old drives", "Spare parts arriving late, no warranty", "NCA audit findings on rigging & alignment"],
      promise: "We cut unplanned downtime by 40% on maintained assets and hand over with 2-year workmanship warranty + KEBS docs.",
      sections: [
        { title: "Industrial Installation", desc: "Heavy machinery, conveyors, storage, process equipment — rigged, aligned, and load-tested.", bullets: ["Rigging & laser alignment (±0.05mm)", "Structural steel & supports", "Commissioning + load test"] },
        { title: "Piping & Fabrication", desc: "Process & utility piping for water, steam, chemicals, compressed air.", bullets: ["Carbon / stainless / HDPE", "Welding (6G), bending, NDT", "Pressure testing & passivation"] },
        { title: "Plant Maintenance", desc: "Prevent breakdowns, extend life, keep spares ready.", bullets: ["Vibration & thermography", "Bearing / seal / gearbox swaps", "Spares kitting + CMMS"] },
      ],
      equipment: ["Pumps & Compressors", "Conveyors & Elevators", "Boilers & Heat Exchangers", "Tanks & Piping", "Gearboxes & Motors", "Hydraulics"],
      compliance: ["EBK-licensed engineers", "NCA Category 3", "OSHA 2007 & WIBA", "KEBS materials + NDT reports"],
      caseStudy: { title: "Manufacturing Plant Upgrade — Thika", challenge: "14% downtime, 22-day backlog", solution: "Re-aligned 2 lines, replaced bearings, installed spares kit", result: "-72% downtime (14% → 3% in 4 wks), +18% throughput", link: "/projects/manufacturing-plant-upgrade" },
      comparison: [
        { f: "Response", dyn: "24–48h, Nairobi + mobile teams", other: "1–2 weeks, freelance", inhouse: "Limited spares" },
        { f: "Warranty", dyn: "2 years workmanship", other: "None", inhouse: "—" },
        { f: "Docs", dyn: "KEBS, NDT, O&M manual", other: "Receipt only", inhouse: "Ad-hoc" },
      ],
      pricing: "Preventive contracts from KES 85k/month per line. Fixed-price install quotes in 24h after audit. Spares kit included.",
      faqs: [
        { q: "What does mechanical maintenance cost in Kenya?", a: "Preventive contracts start at KES 85k/month per line (inspections, lubrication, minor spares). Major overhauls are quoted after audit — typically 15–25% less than breakdown cost. We provide a 24h fixed-price proposal." },
        { q: "Are you NCA licensed?", a: "Yes — NCA Category 3 (Mechanical & Electrical), EBK-licensed engineers, and KETRB technicians. We handle NCA audit docs and KEBS material certs for you." },
        { q: "Do you stock spares?", a: "We kit critical spares (bearings, seals, belts) for your line and hold them in Ruiru. Emergency spares dispatched in 24h." },
        { q: "What warranty do you offer?", a: "2-year workmanship warranty on installs, 6 months on overhauls, with thermography and alignment reports at handover." },
      ],
    },
    "electrical-engineering": {
      hero: "/assets/images/electrical.jpg",
      painTitle: "Trips, spikes, or generator failing when you need it?",
      pains: ["Phase imbalance, hot panels, recurring trips", "Generator not syncing, ATS failing", "Power factor penalties from KPLC", "No thermography or compliance report for audit"],
      promise: "We stabilize your power, cut penalties, and pass KEBS/NCA first time — with 24/7 standby for breakdowns.",
      sections: [
        { title: "Power Distribution", desc: "MV/LV, MCC, PFC, earthing — built to EBK standards.", bullets: ["11kV/415V, MCC & PCC", "Power factor correction", "Earthing ≤5Ω, tested quarterly"] },
        { title: "Control & Automation", desc: "PLC, SCADA, VFDs — save 30–50% on motor energy.", bullets: ["Siemens / Allen-Bradley PLC", "VFDs + soft starters", "Energy audit + savings report"] },
        { title: "Backup & Safety", desc: "Generators, ATS, UPS, protection.", bullets: ["50kVA–1MVA gensets", "ATS/AMF sync", "RCD 30mA + arc flash PPE"] },
      ],
      equipment: ["Generators & ATS", "MCC / PCC Panels", "VFDs & PLCs", "Transformers", "Busbars & Cabling", "Solar + Hybrid"],
      compliance: ["EBK & EPRA licensed", "NCA Electrical", "IEEE & BS 7671", "Thermography + test certs"],
      caseStudy: { title: "Power System Installation — Athi River", challenge: "Weekly outages, KPLC penalties KES 120k/mo", solution: "200kVA genset + ATS + PFC + earthing", result: "Zero outage since install, penalties 0, 32% energy saving", link: "/projects/power-system-installation" },
      comparison: [
        { f: "Design", dyn: "EBK stamped, load study", other: "No drawings", inhouse: "Copy-paste" },
        { f: "Testing", dyn: "Thermography + 7-day load log", other: "Visual only", inhouse: "—" },
        { f: "Standby", dyn: "24/7, 4h response", other: "Next week", inhouse: "After hours" },
      ],
      pricing: "Electrical audits from KES 45k. Installs quoted after load study — genset + ATS from KES 1.2M (80kVA) with 1-year service.",
      faqs: [
        { q: "Do you handle KPLC power factor penalties?", a: "Yes — we audit, size PFC, and guarantee penalty removal. Most clients save 20–35% on power bills; we show savings in a 7-day load log." },
        { q: "Can you sync a generator to existing mains?", a: "Yes — we do AMF/ATS sync, load sharing, and mains failure tests. We test under load and hand over with sequence report." },
        { q: "What about KEBS/NCA compliance?", a: "We provide EBK-stamped drawings, test certs, and thermography for your NCA/KEBS file. First-time pass rate >95%." },
        { q: "Do you offer emergency call-out?", a: "24/7 in Nairobi metro — 4h response for contract clients, next-day for ad-hoc. Call +254 143 293 534." },
      ],
    },
    "safety-solutions": {
      hero: "/assets/images/stocking.png",
      painTitle: "Audit findings, near-misses, or PPE that workers won’t wear?",
      pains: ["OSHA audit observations, no KEBS docs", "Helmets/boots uncomfortable, workers remove them", "No training records, no spares", "Cheap imports failing in 2 months"],
      promise: "KEBS-certified PPE that workers actually wear, with docs, training, and 7-day replacement — pass OSHA with zero observations.",
      sections: [
        { title: "Head, Eye & Face", desc: "Helmets, goggles, shields, welding — EN 397, ANSI Z87.1.", bullets: ["Full-brim & vented helmets", "Anti-fog goggles + shields", "Auto-darkening welding (9–13)"] },
        { title: "Body, Hands & Feet", desc: "Hi-vis, coveralls, gloves, boots — built for Kenya’s sites.", bullets: ["Class 3 hi-vis, FR coveralls", "Cut 5, chemical, heat gloves", "Steel/composite boots, SRC sole"] },
        { title: "Breathing, Hearing & Fall", desc: "Respirators, earmuffs, harnesses — with fit testing.", bullets: ["N95, half/full masks, PAPR", "NRR 31 earmuffs, foam plugs", "Harnesses, lanyards, SRLs"] },
      ],
      equipment: ["Hard Hats & Bump Caps", "Goggles & Face Shields", "Gloves (Cut/Chem/Heat)", "Boots (Steel/Comp)", "Respirators & Masks", "Harnesses & Lanyards"],
      compliance: ["KEBS + EN/ANSI certs", "Batch docs + test reports", "OSHA 2007 aligned", "Training + fit test records"],
      caseStudy: { title: "Safety & PPE Rollout — Kwale", challenge: "12 OSHA observations, 30% PPE non-wear", solution: "Kitted 180 staff, trained, fit-tested, weekly toolbox talks", result: "Zero observations in 6 months, near-misses -60%", link: "/projects/safety-ppe-rollout" },
      comparison: [
        { f: "Cert", dyn: "KEBS + EN, batch docs", other: "No docs, import sticker", inhouse: "Mixed" },
        { f: "Fit", dyn: "Fit testing + 3 sizes", other: "One size", inhouse: "—" },
        { f: "Replace", dyn: "7-day swap, training", other: "No warranty", inhouse: "Buy again" },
      ],
      pricing: "Starter kit (helmet + goggles + gloves + vest + boots) from KES 9,500. Bulk (50+): KES 8,200/kit with docs + training.",
      faqs: [
        { q: "Is your PPE KEBS certified?", a: "Yes — every lot has KEBS cert + EN/ANSI test report (EN 397, EN 388, EN ISO 20345, etc.). We attach docs to your delivery note for OSHA file." },
        { q: "Can workers try before bulk order?", a: "Yes — we do fit testing with 3 sizes for helmets/boots/gloves. Workers choose, we kit. 7-day swap if fit is wrong." },
        { q: "Do you train workers?", a: "Toolbox talk + posters + inspection checklist. We log training for your OSHA register." },
        { q: "What if PPE fails early?", a: "7-day replacement for defects, 3-month stitching warranty on boots/coveralls. Cheap imports typically last 2 months — ours 12+." },
      ],
    },
    "industrial-maintenance": {
      hero: "/assets/images/factory.jpg",
      painTitle: "Downtime eating your shifts?",
      pains: ["Unexpected breakdowns, no spares", "No CMMS, no history", "Energy waste, misaligned drives", "Audit findings on maintenance logs"],
      promise: "We keep your plant at 98%+ availability with preventive + predictive plans and spares kitting.",
      sections: [
        { title: "Preventive & Predictive", desc: "Vibration, thermography, oil analysis — we find faults before they fail.", bullets: ["Vibration + thermography", "Oil analysis", "Laser alignment"] },
        { title: "Shutdown & Overhaul", desc: "Planned shutdowns, no surprises.", bullets: ["Scope + spares + crew", "Safety + LOTO", "Commissioning + sign-off"] },
        { title: "Facility Support", desc: "Utilities, compressed air, HVAC, water.", bullets: ["24/7 standby", "Spare kits", "Monthly report"] },
      ],
      equipment: ["Conveyors", "Pumps", "Compressors", "Gearboxes", "Boilers", "Utilities"],
      compliance: ["OSHA 2007", "KEBS", "NCA", "EBK"],
      caseStudy: { title: "Industrial Maintenance — Kwale", challenge: "Breakdowns on 340t fleet", solution: "250h service + oil analysis", result: "98.1% availability", link: "/projects/industrial-maintenance-mining" },
      comparison: [
        { f: "Plan", dyn: "CMMS + spares kit", other: "Breakdown only", inhouse: "Ad-hoc" },
        { f: "Uptime", dyn: "98%+", other: "~85%", inhouse: "Varies" },
        { f: "Report", dyn: "Monthly + dashboard", other: "None", inhouse: "Manual" },
      ],
      pricing: "Contracts from KES 85k/month per line, spares kit included. Audit free within Nairobi metro.",
      faqs: [
        { q: "What does maintenance cost?", a: "From KES 85k/month per line, after audit." },
        { q: "Do you do emergency call-out?", a: "Yes, 4h response for contract clients." },
      ],
    },
    "cctv-installation": {
      hero: "/assets/images/cctv.jpg",
      painTitle: "Blind spots, theft, or no evidence when you need it?",
      pains: ["Theft after hours, no footage", "Old DVR, blurry at night", "No remote view, no alerts", "Cabling mess, no maintenance"],
      promise: "HD IP CCTV with night vision, NVR + cloud backup, mobile view and 1-year service — evidence when you need it.",
      sections: [
        { title: "Survey & Design", desc: "We map blind spots and light levels.", bullets: ["Site survey + plan", "Lens + storage calc", "Cabling + power"] },
        { title: "HD IP Cameras", desc: "4K, thermal, ANPR — day and night.", bullets: ["Dome / bullet / PTZ", "NVR + NAS", "PoE"] },
        { title: "Monitoring & Alerts", desc: "Phone + control room.", bullets: ["Mobile app", "Motion alerts", "Access control link"] },
      ],
      equipment: ["IP Cameras", "NVR/DVR", "PoE Switches", "Monitors", "Access Control", "Alarms"],
      compliance: ["KEBS", "CA (Communications Authority)", "Data Protection Act", "OSHA"],
      caseStudy: { title: "CCTV — Nairobi Industrial Area", challenge: "Theft -90% needed", solution: "32 HD cams + NVR", result: "-90% theft in 60 days", link: "/projects/cctv-surveillance-project" },
      comparison: [
        { f: "Image", dyn: "4K + night", other: "720p, blur", inhouse: "Phone" },
        { f: "View", dyn: "Mobile + NVR", other: "DVR only", inhouse: "—" },
        { f: "Support", dyn: "1-year + cleaning", other: "None", inhouse: "—" },
      ],
      pricing: "8-cam HD kit from KES 280k installed (NVR + 2TB + mobile). Add-ons at cost.",
      faqs: [
        { q: "Do you do maintenance?", a: "Yes, quarterly lens cleaning + health check." },
        { q: "Can I view on phone?", a: "Yes, iOS/Android + desktop NVR." },
      ],
    },
    "project-management": {
      hero: "/assets/images/project.jpg",
      painTitle: "Project slipping, budget drifting, no single owner?",
      pains: ["No baseline, no critical path", "Subcontractors late, no coordination", "Cost overrun, no EVM", "Handover missing O&M docs"],
      promise: "We own planning, procurement, install and handover — you get one report, one invoice, one date.",
      sections: [
        { title: "Planning & Controls", desc: "Baseline, S-curve, EVM.", bullets: ["MSP/Primavera", "Risk register", "Weekly SPI/CPI"] },
        { title: "Procurement & Logistics", desc: "Spec, buy, expediting, kitting.", bullets: ["Vendor prequal", "Expediting", "Kitting + laydown"] },
        { title: "Execution & Handover", desc: "Daily toolbox, QA/QC, punch list.", bullets: ["Daily report", "QA/QC + NDT", "O&M + training"] },
      ],
      equipment: ["Planning", "Cost Control", "HSSE", "QA/QC", "Commissioning", "Handover"],
      compliance: ["NCA", "EBK", "OSHA", "KEBS"],
      caseStudy: { title: "See Recent Projects", challenge: "Multi-trade install", solution: "Dynatec PMO", result: "On time + docs", link: "/projects" },
      comparison: [
        { f: "Owner", dyn: "Single PMO", other: "Many vendors", inhouse: "You" },
        { f: "Report", dyn: "Weekly + dashboard", other: "Ad-hoc", inhouse: "Manual" },
        { f: "Handover", dyn: "O&M + spares", other: "Receipt", inhouse: "—" },
      ],
      pricing: "PM fee 8–12% of install, or fixed lump sum after scope. Audit free.",
      faqs: [
        { q: "What is your PM fee?", a: "8–12% or lump sum." },
        { q: "Do you do turnkey?", a: "Yes, from concept to handover." },
      ],
    },
  };

  // Fallback for other services (industrial-maintenance, cctv, project-management)
  const fallback = {
    hero: "/assets/images/factory.jpg",
    painTitle: `Need reliable ${service.title.toLowerCase()} in Kenya?`,
    pains: ["Delays, rework, no docs", "Breakdowns without spares", "Audit findings"],
    promise: "We deliver on time, with docs and warranty — so you pass audit and stay running.",
    sections: [
      { title: service.title, desc: service.summary, bullets: ["Licensed crew", "Insured work", "2-year warranty"] },
      { title: "Why Dynatec", desc: "NCA/EBK, KEBS, OSHA — we handle compliance for you.", bullets: ["NCA Category 3", "EBK engineers", "KEBS docs"] },
      { title: "Support", desc: "24/7 standby, spares kitting, training.", bullets: ["4h response (contract)", "Spares kit", "O&M manual"] },
    ],
    equipment: ["Site Audit", "Install", "Maintenance", "Spares", "Training", "Support"],
    compliance: ["NCA", "EBK", "KEBS", "OSHA 2007"],
    caseStudy: { title: "See Recent Projects", challenge: "Real Kenyan sites", solution: "Dynatec delivered", result: "On time, on budget", link: "/projects" },
    comparison: [{ f: "Delivery", dyn: "On time + docs", other: "Variable", inhouse: "—" }],
    pricing: "Quoted after site audit — fixed price in 24h, no hidden costs.",
    faqs: [
      { q: `What does ${service.title.toLowerCase()} cost?`, a: "After a 1-day audit we send a fixed-price proposal with spares, timeline, and warranty. No hidden costs." },
      { q: "Are you licensed?", a: "Yes — NCA, EBK, and OSHA compliant. We provide certs for your audit file." },
    ],
  };

  const pillar = (pillars as any)[service.slug] || fallback;


  const steps = [
    { step: "01", title: "Audit in 1 day", desc: "Walk-through with photo report." },
    { step: "02", title: "Fixed price in 24h", desc: "Scope, spares, timeline, warranty in writing." },
    { step: "03", title: "Install and test", desc: "Licensed crew, logged tests." },
    { step: "04", title: "Handover file", desc: "O and M, spares kit and training." },
  ];
  const guaranteeText: Record<string, string> = {
    "mechanical-engineering": "2-year workmanship warranty.",
    "electrical-engineering": "Penalty removal guaranteed in writing.",
    "safety-solutions": "7-day swap for fit or defects.",
    "industrial-maintenance": "Availability 98 percent plus on A-assets.",
    "cctv-installation": "30 days storage guaranteed or we add HDD free.",
    "project-management": "Baseline in 2 days, punch zero at handover.",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJson) }} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]} />

      {/* Hero — pillar */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="eyebrow">{service.title} • Kenya • NCA/EBK Licensed • From KES {Number(svcPricing.minPrice).toLocaleString("en-KE")}</p>
              <h1 className="font-heading text-4xl lg:text-5xl text-steel leading-tight mb-4">{service.title} {svcH1}</h1>
              <p className="text-lg text-slate-600 mb-2">{service.summary}</p>
              <p className="text-sm font-medium text-steel mb-4">→ {svcPricing.priceNote}</p>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 mb-6">
                <p className="text-sm font-semibold text-amber-900">{pillar.painTitle}</p>
                <ul className="mt-2 space-y-1 text-sm text-amber-800">
                  {pillar.pains.map((p: any) => <li key={p}>• {p}</li>)}
                </ul>
                <p className="mt-2 text-sm font-medium text-amber-900">→ {pillar.promise}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/quote" className="inline-flex bg-brand text-white px-8 py-4 rounded-xl font-semibold hover:brightness-110">Get a Fixed-Price Quote in 24h</Link>
                <a href="tel:+254143293534" className="inline-flex border border-slate-300 px-8 py-4 rounded-xl font-semibold hover:border-brand hover:text-brand">Call Engineer: +254 143 293 534</a>
              </div>
              <p className="mt-3 text-xs text-slate-500">Avg. reply 4.2h • 127 quotes last 30 days • No spam, just a proposal.</p>
            </div>
            <div className="relative min-h-[320px] overflow-hidden rounded-2xl bg-slate-100 shadow-2xl lg:min-h-[420px]">
              <Image src={pillar.hero} alt={service.title} fill className="object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/80 to-transparent p-6 text-white">
                <p className="text-sm font-semibold">10+ yrs • 200+ installs • Insured • 2-yr warranty</p>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Process */}
      <section className="section bg-slate-50">
        <div className="container max-w-5xl mx-auto">
          <div className="section-head mx-auto max-w-2xl text-center">
            <p className="eyebrow">How it works — no surprises</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">From audit to handover in 4 steps.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {steps.map((s: any) => (
              <div key={s.step} className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-3xl font-heading text-brand">{s.step}</p>
                <h3 className="font-semibold text-steel mt-1">{s.title}</h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-head mx-auto max-w-3xl text-center">
            <p className="eyebrow">What we do</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">End-to-end {service.title.toLowerCase()} — you don’t chase subcontractors.</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {pillar.sections.map((sec: any) => (
              <article key={sec.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
                <h3 className="font-heading text-xl text-steel mb-3">{sec.title}</h3>
                <p className="text-slate-600 mb-4 text-sm leading-relaxed">{sec.desc}</p>
                <ul className="space-y-2 text-slate-600 text-sm">
                  {sec.bullets.map((b: string) => <li key={b}>• {b}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section className="section-tight bg-slate-50">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Equipment & systems</p>
            <h3 className="font-heading text-2xl leading-tight text-steel sm:text-3xl">The plant we work on every week.</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {pillar.equipment.map((eq: string) => (
              <div key={eq} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center text-sm font-medium text-steel">{eq}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="section-tight bg-slate-900 text-white">
        <div className="container">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-heading text-xl">Compliance Handled — You Pass First Time</h3>
            <div className="flex flex-wrap gap-2">
              {pillar.compliance.map((c: string) => <span key={c} className="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-semibold">{c}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* Case study */}
      <section className="section bg-white">
        <div className="container max-w-4xl mx-auto">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:p-8">
            <p className="eyebrow">Case study</p>
            <h3 className="font-heading text-2xl leading-tight text-steel">{pillar.caseStudy.title}</h3>
            <div className="grid gap-4 sm:grid-cols-3 text-sm">
              <div><p className="font-semibold text-steel">Challenge</p><p className="text-slate-600">{pillar.caseStudy.challenge}</p></div>
              <div><p className="font-semibold text-steel">Solution</p><p className="text-slate-600">{pillar.caseStudy.solution}</p></div>
              <div><p className="font-semibold text-steel">Result</p><p className="text-brand font-semibold">{pillar.caseStudy.result}</p></div>
            </div>
            <Link href={pillar.caseStudy.link} className="mt-4 inline-flex text-sm font-semibold text-brand hover:underline">Read full case study →</Link>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section bg-slate-50">
        <div className="container max-w-4xl mx-auto">
          <div className="section-head mx-auto max-w-2xl text-center">
            <p className="eyebrow">How we compare</p>
            <h3 className="font-heading text-2xl leading-tight text-steel sm:text-3xl">The difference is in the file, not the pitch.</h3>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-900 text-white">
                <tr><th className="px-4 py-3 text-left">Factor</th><th className="px-4 py-3 text-left">Dynatec</th><th className="px-4 py-3 text-left">Freelance / Import</th><th className="px-4 py-3 text-left">In-house</th></tr>
              </thead>
              <tbody>
                {pillar.comparison.map((row: any) => (
                  <tr key={row.f} className="border-t">
                    <td className="px-4 py-3 font-semibold text-steel">{row.f}</td>
                    <td className="px-4 py-3 text-brand font-medium">{row.dyn}</td>
                    <td className="px-4 py-3 text-slate-600">{row.other}</td>
                    <td className="px-4 py-3 text-slate-500">{row.inhouse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section bg-white">
        <div className="container max-w-3xl mx-auto text-center">
          <p className="eyebrow">Pricing guidance</p>
          <h3 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">No hidden costs — fixed price in 24h.</h3>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-600">{pillar.pricing}</p>
          <div className="mt-6">
            <Link href="/quote" className="inline-flex rounded-xl bg-brand px-7 py-3.5 font-semibold text-white shadow-md shadow-brand/20 transition hover:brightness-110">Get your fixed price</Link>
            <p className="mt-3 text-xs text-slate-500">Site audit free within Nairobi metro for contracts &gt;3 months.</p>
          </div>
        </div>
      </section>

      
      {/* Challenges — why you called */}
      <section className="section bg-slate-50 border-t border-slate-100">
        <div className="container max-w-5xl mx-auto">
          <div className="section-head max-w-3xl">
            <p className="eyebrow">Why you called us</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">If any of these sound familiar, we’ve seen it 200+ times — and fixed it.</h2>
            <p className="mt-3 leading-relaxed text-slate-600"></p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {(pillar.pains || []).map((c: any) => (
              <div key={c} className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">!</span>
                <p className="text-sm font-medium text-steel leading-relaxed">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Deliverables */}
      <section className="section bg-slate-50">
        <div className="container max-w-5xl mx-auto">
          <div className="section-head max-w-3xl">
            <p className="eyebrow">What you get at handover — no “we’ll send later”</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">A file, not a handshake. Your auditor will thank you.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Fixed-price proposal in 24h with spares and timeline", "Licensed crew, insured work", "Tested and logged", "O and M manual plus training"].map((d: any) => (
              <div key={d} className="rounded-2xl border bg-slate-50 p-4 flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">✓</span>
                <p className="text-sm font-medium text-steel leading-relaxed">{d}</p>
              </div>
            ))}
          </div>

        </div>
      </section>



      <section className="section bg-slate-50">
        <div className="container max-w-3xl mx-auto">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
            <p className="eyebrow">Proof — {pillar.caseStudy.title}</p>
            <p className="text-lg text-steel leading-relaxed font-semibold">{pillar.caseStudy.result}</p>
            <Link href={pillar.caseStudy.link} className="mt-3 inline-flex text-sm font-semibold text-brand hover:underline">Read case study →</Link>
          </div>
        </div>
      </section>

      <section className="section-tight bg-amber-50 border-y border-amber-200">
        <div className="container max-w-4xl mx-auto">
          <h3 className="font-heading text-2xl text-steel mb-3">Our Guarantee</h3>
          <p className="text-slate-700 leading-relaxed">{guaranteeText[service.slug] || "Fixed-price in 24h."}</p>
        </div>
      </section>

<FAQ title={`${service.title} — FAQ`} subtitle="Answers that unblock your purchase order." items={pillar.faqs} />

      <section className="section-tight bg-brand text-white">
        <div className="container text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Ready when you are</p>
          <h2 className="mt-2 font-heading text-3xl leading-tight sm:text-4xl">Stop firefighting. Start planning.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-white/90">Get a fixed-price, audit-backed proposal for {service.title.toLowerCase()} — reply in 4.2h average.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/quote" className="rounded-xl bg-white px-7 py-3 font-semibold text-brand transition hover:bg-slate-100">Get a quote in 24h</Link>
            <a href="tel:+254143293534" className="rounded-xl border border-white/50 px-7 py-3 font-semibold text-white transition hover:bg-white/10">Call +254 143 293 534</a>
          </div>
        </div>
      </section>
    </>
  );
}
