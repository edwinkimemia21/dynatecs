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
      painTitle: "How much output did your line lose this week?",
      pains: ["Conveyors jamming, bearings running hot — again", "Energy bills 15–30% higher than they should be", "Critical spares always 3 weeks away", "Audit findings on rigging, alignment and docs"],
      promise: "We find every mechanical leak in one day, fix it at a fixed price, and hold your downtime down — proven: 14% to 3% in 4 weeks at Thika, with a 2-year warranty in writing.",
      sections: [
        { title: "Install it right, once", desc: "Heavy machinery, conveyors and process equipment — rigged, laser-aligned and load-tested, so it runs for years, not months.", bullets: ["Rigging & laser alignment (±0.05mm)", "Structural steel & supports", "Commissioning + witnessed load test"] },
        { title: "Piping that holds pressure", desc: "Process and utility piping for water, steam, chemicals and air — welded, tested and documented.", bullets: ["Carbon / stainless / HDPE", "6G welding + NDT on every joint", "1.5× pressure test + passivation"] },
        { title: "Maintenance that prevents", desc: "Your line stays running while we keep it healthy — spares already on your shelf.", bullets: ["Vibration + thermography routes", "Bearing / seal / gearbox swaps", "Spares kitted + CMMS loaded"] },
      ],
      equipment: ["Pumps & Compressors", "Conveyors & Elevators", "Boilers & Heat Exchangers", "Tanks & Piping", "Gearboxes & Motors", "Hydraulics"],
      compliance: ["EBK-licensed engineers", "NCA Category 3", "OSHA 2007 & WIBA", "KEBS materials + NDT reports"],
      caseStudy: { title: "Manufacturing Plant Upgrade — Thika", challenge: "14% downtime, 22-day backlog", solution: "Re-aligned 2 lines, replaced bearings, installed spares kit", result: "-72% downtime (14% → 3% in 4 wks), +18% throughput", link: "/projects/manufacturing-plant-upgrade" },
      comparison: [
        { f: "Response", dyn: "24–48h, Nairobi + mobile teams", other: "1–2 weeks, freelance", inhouse: "Limited spares" },
        { f: "Warranty", dyn: "2 years workmanship", other: "None", inhouse: "—" },
        { f: "Docs", dyn: "KEBS, NDT, O&M manual", other: "Receipt only", inhouse: "Ad-hoc" },
      ],
      pricing: "Preventive contracts from KES 85k/month per line — inspections, lubrication, minor spares and monthly MTBF report included. Installs fixed-priced in 24h after assessment.",
      faqs: [
        { q: "What does it cost — really?", a: "Preventive cover starts at KES 85k/month per line. Overhauls are fixed-priced after the free assessment — typically 15–25% less than the breakdown they prevent. The proposal itemises spares, labour, timeline and warranty." },
        { q: "Are you licensed for NCA audits?", a: "Yes — NCA Category 3 (Mechanical & Electrical) with EBK-licensed engineers and KETRB technicians. We prepare your NCA file and KEBS material certs, and 95% of clients pass first time." },
        { q: "What if a part fails after you leave?", a: "2-year workmanship warranty on installs, 6 months on overhauls — and critical spares kitted on your shelf, so a failure is a swap, not a shutdown." },
        { q: "Can you work without stopping production?", a: "Yes — phased shutdowns and night shifts. Most clients keep at least one line running throughout. We plan it with your production manager before day one." },
      ],
    },
    "electrical-engineering": {
      hero: "/assets/images/electrical.jpg",
      painTitle: "What is your power secretly costing you?",
      pains: ["Trips and spikes that stop the line without warning", "A generator that hesitates when mains fail", "KPLC penalties quietly adding 20–35% to every bill", "No test certs when the auditor asks"],
      promise: "We make your power boring — stable, penalty-free and audit-proof. Athi River went from KES 120k/month in penalties to zero, with 32% lower energy use.",
      sections: [
        { title: "Distribution that holds", desc: "MV/LV networks, MCCs and earthing engineered for Kenyan conditions — then proven under load.", bullets: ["11kV/415V, MCC & PCC", "Power factor correction that pays for itself", "Earthing ≤5Ω, tested quarterly"] },
        { title: "Automation that saves", desc: "PLC, SCADA and VFDs that cut motor energy 30–50% — with a savings report your finance team can verify.", bullets: ["Siemens / Allen-Bradley PLC", "VFDs + soft starters", "7-day load log + savings report"] },
        { title: "Backup that never blinks", desc: "Generators and ATS that take over in 8 seconds — tested under real load, not just wired and hoped.", bullets: ["50kVA–1MVA gensets", "ATS/AMF sync, load-bank tested", "RCD 30mA + arc flash protection"] },
      ],
      equipment: ["Generators & ATS", "MCC / PCC Panels", "VFDs & PLCs", "Transformers", "Busbars & Cabling", "Solar + Hybrid"],
      compliance: ["EBK & EPRA licensed", "NCA Electrical", "IEEE & BS 7671", "Thermography + test certs"],
      caseStudy: { title: "Power System Installation — Athi River", challenge: "Weekly outages, KPLC penalties KES 120k/mo", solution: "200kVA genset + ATS + PFC + earthing", result: "Zero outage since install, penalties 0, 32% energy saving", link: "/projects/power-system-installation" },
      comparison: [
        { f: "Design", dyn: "EBK stamped, load study", other: "No drawings", inhouse: "Copy-paste" },
        { f: "Testing", dyn: "Thermography + 7-day load log", other: "Visual only", inhouse: "—" },
        { f: "Standby", dyn: "24/7, 4h response", other: "Next week", inhouse: "After hours" },
      ],
      pricing: "Electrical health check from KES 45k — 7-day load log, thermography and a priced fix list. Genset + ATS from KES 1.2M (80kVA) with 1-year service included.",
      faqs: [
        { q: "Can you really kill our KPLC penalties?", a: "Yes — and we guarantee it in writing. We log your load for 7 days, size the correction bank precisely, and re-measure. Most clients save 20–35% on power bills from month one." },
        { q: "Will our generator actually take over in a blackout?", a: "We test it under real load with a load bank and hand over a sequence report proving the 8-second transfer. No energisation without full test certs." },
        { q: "Will this pass a KEBS/NCA audit?", a: "You get EBK-stamped drawings, test certs and thermography for your file. Our first-time pass rate is above 95%." },
        { q: "What if power fails at 2am?", a: "Contract clients get 24/7 standby with 4h response in Nairobi metro. Next-day assessment for everyone else. Call +254 143 293 534." },
      ],
    },
    "safety-solutions": {
      hero: "/assets/images/stocking.png",
      painTitle: "Would your site pass an inspection tomorrow?",
      pains: ["OSHA observations stacking up with no KEBS docs to answer them", "PPE workers quietly remove because it hurts", "No training records when DOSHS asks", "Cheap imports failing again after 2 months"],
      promise: "PPE your team actually wears, with the docs, training and spares that make observations disappear — Kwale went from 12 findings to zero in 6 months.",
      sections: [
        { title: "Head, Eye & Face", desc: "Protection workers keep on — fitted, comfortable, certified.", bullets: ["Full-brim & vented helmets", "Anti-fog goggles + shields", "Auto-darkening welding (9–13)"] },
        { title: "Body, Hands & Feet", desc: "Workwear built for Kenyan sites — and for full shifts.", bullets: ["Class 3 hi-vis, FR coveralls", "Cut 5, chemical, heat gloves", "Steel/composite boots, SRC sole"] },
        { title: "Breathing, Hearing & Fall", desc: "Respiratory, hearing and height protection — fit-tested, not just issued.", bullets: ["N95, half/full masks, PAPR", "NRR 31 earmuffs, foam plugs", "Harnesses, lanyards, SRLs"] },
      ],
      equipment: ["Hard Hats & Bump Caps", "Goggles & Face Shields", "Gloves (Cut/Chem/Heat)", "Boots (Steel/Comp)", "Respirators & Masks", "Harnesses & Lanyards"],
      compliance: ["KEBS + EN/ANSI certs", "Batch docs + test reports", "OSHA 2007 aligned", "Training + fit test records"],
      caseStudy: { title: "Safety & PPE Rollout — Kwale", challenge: "12 OSHA observations, 30% PPE non-wear", solution: "Kitted 180 staff, trained, fit-tested, weekly toolbox talks", result: "Zero observations in 6 months, near-misses -60%", link: "/projects/safety-ppe-rollout" },
      comparison: [
        { f: "Cert", dyn: "KEBS + EN, batch docs", other: "No docs, import sticker", inhouse: "Mixed" },
        { f: "Fit", dyn: "Fit testing + 3 sizes", other: "One size", inhouse: "—" },
        { f: "Replace", dyn: "7-day swap, training", other: "No warranty", inhouse: "Buy again" },
      ],
      pricing: "Starter kit (helmet + goggles + gloves + vest + boots) from KES 9,500. Bulk crews of 50+: KES 8,200/kit with KEBS docs, training and 7-day swap included.",
      faqs: [
        { q: "Is your PPE actually KEBS certified?", a: "Every lot ships with its KEBS cert and EN/ANSI test report — batch numbers attached to your delivery note, ready for your OSHA file. No cert, no sale." },
        { q: "What if workers refuse to wear it?", a: "That is usually a fit problem, not a discipline problem. We fit-test 3 sizes per item on your site and let workers choose — then back it with a 7-day swap promise." },
        { q: "Do you handle the training paperwork?", a: "Yes — toolbox talk, posters, inspection checklist and a signed training log for your OSHA register. Auditors love paper trails; we build yours." },
        { q: "How long does it last?", a: "12+ months in real site conditions versus ~2 months for cheap imports — plus 7-day replacement for defects and 3-month stitching warranty on boots and coveralls." },
      ],
    },
    "industrial-maintenance": {
      hero: "/assets/images/factory.jpg",
      painTitle: "Breakdowns always strike at the worst moment. Coincidence?",
      pains: ["Surprise failures with no spares on the shelf", "No maintenance history — every fix starts from zero", "Energy quietly wasted by misaligned, strained drives", "Audit findings on missing maintenance logs"],
      promise: "Uptime as a service: preventive + predictive plans, spares kitted on your shelf, and a monthly report proving it — 98.1% held on a 340t mining fleet.",
      sections: [
        { title: "See failure coming", desc: "Vibration, thermography and oil analysis catch faults weeks before they stop you.", bullets: ["Vibration + thermography routes", "Laboratory oil analysis", "Laser alignment checks"] },
        { title: "Shutdowns without drama", desc: "Planned, kitted and crewed shutdowns — back up on schedule, every time.", bullets: ["Scope + spares + crew upfront", "Safety + LOTO discipline", "Commissioning + signed sign-off"] },
        { title: "Utilities that never blink", desc: "Compressed air, HVAC, water — the invisible systems your line depends on.", bullets: ["24/7 standby cover", "Spares kits on your shelf", "Monthly uptime report"] },
      ],
      equipment: ["Conveyors", "Pumps", "Compressors", "Gearboxes", "Boilers", "Utilities"],
      compliance: ["OSHA 2007", "KEBS", "NCA", "EBK"],
      caseStudy: { title: "Industrial Maintenance — Kwale", challenge: "Breakdowns on 340t fleet", solution: "250h service + oil analysis", result: "98.1% availability", link: "/projects/industrial-maintenance-mining" },
      comparison: [
        { f: "Plan", dyn: "CMMS + spares kit", other: "Breakdown only", inhouse: "Ad-hoc" },
        { f: "Uptime", dyn: "98%+", other: "~85%", inhouse: "Varies" },
        { f: "Report", dyn: "Monthly + dashboard", other: "None", inhouse: "Manual" },
      ],
      pricing: "Cover from KES 85k/month per line — weekly visits, quarterly diagnostics, spares kit and monthly uptime report included. First assessment free in Nairobi metro.",
      faqs: [
        { q: "What does a maintenance contract actually include?", a: "Weekly site visits, quarterly vibration and thermography, oil analysis, a spares kit on your shelf, and a monthly report with MTBF, MTTR and availability — from KES 85k/month per line." },
        { q: "How is this cheaper than fixing breakdowns?", a: "One prevented 2am gearbox failure typically covers a full year of cover. Kwale held 98.1% availability while cutting emergency spend to near zero." },
        { q: "Do you work with our in-house team?", a: "Yes — we train your operators and artisans, load your CMMS and hand over routines your team can run. We make your crew stronger, not redundant." },
        { q: "What if something still breaks at 2am?", a: "Contract clients get 4h emergency response, 24/7 — and the spares kit means most failures become a swap, not a shutdown." },
      ],
    },
    "cctv-installation": {
      hero: "/assets/images/cctv.jpg",
      painTitle: "If something happened on your site last night, could you prove it?",
      pains: ["Theft after hours with no usable footage", "Old DVR — blurry, blind at night, overwriting evidence", "No remote view when it matters", "Cabling mess nobody maintains"],
      promise: "Evidence-grade CCTV: 4K clarity day and night, 30-day storage, phone alerts — the Nairobi site that got it cut theft 90% in 60 days.",
      sections: [
        { title: "Designed, not guessed", desc: "We map your blind spots and light levels first — then place every camera on purpose.", bullets: ["Full site survey + plan", "Lens + storage engineering", "Clean cabling + power design"] },
        { title: "Clarity day and night", desc: "4K domes, bullets and PTZ with real night vision — faces and plates, not blobs.", bullets: ["Dome / bullet / PTZ", "NVR + NAS double backup", "PoE — no power-point hunting"] },
        { title: "Alerts before losses", desc: "Your phone and control room know the moment something moves where it should not.", bullets: ["Mobile app + desktop", "Motion and line-cross alerts", "Access control + video link"] },
      ],
      equipment: ["IP Cameras", "NVR/DVR", "PoE Switches", "Monitors", "Access Control", "Alarms"],
      compliance: ["KEBS", "CA (Communications Authority)", "Data Protection Act", "OSHA"],
      caseStudy: { title: "CCTV — Nairobi Industrial Area", challenge: "Theft -90% needed", solution: "32 HD cams + NVR", result: "-90% theft in 60 days", link: "/projects/cctv-surveillance-project" },
      comparison: [
        { f: "Image", dyn: "4K + night vision", other: "720p, blur", inhouse: "Phone" },
        { f: "View", dyn: "Mobile + NVR + alerts", other: "DVR only", inhouse: "—" },
        { f: "Support", dyn: "1-year + cleaning", other: "None", inhouse: "—" },
      ],
      pricing: "8-camera HD kit from KES 280k installed — NVR with 2TB, mobile viewing and 1-year service included. Larger sites engineered and fixed-priced after survey.",
      faqs: [
        { q: "Will this actually stop theft?", a: "Cameras deter, evidence convicts. Our Nairobi site cut theft 90% in 60 days — because blind spots were engineered out and every incident became exportable evidence." },
        { q: "Can I watch from my phone?", a: "Yes — iOS and Android plus desktop NVR, with motion alerts pushed the moment something moves. Check the gate from anywhere." },
        { q: "What happens when a camera gets dusty or fails?", a: "Quarterly lens cleaning and health checks are included for a year. Nairobi dust is real — we plan for it instead of pretending otherwise." },
        { q: "Is it compliant with data laws?", a: "Yes — CA type-approved equipment, privacy masking, signage and a Data Protection Act register. Your evidence stays admissible." },
      ],
    },
    "project-management": {
      hero: "/assets/images/project.jpg",
      painTitle: "Who owns your project when everyone points at everyone?",
      pains: ["No baseline — nobody knows if you are ahead or behind", "Subcontractors drifting with no coordination", "Budget quietly overrunning with no forecast", "Handover with no manuals, no spares, no training"],
      promise: "One PMO that owns everything — planning, procurement, install and handover. You get one report, one invoice and one date. Then an audit file, not excuses.",
      sections: [
        { title: "Planned on paper first", desc: "Baseline, critical path and risk register before a single spanner turns — so slippage shows at 5%, not 50%.", bullets: ["MSP/Primavera baseline", "Risk register + mitigation", "Weekly SPI/CPI tracking"] },
        { title: "Procured without drama", desc: "Spec, prequalify, expedite and kit — materials arrive right, complete and on sequence.", bullets: ["Vendor prequalification", "Factory expediting", "Kitting + laydown planning"] },
        { title: "Handed over complete", desc: "Commissioned, documented and trained — your team runs it from day one.", bullets: ["Daily progress reports", "QA/QC + NDT witnessed", "O&M manuals + training"] },
      ],
      equipment: ["Planning", "Cost Control", "HSSE", "QA/QC", "Commissioning", "Handover"],
      compliance: ["NCA", "EBK", "OSHA", "KEBS"],
      caseStudy: { title: "See Recent Projects", challenge: "Multi-trade install", solution: "Dynatec PMO", result: "On time + docs", link: "/projects" },
      comparison: [
        { f: "Owner", dyn: "Single PMO", other: "Many vendors", inhouse: "You" },
        { f: "Report", dyn: "Weekly + dashboard", other: "Ad-hoc", inhouse: "Manual" },
        { f: "Handover", dyn: "O&M + spares", other: "Receipt", inhouse: "—" },
      ],
      pricing: "PM fee 8–12% of install value, or a fixed lump sum agreed after scope. First assessment free — you will know the full number before you commit.",
      faqs: [
        { q: "What does project management cost?", a: "8–12% of install value, or a fixed lump sum. Either way the number is agreed in writing before we start — and it is usually less than one month of delay costs." },
        { q: "Do you do full turnkey delivery?", a: "Yes — concept to handover, including procurement, install, commissioning, docs and training. Or we can manage your existing contractors under our PMO." },
        { q: "How do we know we are on track?", a: "One weekly report: progress vs baseline, spend vs budget, photos, and next week’s plan. No 40-page PDFs nobody reads." },
        { q: "What do we actually receive at handover?", a: "A complete audit file: as-builts, O&M manuals, spares list, test certs and trained operators — plus the 2-year workmanship warranty." },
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
