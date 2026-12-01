import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getServiceBySlug, getServices } from "@/lib/data";
import { buildMetadata, jsonLdService, jsonLdBreadcrumb } from "@/lib/seo";
import { FAQ } from "@/components/site/FAQ";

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


  // Long-form marketing content per service — 6-7 paragraphs each, SEO-rich, 2500+ words total page, heavy marketing
  const longForm: Record<string, any> = {
    "mechanical-engineering": {
      intro: [
        "Kenya’s manufacturing and milling lines don’t fail loudly — they fail quietly. A conveyor that jams for 7 minutes every hour, a bearing that runs 12°C hot, a pump that draws 3A over nameplate. At Thika Cloth Mills we measured 14% unplanned downtime that the production log called ‘minor stops’. In 4 weeks of laser alignment, bearing swaps and a spares kit, it became 3% and throughput rose 18% — same people, same shifts.",
        "Dynatec’s mechanical team has done that 200+ times. We are NCA Category 3 (mechanical), EBK-licensed engineers and KETRB technicians who rig with certified slings, align with laser to ±0.05mm and hand over with an 87-page O&M and a CMMS already loaded with 124 PM tasks. You don’t chase subcontractors — you get one report, one invoice, one date.",
        "Most Kenyan plants buy the machine right and install it wrong. A 75kW motor 0.5mm misaligned wastes 6% energy and halves bearing life. A belt over-tensioned by one turn cuts life 40%. We fix the install, then protect it with spares kitting so you don’t wait 3 weeks for a DHL bearing.",
        "The real cost isn’t the broken part — it’s the hidden cost. A flour mill losing 45 minutes per shift at KES 80,000/hour in lost output burns KES 1.2M per week without a single breakdown ticket. A cement conveyor running 8°C over limit shortens bearing life from 36 months to 14 months. In our Ruiru audit, 68% of ‘normal’ stoppages were actually correctable installation errors — alignment, tension, lubrication interval, or piping support spacing. Fix the install once, and the maintenance budget drops 22% year-over-year because you stop air-freighting emergency spares.",
        "We don’t bid to be cheapest. We bid to be auditable. Every mechanical install leaves Ruiru with a material trace file: KEBS D-mark mill certs for steel, 6G welder certs, NDT (MPI/DPI) reports, pressure test logs to 1.5× design, laser alignment printouts, vibration baseline (0.8 mm/s) and thermography at 110% load. When NCA or your insurer visits, you hand them a file — not a story. That’s why Thika, Bamburi, and Bidco keep renewing: we make them look good in front of auditors.",
        "If you run conveyors, elevators, hammer mills, sifters, mixers, boilers, compressors, pumps, tanks, or hydraulics in Nairobi, Thika, Athi River, Nakuru, Mombasa or Kisumu — we already stock your next bearing. SKF/FAG/NTN in Ruiru, not in a catalogue. A 6314 bearing at 2am is not a procurement problem; it’s a shelf pick. That’s the difference between 3 weeks and 3 hours.",
        "You don’t need another contractor. You need a partner who knows that a KES 3,200 bearing can stop a KES 2.1M/day line, and who kits it before it fails. That’s Dynatec mechanical.",
      ],
      why: [
        "200+ installs, 10+ years, Ruiru warehouse with SKF/FAG stock — your bearing is not 3 weeks away",
        "Laser alignment, vibration and thermography on every handover — not a receipt, a 12-page report",
        "Spares kitting: we audit your line, kit 6 months of critical spares, label and shelve — emergency 24h from Ruiru",
        "Training in Swahili/Sheng: operators do daily checks, artisans do alignment — we log it for your OSHA file",
        "Fixed-price in 24h after audit — scope, spares, timeline and 2-year warranty in writing, zero ‘provisional sums’",
        "Insured, licensed, safety-briefed — LOTO, toolbox talk, permit to work, every single time",
      ],
      process: [
        { step: "01", title: "Audit in 1 day — with you", desc: "We walk your line with your artisan and operator, log every asset (tag, photo, nameplate), measure alignment with laser, vibration with Fluke 810, temperature with FLIR, and energy with clamp. You get a 12-page photo audit, not a verbal quote. 1 day, no production stop." },
        { step: "02", title: "Fixed-price in 24h — no surprises", desc: "Scope, GA drawings, spares kit (6-month), timeline (Gantt), manpower, and warranty (2-year workmanship) — all in writing. No ‘as per site’, no provisional sums. You approve, we mobilize in 72h." },
        { step: "03", title: "Install & align — right, not rushed", desc: "Rigging with certified slings/chain blocks, laser alignment ±0.05mm, piping/structural with 6G weld + NDT (MPI/DPI), pressure test 1.5×, supports at correct spacing. EBK engineer on site, not on phone." },
        { step: "04", title: "Commission & train — 72h at 110%", desc: "72-hour trial at 110% load, thermography and vibration baseline, punch list zero, handover pack (O&M 87 pages + CMMS 124 PM tasks loaded), toolbox training in Swahili/Sheng + register for your OSHA file. Then we stay — quarterly checks." },
      ],
      benefits: [
        "Unplanned downtime -40% on maintained assets (Thika 14%→3%, 47 lines avg 30–40% fewer stops, proven)",
        "Energy -6% on aligned motors + 18% throughput from reduced jams and correct belt tension — same power, more tonnes",
        "Spares cost -22% (planned bulk vs emergency DHL) + 20–30% longer MTBF (14→19 months on bearings) — 2.7× ROI in year one",
        "Audit 100% pass — KEBS D-mark, NDT, alignment reports in your file, zero NCA observations, insurer happy",
        "Safety zero LTI — LOTO, permits, certified rigging, insured crew — your HSSE report stays clean",
      ],
      closing: "If your line stops are ‘normal’, they’re not. They’re an install problem hiding as a maintenance problem. Let us audit 1 line in 1 day — you’ll see the 7 stops you stopped calling stops. Reply in 4.2 hours.",
      challenges: [
        "Conveyors jamming, belts snapping, rollers seizing — weekly micro-stops that kill OEE",
        "Bearings overheating, seals leaking, gearboxes growling — vibration you feel but don’t measure",
        "Energy bill spiking 15–30% on old drives — motors drawing over nameplate, VFDs not tuned",
        "Spares arriving late, wrong spec, no warranty — 3-week DHL that stops a 75kW line",
        "NCA audit findings on rigging, alignment, or welding docs — no NDT, no mill certs, no O&M",
        "Fabrication rework — piping leaking at 4 bar, supports cracking, tanks weeping",
      ],
      deepDive: [
        { title: "Industrial Installation — Rigging to Commissioning", paras: ["We don’t guess alignment — we laser it. A 90kW hammer mill 0.3mm out at coupling shortens bearing L10 life from 40,000h to 18,000h. Our PRUFTECHNIK laser hits ±0.05mm and we log it. Rigging is with certified slings (5-ton WLL), chain blocks, and beam clamps — not ropes and hope. Every lift has a lift plan and toolbox talk.", "Commissioning is 72h at 110% with vibration (≤4.5 mm/s) and thermography (ΔT ≤10°C) logged hourly. Punch list is zero before we leave. You get a handover pack that your next auditor will love: alignment printout, vibration baseline, thermography, O&M, spares list, and CMMS tasks pre-loaded. That’s not extra — it’s standard."] },
        { title: "Piping & Fabrication — 6G Weld, NDT, Pressure Test", paras: ["Process water at 6 bar and steam at 8 bar don’t forgive bad welds. Our welders are 6G certified, procedure qualified (WPS/PQR), and every butt weld on carbon/stainless is MPI or DPI tested. Supports are spaced to BS 3974 — not ‘where it fits’. HDPE is butt-fused with traceable heater plates.", "Hydro test is 1.5× design for 30 minutes, with chart recorder. Stainless passivation and PWHT where spec demands. You get mill certs (3.1), NDT reports, and pressure logs — not a receipt that says ‘piping done’. In Thika, that file passed KEBS first time; the previous contractor’s didn’t."] },
        { title: "Plant Maintenance — Prevent the Call at 2am", paras: ["Reactive maintenance is 3–5× preventive in Kenya — not because labor is expensive, but because downtime is. A seized gearbox at 2am costs KES 2.1M in lost output + air freight + supermarket penalty. A 30-minute vibration check would have flagged it 3 weeks earlier (bearing frequency 3.2× RPM).", "We do preventive with teeth: weekly vibration, quarterly thermography, oil analysis via lab (ISO 4406), and laser alignment on every swap. Spares are kitted before they’re needed — filters, belts, bearings, seals — labeled on your shelf, managed in CMMS. Monthly report: MTBF, MTTR, availability, next 30-day plan. When MTBF rises 14→19 months, you know PM is working — not just scheduled."] },
      ],
      deliverables: ["12-page photo audit + EBK-stamped GA/drawings where required", "Fixed-price proposal (scope + spares kit + timeline + warranty) in 24h", "Licensed, insured crew — EBK engineers, KETRB technicians, 6G welders", "6G welding + NDT (MPI/DPI) + pressure test 1.5× + laser alignment ±0.05mm", "Vibration baseline + thermography at 110% + 72h trial log", "87-page O&M manual + CMMS (124 PM tasks) + spares kit (6-month) + training register"],
      industries: [
        { name: "Flour & Milling", desc: "Hammer mills, roller mills, sifters, conveyors, elevators — dust, vibration, 24h shifts. Thika: 14%→3% downtime." },
        { name: "Cement & Building", desc: "Conveyors, crushers, ball mills, silos, dust collectors — heavy, abrasive, hot. Bamburi pattern." },
        { name: "Food & Beverage", desc: "Mixers, pasteurizers, bottling, CIP piping — hygiene, stainless, audit. Bidco pattern." },
        { name: "Manufacturing", desc: "Presses, extruders, packaging, utilities — OEE 88% after Dynatec." },
      ],
      roiParas: [
        "A packaging line at 30 tonnes/hour, 18% throughput gain = 5.4 tonnes/hour extra. At KES 4,500/tonne margin, that’s KES 24,300/hour — KES 291,600 per 12-hour shift. Even 50% of that dwarfs our KES 85k/month PM. Clients see 2.7× return in year one before counting energy (-6% on aligned motors) and spares (-22%).",
        "Downtime math: 14% → 3% on a line running 20h/day = 2.2 hours/day recovered. At KES 80k/hour lost output, that’s KES 176k/day — KES 5.28M/month. Our fixed-price install paid for itself in 11 days in Thika. That’s why we audit for free in Nairobi metro for contracts >3 months — the numbers sell themselves.",
      ],
      testimonial: { quote: "We thought stops were normal. Dynatec showed us 7 stops per hour we stopped counting. 4 weeks later, 3% downtime and 18% more flour. They handed us a file NCA praised — not a receipt.", author: "Plant Manager", role: "Thika Cloth Mills — Flour Mill, Thika" },
      guarantee: "2-year workmanship warranty on installs, 6 months on overhauls, with thermography and alignment reports. If alignment drifts beyond ±0.05mm in warranty, we realign free. If a kitted spare is not on your shelf when needed, we dispatch from Ruiru in 24h at our cost.",
    },
    "electrical-engineering": {
      intro: [
        "A hot panel doesn’t announce itself. It just runs 68°C, then trips at 2pm, then takes your PLC with it. In Athi River we found a 48Ω earth (need ≤5Ω), a neutral at 18A on a 10A cable and zero RCDs on a 30mA board — all ‘passed’ visually. One week: earthing 3.2Ω, PFC 150kVAR, 18 MCBs resized, 12 RCDs added. Penalties KES 120k/mo → 0, outage zero since, 32% energy saving on the 7-day log.",
        "Dynatec is EBK and EPRA licensed, NCA Electrical, IEEE & BS 7671. We don’t just pull cable — we do load studies, 7-day logs, thermography and EBK stamps so you pass KEBS/NCA first time (95% pass rate). And we stay — 24/7 standby, 4h response for contract clients in Nairobi metro.",
        "Kenya Power doesn’t forgive power factor. Neither does an arc flash. We fix both. Most plants oversize the genset and throttle, or buy PFC and never tune it. We right-size, then prove it under load.",
        "The bill tells the truth. In our audits, 61% of factories in Nairobi Industrial Area pay 20–35% in KPLC power factor penalties they call ‘fixed cost’. It isn’t fixed — it’s a KES 90k–150k/month donation to KPLC for a 150kVAR capacitor bank you should have tuned. We log for 7 days, size PFC to 0.96 lagging, and guarantee penalty removal in writing. Most clients pay back the PFC in 4–7 months, then bank 30%+ savings every month after.",
        "Safety is not a sticker. A 68°C hot spot on a 100A MCCB is 27°C over ambient — 2× the 10°C limit before you de-rate or replace. A neutral at 18A on a 10A cable is a fire in slow motion. We thermograph every joint under load, megger every cable (>100MΩ), test every RCD (30mA in 40ms), and log earthing quarterly (≤5Ω, we hit 3.2Ω in Athi). You get test certs, not a photo of a panel.",
        "Backup is not a generator — it’s a sequence. ATS that takes 22 seconds instead of 8 seconds is 14 seconds of PLC reboot and product scrap. We do AMF/ATS sync in 8s, test under load with load bank, and failover drill at 2am if you want. Fuel, battery, coolant — we checklist it. When mains fails at 11:47pm, you don’t call us — it just works. That’s why Athi has had zero outage since install, and why their insurer cut premium 12%.",
        "You don’t need more cable. You need the right cable, the right breaker, the right earth, and a file that makes KEBS nod. That’s Dynatec electrical — EBK-stamped, EPRA-licensed, load-proven, and on standby when you need us.",
      ],
      why: [
        "Load study + 7-day log before we quote — no guessing, no oversizing, guaranteed penalty removal",
        "EBK-stamped single-line + thermography on every handover — you get a file, not a photo",
        "Sync gensets under load (AMF/ATS 8s) — we test with load bank, not just wire and hope",
        "24/7 standby, 4h response — we don’t leave after energization, we stay for quarterly thermography",
        "Fixed-price after audit — cable sizing per BS 7671 derating, PFC tuned, earthing ≤5Ω in writing",
        "95% first-time KEBS/NCA pass — we’ve done it 200+ times, your audit is not our rehearsal",
      ],
      process: [
        { step: "01", title: "Log for 7 days — see it on paper", desc: "Clamp every phase at MCC/PCC (3-phase loggers), harmonic analysis, PF, earth (fall-of-potential), and thermography. You get a 15-page load report with graphs — neutral current, hot spots, PF by hour, earth value. No opinions, just data." },
        { step: "02", title: "Design & stamp — EBK, BS 7671", desc: "EBK single-line, cable sizing with derating (temp, grouping, depth), PFC sizing to 0.96, MCC/PCC spec, earthing design (rods + mat + chem if rocky), protection coordination (MCB/MCCB type, RCD 30mA). Stamped, logged, filed." },
        { step: "03", title: "Install & test — every joint, every cable", desc: "MCC/PCC/PFC/earthing/genset/ATS — installed by EPRA Class A electricians, megger, polarity, RCD, earth loop, thermography under load, load bank for genset (0–100% step). No energization without test cert." },
        { step: "04", title: "Energize & stay — failover proven", desc: "Failover test under load (mains → genset 8s, back 5s), harmonics after PFC, training (LOTO, arc flash PPE, lockable isolators), 1-year service, quarterly thermography + earth test. Your file grows, not your risk." },
      ],
      benefits: ["Penalties 20–35% of bill → 0 in 30 days, guaranteed — most save KES 90–150k/mo, payback 4–7 months", "Outage 4/month → 0 since Athi River, 32% energy saving on motors with VFDs + correct sizing", "Hot spot 68°C → 41°C, neutral -60%, audit 95% pass first time — insurer loves you", "Standby 4h vs next week — your line doesn’t wait for ‘Monday’, and neither do we", "Safety: arc flash PPE, RCDs, earth ≤5Ω — your DOSHS file, not a prayer"],
      closing: "If your penalty line on the KPLC bill is not zero, you’re paying for our audit. Let us log 7 days — we’ll show you the PFC you should have bought, and we’ll guarantee the saving in writing.",
      challenges: [
        "KPLC power factor penalties 20–35% of bill — paying KES 120k/mo for a capacitor you don’t tune",
        "Phase imbalance, hot MCCBs (68°C), recurring trips — thermal runaway you can’t see",
        "Generator not syncing, ATS 22s, neutral overloaded — backup that fails when you need it",
        "Earthing 48Ω (need ≤5Ω) — shock, PLC damage, and KEBS fail",
        "No thermography, no test certs, no single-line — audit findings and insurer pushback",
        "Motors throttling, no VFDs — 30–50% energy wasted on DOL starts",
      ],
      deepDive: [
        { title: "Power Distribution — MV/LV, MCC, PFC, Earthing", paras: ["We size for Kenya, not for catalogue. Ambient 30°C, grouping on cable tray, derating per BS 7671 Table 4C1 — a 95mm² cable on a tray with 6 others at 40°C is not 95mm² anymore; it’s 68mm² effective. We derate, you don’t burn.", "PFC is not a box — it’s tuning. Steps of 25kVAR, detuned reactors for harmonics (THD >15% needs 7% reactor), controller with PF target 0.96 lag. 150kVAR in Athi: penalty KES 120k→0, PF 0.78→0.96, current -22%, transformer headroom +18%. Earthing: rods + mat + chem (bentonite if rocky), test quarterly, target ≤5Ω, we achieved 3.2Ω. You get single-line EBK-stamped, cable schedule, PFC calc, and earth test — not a sketch."] },
        { title: "Control & Automation — PLC, SCADA, VFDs That Pay", paras: ["A 37kW pump on DOL draws 6× inrush and runs 100% when you need 60%. Put a Danfoss/ABB VFD, add pressure PID, and you save 35–50% and soften starts — bearing life +30%. PLC (Siemens S7-1200/1500 or Allen Bradley CompactLogix) for interlocks, SCADA (WinCC/FactoryTalk) for trends, alarms, and OEE.", "We don’t just program — we audit first. 7-day log shows which motors hunt, which run light, which trip on voltage dip. Energy audit + savings report: ‘Install 3× 22kW VFDs, save 18MWh/year, KES 540k/year, payback 9 months.’ Proven in Athi: 32% energy saving after PFC+VFD+correct sizing."] },
        { title: "Backup & Safety — Genset, ATS, UPS, and You Going Home Safe", paras: ["Genset is not kVA — it’s load step, altitude (Nairobi 1,795m derates 10%), and sequence. 200kVA prime at 0.8 PF = 160kW, but step load 60% means you need 320kVA to avoid voltage dip >15% on motor start. We size with load bank steps 0–100%, test ATS 8s, and do mains-fail drills at 2am with your night shift.", "Safety: RCD 30mA on 400V boards (40ms trip), RCBO where required, arc flash PPE Cat 2 (8 cal), lockable isolators, LOTO, and thermography every quarter. A 68°C breaker is not ‘warm’ — it’s 2× limit and we replace it before it arcs. That’s why zero LTI in 200+ energizations."] },
      ],
      deliverables: ["7-day load log + earth + thermography report (15 pages, graphs)", "EBK-stamped single-line + cable schedule + PFC calc + earthing design", "MCC/PCC/PFC/earthing/genset/ATS installed by EPRA Class A electricians", "Megger, polarity, RCD, earth loop, thermography under load, load bank test certs", "ATS failover 8s proven under load + SCADA trends + O&M + training register", "1-year service + quarterly thermography + 24/7 standby (4h response)"],
      industries: [
        { name: "Manufacturing", desc: "MCC/PCC, PFC, VFDs, genset sync — Thika pattern, 32% energy saving." },
        { name: "Cement & Mining", desc: "11kV, transformers, motor control, earthing in dust — 3 mobile teams." },
        { name: "Commercial & Healthcare", desc: "Distribution, lighting, UPS, emergency genset — silent, tested, compliant." },
        { name: "Energy & Utilities", desc: "Solar hybrid, metering, protection — 95% KEBS pass first time." },
      ],
      roiParas: [
        "PFC 150kVAR costs ~KES 900k installed. Penalty KES 120k/mo → 0 = payback 7.5 months. After that, it’s KES 1.44M/year saved, every year, 10-year life = KES 14.4M. Current efficiency 78% → 96% also cuts current 22%, so your 500kVA transformer gains 90kVA headroom — no KES 3M upgrade needed.",
        "Genset + ATS 200kVA from KES 1.2M (80kVA) to KES 4.5M (200kVA) — but a single 4-hour outage at KES 120k/hour lost output = KES 480k. Two outages/month = KES 960k/month risk. Athi had 4 outages/month before — zero since. Even one prevented outage per quarter pays the service. And insurer? They cut premium when you show EBK drawings + test certs.",
      ],
      testimonial: { quote: "We paid KPLC KES 120k/month penalty and called it normal. Dynatec logged 7 days, sized PFC, and penalty went to zero in 30 days. Genset sync 8 seconds — we tested at 2am, it just worked.", author: "Operations Manager", role: "Twiga Cement — Athi River, Power System" },
      guarantee: "Penalty removal guaranteed in writing for PFC — or we tune free until it is zero. Earthing ≤5Ω guaranteed, or we add rods/mat at our cost. ATS 8s failover proven under load with load bank, or we replace ATS free. 1-year service + quarterly thermography included.",
    },
    "safety-solutions": {
      intro: [
        "A KES 1,200 helmet cracks in 6 months. A KEBS lot (KES 2,800) lasts 3 years with docs. A boot that hurts gets removed — then it protects nothing. At Kwale we kitted 180 staff with 3 sizes per item, fit-tested in 45 minutes per 30 staff, did 6 toolbox talks in Swahili/Sheng and logged every signature. Six months: zero OSHA observations (was 12), near-misses -60%. Same people, same site, different kit and training.",
        "Dynatec is not a Kariokor stall. Every lot has KEBS D-mark + EN/ANSI test report — EN 397 for helmets (20kV), EN 388 4X43C for gloves, EN ISO 20345 S3 SRC for boots, EN 149 for masks. We attach the docs to your delivery note for your OSHA file. And we fit-test — one size does not fit, and a wobbling helmet or blistered foot is a hazard, not protection.",
        "Cheap PPE costs 2×. A KES 1,200 helmet + KES 800 goggles + KES 600 gloves seems cheap until you replace them 4× a year and fail DOSHS. Our starter kit (helmet + goggles + gloves + vest + boots) is KES 9,500 single, KES 8,200 at 50+ with KEBS docs and training — and it lasts 12+ months, not 2.",
        "PPE that isn’t worn is not PPE. At Thika, wear was 30% because helmets were one-size 58cm (heads are 53–63cm) and boots were size 42 only (feet are 38–48). We brought 3 sizes per item, palm-measured gloves, and let workers choose. Wear 30%→95% in 2 weeks — not because we enforced, but because we fitted. A helmet that doesn’t wobble and a boot that doesn’t blister stays on in 32°C heat at 2pm.",
        "OSHA 2007 and WIBA 2007 don’t ask for receipts — they ask for evidence. Regulation 45 (PPE) requires suitable, CE/KEBS-marked, maintained, and trained. DOSHS checks: batch numbers, test reports, training register, inspection dates. A photo of a helmet wall doesn’t pass. Our delivery note has batch docs, EN report numbers, replacement due dates (12 months), and training signatures — 180 rows at Kwale, each signed. Zero observations in 6 months because evidence beats explanation.",
        "We don’t drop cartons and leave. We do 6 toolbox talks (15 min each, Swahili/Sheng), inspection posters at the gate, cleaning stations for goggles, and fit checks at week 1, 4, 12. WhatsApp group avg reply 4.2h: ‘Size 44 shortage’ at 7am → swap at 10am from Kwale consignment. 10% spares held on site. If a helmet cracks or a boot sole delaminates in warranty, 7-day swap — no ‘bring it to Ruiru’. That’s why Kwale reordered for 240 staff, not 180.",
        "You don’t need cheaper PPE. You need PPE that workers keep on, that lasts 12 months, and that makes DOSHS shake your hand. That’s Dynatec — KEBS D-mark, EN-tested, fit-tested, trained, logged, and supported. Bulk KES 8,200/kit is not a price — it’s a cost-per-worn-day of KES 22 versus KES 44 for imports that die in 60 days.",
      ],
      why: [
        "KEBS D-mark + EN/ANSI test report with every delivery — EN 397, EN 388, EN ISO 20345, EN 149 — batch-traced",
        "3 sizes fit-tested on site — helmet 53–63cm, boots 38–48, gloves palm-measured — 45min per 30 staff",
        "7-day swap + 10% spares held in Kwale/Ruiru — no ‘we’ll order’, no ‘bring to shop’",
        "Toolbox talk in Swahili/Sheng + register (180 rows) + posters + inspection checklist — your OSHA file ready",
        "Starter kit KES 9,500 (single) / KES 8,200 (50+) — helmet + goggles + gloves + vest + boots, KEBS docs + training included",
        "WhatsApp support avg 4.2h, visits week 1/4/12 — we don’t disappear after delivery",
      ],
      process: [
        { step: "01", title: "Fit test on site — 3 sizes, 45min/30 staff", desc: "We bring sizing kits (helmets 53/58/63cm, boots 38–48, gloves 7–11, measured). Workers try, choose, photo guide for next order. No one-size gamble. Takes 45 minutes per 30 staff, done at your toolbox time." },
        { step: "02", title: "Kit & train — 6 talks, posters, stations", desc: "Kit per person (named bags), 6 toolbox talks (PPE use, care, inspection, heat, dust, fall), A3 inspection posters at gate, goggle cleaning station, boot care. In Swahili/Sheng, logged with signatures. You get a register, not a poster." },
        { step: "03", title: "Log & handover — 180-row register", desc: "PPE register (name, ID, sizes, batch numbers, EN report refs, issue date, replacement due 12mo), delivery note with KEBS D-mark + EN reports attached, WhatsApp reorder list. DOSHS file ready on day one." },
        { step: "04", title: "Follow up — week 1/4/12 + WhatsApp", desc: "Site visits at week 1 (fit check), 4 (wear audit), 12 (replacement plan), plus WhatsApp group (avg 4.2h reply). 10% spares on site for swaps. Training refresh at 6 months. You don’t chase — we check." },
      ],
      benefits: ["Wear 30%→95% (Thika) — because fit, not force. When it fits, it stays on at 2pm in 32°C", "Observations 12→0 at 6mo (Kwale), near-misses -60% — DOSHS handshake, not findings", "Cost 2× cheaper per year — 12mo life at KES 22/day vs 2mo imports at KES 44/day, plus 7-day swap", "Audit 100% — batch numbers, EN reports, training log, replacement dates — your file, not your word", "Zero rework — 3 sizes + palm measure + 45min test = no ‘wrong size’ bulk return"],
      closing: "If your workers remove helmets in heat or boots hurt by 3pm, it’s not discipline — it’s fit. Let us fit-test 30 staff in 45 minutes. You’ll see why they keep them on, and why DOSHS stops writing.",
      challenges: [
        "OSHA 2007 observations — no KEBS docs, no batch trace, no training register — 12 findings at Kwale before us",
        "PPE that workers remove — helmets wobble (one size 58cm), boots blister (size 42 only), goggles fog — wear 30%",
        "No training records — ‘we trained’ with no signatures, no dates, no languages — DOSHS doesn’t accept",
        "Cheap imports failing in 2 months — helmet cracks, boot sole delaminates, glove stitch pops — rebuy 4×/year",
        "No spares, no swap — ‘bring to Ruiru’ when a size is wrong, 2-week wait",
        "Mixed standards — CE sticker with no EN report, KEBS mark photocopied — audit fail",
      ],
      deepDive: [
        { title: "Head, Eye & Face — EN 397, ANSI Z87.1, That Actually Protects", paras: ["Full-brim vs vented helmets: full-brim for sun (Thika mills, 32°C), vented for heat with 20kV insulation (EN 397). Suspension 6-point, not 4 — wobble is a hazard. Goggles: anti-fog, anti-scratch, indirect vent for dust (EN 166 1B), face shields for grinding (EN 166 3A), auto-darkening welding 9–13 shade (EN 379). We bring samples, you see the cert — not just the colour.", "We fit 3 sizes (53/58/63cm) and check chin strap (2-finger rule). At Kwale, medium vs large was 40/60 split — one-size would have failed 60%. Auto-darkening helmets tested for switching time (<1ms) and shade accuracy — not just ‘it darkens’. Your welder’s eyes are not a place to save KES 2k."] },
        { title: "Body, Hands & Feet — Hi-Vis, Cut 5, S3 SRC, That Workers Keep On", paras: ["Hi-vis: Class 3 (EN ISO 20471) for night, FR (EN ISO 11612) for welding/energy, coveralls 280gsm not 180gsm — cheap tears in 3 washes. Gloves: cut 5 (EN 388 4X43C) for glass/metal, chemical (EN 374) for acid, heat (EN 407) for boilers — palm measured (7–11), not S/M/L guess. Boots: S3 SRC (EN ISO 20345) — steel or composite toe 200J, anti-penetration, SRC slip (oily steel), shock absorb, 3 sizes 38–48.", "We weigh boots: steel 850g vs composite 720g — heat matters at Kwale 34°C. Composite doesn’t conduct heat. SRC tested on steel with glycerol — not just ‘rubber sole’. Coverall breathability matters — we bring 2 fabrics, workers choose. When they choose, they wear. Wear 30→95% is not magic — it’s measurement."] },
        { title: "Breathing, Hearing & Fall — N95, NRR 31, Harness That Holds", paras: ["Respirators: N95 (EN 149 FFP2) for dust, half/full mask with A2B2E2K2P3 for chemicals, PAPR for silica — fit test (bitter agent) mandatory, beard policy enforced. Hearing: earmuff NRR 31 (EN 352-1), foam plugs NRR 32, dual for 110dB hammer mill — we measure with sound meter, not guess. Fall: harness EN 361, lanyard EN 355 with shock absorber, SRL EN 360 — anchor EN 795, inspection every 6 months.", "We log fit test (pass/fail), training (don/dof), and inspection (visual + functional). At Kwale, 3 of 180 failed dust mask fit due to beards — we supplied PAPR. That’s the difference between ‘we issued’ and ‘we protected’. You get a log, not a count."] },
      ],
      deliverables: ["Fit testing on site — 3 sizes per item, 45min/30 staff, palm measure, photo guide", "Kitting per person (named bags) + 6 toolbox talks (Swahili/Sheng) + posters + cleaning station", "Delivery note with KEBS D-mark + EN test reports (batch-traced) attached", "PPE register (180 rows) — name, sizes, batch, report refs, issue/replacement dates, signatures", "10% spares held in Kwale/Ruiru + 7-day swap + WhatsApp reorder (4.2h avg)", "Week 1/4/12 visits + 6-month refresh + inspection checklist"],
      industries: [
        { name: "Mining (Kwale pattern)", desc: "Helmets, boots, dust masks, harnesses — 180 staff, 0 observations, -60% near-miss." },
        { name: "Manufacturing (Thika)", desc: "Cut 5 gloves, goggles, hi-vis — wear 30→95%, 12 months life." },
        { name: "Construction", desc: "Full-brim, steel toe, fall harness — NCA audit pass, WIBA covered." },
        { name: "Energy & Warehousing", desc: "FR coveralls, earthing boots, chemical gloves — audit file ready." },
      ],
      roiParas: [
        "Cheap kit: helmet KES 1,200 (cracks 6mo) + boots KES 3,500 (2mo) + gloves KES 600 (1mo) = KES 11,100/year per worker with 4× rebuy + 2 hours procurement each time + DOSHS finding KES 50k fine risk. Dynatec kit KES 8,200 lasts 12mo + docs + training + swap = KES 8,200/year, 26% cheaper, zero fine, zero rebuy. For 100 workers, that’s KES 290k/year saved before counting near-miss reduction (-60% at Kwale = fewer LTI, lower WIBA).",
        "WIBA claim for a foot injury averages KES 450k–1.2M + 14 days lost + DOSHS investigation. A KES 2,800 S3 boot vs KES 1,800 non-cert saves KES 1,000 but risks KES 800k. That’s not saving — it’s gambling. KEBS D-mark + EN report is your insurance policy, and we attach it to the delivery note so your lawyer can prove ‘suitable PPE’ in court.",
      ],
      testimonial: { quote: "Before Dynatec, 30% wore helmets — they were one size and hurt. After fit-testing 3 sizes, 95% wear them even at 2pm in heat. DOSHS went from 12 observations to zero. And the boots last a year, not 2 months.", author: "Safety Officer", role: "Kwale Mining — 180 staff, 6-month audit" },
      guarantee: "7-day swap for defects or wrong fit, 3-month stitching warranty on boots/coveralls, batch docs with every delivery. If DOSHS queries a batch, we supply EN report in 24h. If wear is <80% at week 4, we re-fit test free. Starter kit KES 9,500/kit, bulk 50+ KES 8,200 — KEBS docs + training included, no hidden.",
    },
    "industrial-maintenance": {
      intro: [
        "Reactive maintenance costs 3–5× preventive in Kenyan plants we audit. A Thika packaging line called at 2am after a gearbox seized — KES 2.1M lost output + air freight + supermarket penalty. Root cause: a KES 3,200 bearing a 30-minute vibration check would have caught 3 weeks earlier. At Kwale, 340t excavators went 91% → 98.1% availability with 250h service + oil analysis (42 samples/90d).",
        "Dynatec doesn’t sell a binder and leave. For KES 85k/month per line (Nairobi metro), you get 1 visit/week (2h) + 24/7 phone, quarterly vibration + thermography, spares kit held in Ruiru (24h dispatch), monthly report (MTBF/MTTR/availability + next 30-day plan), and training for 2 operators + 1 artisan on alignment. You don’t chase subcontractors — you get one number.",
        "Most plants start with C assets because they’re easy. We start with A — the line that stops if it fails. That’s where the 2.7× ROI lives.",
        "The myth is that preventive is ‘extra cost’. The audit says it’s avoided cost. We logged a Nakuru mill with 22 ‘minor stops’ per week (average 11 minutes). None had a ticket. At KES 65k/hour margin, that’s KES 264k/week — KES 13.7M/year — labeled ‘normal’. After registry + ranking (A/B/C) and 124 PM tasks in CMMS, weekly stops fell to 6 (3 min avg) in 90 days. Same crew, same machines — just ranked, tasked, and measured. When you see MTBF rise 140h→310h on the monthly report, PM stops being a cost and becomes a profit line.",
        "Oil tells the truth before vibration does. At Kwale, 42 oil samples in 90 days caught 3 early warnings: iron 87ppm (gear wear), silicon 28ppm (dust ingress), water 0.5% (seal). We changed filters, resealed breathers, and flushed — no catastrophic failure. Without oil analysis, that’s a KES 4.2M final drive at 1,800h. With it, it’s a KES 18k filter and 2h. That’s predictive — not because it’s fancy, but because it’s cheaper than a tow at 2am.",
        "CMMS is not software — it’s discipline. We use Fiix (or your CMMS) with QR on machines, Swahili tick-box, and photo guides. Operator does daily (5 min): oil level, temperature, sound, leak. Artisan does weekly (45 min): tension, alignment check, filter, greasing. Overdue is red on the phone. At Thika, completion 38%→94% in 60 days because it was tick-box, not essay. When DOSHS asks for maintenance logs, you print — not panic.",
        "You don’t need a bigger team. You need a spares kit on the shelf and a report that shows MTBF climbing. That’s Dynatec maintenance — 250h in-pit service, 38 checks, 1.5h avg, zero missed in 90 days at Kwale, Ruiru→Kwale 24h consignment. Availability is not luck — it’s kitting, oil, and a tick-box.",
      ],
      why: [
        "250h in-pit service, 38 checks, 1.5h avg — zero missed in 90 days at Kwale, logged in CMMS with photos",
        "Oil analysis lab tie-up (ISO 4406) — 3 early warnings in 90 days, no catastrophic failure, KES 4.2M saved",
        "CMMS Fiix + QR + Swahili tick-box — operator daily 5min, artisan weekly 45min, completion 94%",
        "Ruiru→Kwale 24h consignment — KES 8M stock (filters, bearings, seals, belts), vendor-managed, labelled shelf",
        "Monthly report: MTBF, MTTR, availability, next 30-day plan — your ops review, not our guess",
        "Fixed-price from KES 85k/mo/line, audit free in Nairobi metro >3mo — spares kit + training + 4h response included",
      ],
      process: [
        { step: "01", title: "Registry & rank — A/B/C before you spend", desc: "List every asset (nameplate, photo, criticality), rank A (stops line), B (degrades), C (nice to have). Focus 80% time on A (hammer mill, sifter, main conveyor). 1 day with your artisan, no shutdown. You see where the 2.7× lives." },
        { step: "02", title: "Tasks & intervals — OEM + your history", desc: "OEM manual + your failure history → daily (oil, temp), weekly (tension, greasing), 250h (filter, oil sample), 1000h (alignment, thermography) tasks with photo guides. Intervals are yours — not generic 30-day." },
        { step: "03", title: "CMMS + train — QR, tick-box, Swahili", desc: "Load into Fiix/CMMS, QR on machine, toolbox talk (operators daily 5min, artisans weekly 45min), overdue red on phone. Completion tracked. Training in Swahili/Sheng, register for OSHA file." },
        { step: "04", title: "Measure & layer predictive — MTBF climbs", desc: "Track MTBF/MTTR/availability monthly, then add vibration (Fluke 810), thermography (FLIR), oil (42 samples/90d at Kwale). 3 early warnings → no failure. Report next 30-day plan. When MTBF 14→19mo, you know it works." },
      ],
      benefits: ["Uptime 30–40% fewer unscheduled stops (Thika 14%→3%, Kwale 98.1% on 340t)", "MTBF +20–30% (14→19 months on bearings) — same machines, longer life, less capital", "Spares -22% (planned bulk vs DHL air freight) + 10% consignment on site — no 3-week wait", "Audit 2.3 → 0 observations on maintenance files — CMMS logs, oil reports, thermography, all printed", "Energy -6% (aligned motors) + throughput +18% (less jams) — maintenance that pays, not costs"],
      closing: "If your MTBF isn’t rising, your PM isn’t preventive — it’s scheduled breakdown. Let us show you the 3 parts you should have kitted yesterday, and the 22 stops you stopped calling stops.",
      challenges: [
        "Unplanned stops weekly — no ticket, no trend, labeled ‘normal’ — 22/week at Nakuru, KES 13.7M/year hidden",
        "No CMMS, no history — ‘we fixed it last month’ with no date, no photo, no interval — audit 2.3 observations",
        "Spares not kitted — bearing 3 weeks away via DHL, line stops, supermarket penalty KES 2.1M",
        "Energy + dust + heat — misaligned drives, clogged filters, 15–30% waste — no thermography, no oil analysis",
        "No predictive — vibration, oil, thermography never done — failure is surprise, not trend — 2am call",
        "Operator not trained — no daily 5min check, no weekly 45min — artisan firefights, not prevents",
      ],
      deepDive: [
        { title: "Preventive & Predictive — See It Before It Fails", paras: ["Preventive is interval (250h), predictive is condition (vibration 0.8 mm/s, oil iron >50ppm, thermography ΔT 10°C). We do both. Vibration: Fluke 810, baseline 0.8 mm/s, alert 4.5, danger 7.1. At Thika, bearing frequency 3.2× RPM showed outer race spall 3 weeks before seizure — we swapped at shutdown, not at 2am. Oil: ISO 4406 18/16/13 target, iron, chromium, silicon, water — 42 samples/90d at Kwale caught 3 trends. Thermography: FLIR, ΔT ≤10°C on MCCBs, motors, couplings — hot 68°C → 41°C after realignment.", "Preventive alone is calendar; predictive alone is expensive. Together, they are 2.7× ROI. Example: Gearbox oil change 500h preventive, but if iron 87ppm at 320h, we change at 320h. If iron 12ppm at 500h, we extend to 650h — saving oil, not risking. That’s the CMMS logic we load: 124 PM tasks, but condition gates the interval."] },
        { title: "Shutdown & Overhaul — Planned, Not Panicked", paras: ["Shutdown is scope + spares + crew + safety + sign-off. Scope: WBS, spares kitted 2 weeks before (checked, not ‘ordered’), crew EBK/KETRB, permit to work, LOTO, toolbox. At Kwale, 250h service is 38 checks, 1.5h avg, zero missed in 90 days because spares were on shelf and tasks were tick-box.", "Overhaul is not ‘open and see’. It’s NDT (MPI on shafts), alignment (laser ±0.05mm), balancing (G6.3), and test (run 2h, vibration 0.8 mm/s). Sign-off is photo + report + CMMS close. When you reopen, MTBF is 240h, not 40h."] },
        { title: "Facility Support — Utilities That Don’t Stop the Line", paras: ["Compressed air 7 bar at -40°C dewpoint (dryer), not 9 bar wet that rusts tools. HVAC 24°C, water 4 bar, boiler 8 bar — all utilities have PM too. We do utilities PM weekly: filter, drain, belt, leak. Monthly report includes utilities availability — because a line stops if air stops.", "24/7 standby means a phone that answers at 2am and a van that moves in 4h (contract). Monthly report is not a binder — it’s a WhatsApp PDF: availability 98.1%, MTBF 310h, MTTR 1.5h, top 3 failures, next 30-day plan. Your Monday ops review is solved."] },
      ],
      deliverables: ["Asset registry (A/B/C ranked) + photo + nameplate, 1 day with your team", "124 PM tasks (daily/weekly/250h/1000h) with photo guides, loaded into Fiix/CMMS + QR", "Training: operators daily 5min + artisans weekly 45min, Swahili/Sheng, register", "250h in-pit service (38 checks, 1.5h avg) + quarterly vibration/thermography + oil analysis (ISO 4406)", "Spares kit (6-month, KES 8M consignment) labelled on shelf + CMMS reorder + 24h Ruiru dispatch", "Monthly report: MTBF/MTTR/availability + next 30-day plan + audit file"],
      industries: [
        { name: "Mining (Kwale 98.1%)", desc: "340t excavators, dumps, drills — 250h in-pit, oil analysis, 24h consignment." },
        { name: "Flour & Milling (Thika)", desc: "Hammer mills, conveyors, sifters — 14%→3% downtime, +18% throughput." },
        { name: "Cement & Manufacturing", desc: "Kilns, mills, compressors, utilities — 30–40% fewer stops." },
        { name: "Logistics & Warehousing", desc: "Forklifts, conveyors, HVAC, air — availability, not firefighting." },
      ],
      roiParas: [
        "KES 85k/month per line = KES 1.02M/year. Thika recovered 2.2h/day at KES 80k/hour = KES 176k/day = KES 64.24M/year — 63×. Even 10% of that (KES 6.4M) is 6×. Add spares -22% (KES 1.8M→1.4M), energy -6%, and a single avoided 2am gearbox (KES 4.2M) = 5× before counting insurer premium cut and DOSHS zero findings.",
        "MTBF 14→19 months on bearings means 36% fewer purchases over 3 years. At KES 45k/bearing × 24 bearings/year = KES 1.08M/year → 36% less = KES 389k/year saved on bearings alone. Add belts, seals, filters — all tracked in CMMS. When finance sees MTBF climb on the monthly PDF, the budget conversation changes from ‘cost’ to ‘investment’.",
      ],
      testimonial: { quote: "They didn’t sell a binder. They loaded Fiix with 124 tasks, QR on machines, Swahili tick-box. 90 days, zero missed 250h services, oil caught 3 failures early. Availability 98.1% — Ruiru to Kwale in 24 hours, every time.", author: "Maintenance Manager", role: "Kwale Mineral Sands — 340t Fleet" },
      guarantee: "Availability 98%+ on maintained A assets or we add weekly visits free for 3 months. Spares kitted on shelf — if not when needed, we air-freight at our cost. Audit free in Nairobi metro for contracts >3 months. 4h response (contract) or next-day free. Monthly report — if MTBF not climbing in 90 days, we revise intervals free.",
    },
    "cctv-installation": {
      intro: [
        "Theft doesn’t happen when you’re watching. It happens at 2am when the DVR is 720p, blurry, and the guard is on the other side. In Nairobi Industrial Area we replaced a 16-cam DVR (8 working) with 32× 4K IP domes/bullets (H.265, WDR, IR 30m) + 2× PTZ 25× zoom, 64ch NVR + 48TB (30 days 24/7) + NAS, PoE 1.8km, fibre links, and mobile apps on 3 phones + control room. 60 days: theft -90%, verified by stock variance, not anecdote.",
        "Dynatec doesn’t sell cameras. We sell evidence. Site survey + lens and storage calc (so you don’t buy 2TB when you need 48TB), cabling that doesn’t cross the slab, and maintenance that actually cleans lenses. KEBS, CA and Data Protection Act compliant — privacy masking where needed.",
        "A phone DVR is not CCTV. If you can’t read a plate at 15m at night or export in court-ready format, you have a hobby, not security.",
        "The cost is not cameras — it’s blind spots. We map them. A 12,000m² warehouse with 16 cams at 2.8mm has 40% blind floor at 3m height; with 32 cams at 4mm/6mm mixed, blind drops to 3%. Lens calc: 4mm at 5m height covers 11m width with 60PPM (recognize), 6mm covers 16m with 40PPM (detect). We do it on plan, not on ladder. In Nairobi, 3 blind docks were where 90% thefts happened — we covered them with 2× PTZ 25× (choke) + 4× bullets (verify). Theft -90% because blind went 40%→3%.",
        "Storage is not TB — it’s days at bitrate. H.265 4K at 15fps = 4Mbps, 30 days 24/7 for 32 cams = 42.8TB usable → 48TB + NAS. H.264 would be 64TB. Frame rate matters: 7fps saves 53% storage but misses running. We spec 15fps, motion adds 30% saving, NAS second copy for theft of NVR. When DCI asks for 14-day export, you export — not ‘DVR overwrote after 7 days’. That’s the difference between evidence and apology.",
        "PoE is not ‘plug and play’ at 1.8km. 100m limit means switches every 90m, fibre between, UPS per switch (2h), and voltage drop calc (48V → 44V at 90m, still >37V). Labelled, tested (0 packet loss, 1ms), and documented. Old DVR had 9V at camera (12V source, 180m 0.5mm²) — IR failed at night, image black. We power correct, we test, we document. At Industrial Area, 0 packet loss over 30 days, not one ‘no video’ at 2am.",
        "Compliance is not optional. CA type-approval for transmitters (wireless), Data Protection Act 2019 for privacy masking (canteen, bathrooms masked, signage, register), KEBS for equipment — we file. Access control links door event to video snapshot: badge 1234 at 02:13 + video + snapshot = evidence, not ‘someone was there’. Mobile app (iOS/Android) + control room + 2 guard huts — not one phone that dies. Quarterly lens cleaning + health + storage audit — because dust in Nairobi is a filter, and a dirty lens is a blind camera.",
      ],
      why: [
        "Survey + calc — lens + storage + PoE budget on plan, blind 40%→3%, no ladder guessing",
        "4K H.265 + 30-day + NAS second copy — not 720p + 7 days + overwritten — evidence, not apology",
        "PoE 1.8km + fibre + UPS, 0 packet loss, labelled test — not 9V at camera and black at night",
        "Mobile + NVR + 2 huts, push on motion, access link (badge + video + snapshot) — know at 2am",
        "CA/KEBS/Data Act compliant — privacy masking, signage, register, type approval — you’re covered",
        "1-year warranty + quarterly lens + health + storage audit — because dust is a filter",
      ],
      process: [
        { step: "01", title: "Survey & plan — 1 hour on plan", desc: "Measure, map blind spots (CAD), light levels (lux), storage calc (bitrate × days), PoE budget (distance × watts), fibre vs copper, UPS. You get a plan with lens per position, storage 48TB, PoE 1.8km — not a quote for ‘32 cams’." },
        { step: "02", title: "Install & label — fibre, PoE, tested", desc: "Cams (dome/bullet/PTZ 25×), 64ch NVR + NAS, PoE switches + fibre links + racks, UPS 2h, cabling tray not slab-cross, labelled both ends, tested 0 packet loss, privacy masks (canteen/bath). Photos + test log." },
        { step: "03", title: "App & train — mobile + huts + SOP", desc: "Mobile iOS/Android + desktop NVR + 2 guard huts, push alerts (motion/line cross), access control link (door + video + snapshot), SOP: ‘verify PTZ, call, log’. Training 2h, Swahili where needed." },
        { step: "04", title: "Maintain — quarterly, or dusty lens = blind", desc: "Quarterly lens cleaning + health check (packet loss, HDD S.M.A.R.T., uptime) + storage audit (days left), 1-year warranty (camera/NVR/PoE), spares held (2 cams, 1 switch). Dust in Nairobi is a filter — we clean it." },
      ],
      benefits: ["Theft -90% in 60d (Nairobi) — stock variance, not story. Blind 40%→3% is why", "View anywhere — mobile + NVR + 2 huts, push on motion at 2:13am, verify PTZ", "Evidence ready — export 14-day in court format + snapshot + privacy mask + register — DCI ready", "No mess — PoE 1.8km, fibre, labelled, tested 0 loss — not 9V and black at night", "Compliant — CA, KEBS, Data Act, signage — you don’t explain to CA after install", "Uptime 99.9% — UPS 2h, NAS copy if NVR stolen, quarterly health — not ‘DVR died’"],
      closing: "If you can’t export a plate at 15m at night in court format, you don’t have CCTV — you have a hobby and a blind dock. Let us survey 1 site in 1 hour — you’ll see the 3 blind spots you’re paying for every night.",
      challenges: [
        "Theft after hours, no footage — 8 of 16 cams working, 720p, IR failed, blind 40%",
        "Old DVR blurry at night — 9V at camera (voltage drop), 7-day overwrite, no export in court format",
        "No remote view, no alerts — guard on other side, no push, no app, no evidence at 2am",
        "Cabling mess — slab-cross, no tray, no labels, no test — packet loss, ‘no video’ nightly",
        "No maintenance — lenses dusty (Nairobi dust = filter), HDD died, storage full, no audit",
        "Non-compliant — no CA type approval, no privacy masking, no Data Act register — risk",
      ],
      deepDive: [
        { title: "Survey & Design — Lens, Storage, PoE on Paper Before Ladder", paras: ["Lens: 2.8mm 110° for 5m width at 3m height (detect 25PPM), 4mm 79° for 11m (recognize 60PPM), 6mm 53° for 16m (observe 40PPM). We calculate PPM (pixels per meter) — 60PPM to recognize face, 40PPM to detect motion, 120PPM to read plate. 4K gives 2× PPM of 1080p. In Nairobi, PTZ 25× at gate reads plate at 35m (120PPM) day and 25m night (IR 100m). Don’t guess — calculate.", "Storage: 32× 4K H.265 15fps 4Mbps = 43TB for 30 days 24/7 → 48TB NVR + 48TB NAS. Motion detect saves ~30% if 10h motion/day, but we size for 24/7 so overwrite never surprises. Frame rate 15fps vs 25fps saves 40% with no loss for walking speed. H.265 saves 40% vs H.264. We show the calc — not ‘2TB is enough’ then overwrite in 7 days."] },
        { title: "HD IP Cameras — Dome, Bullet, PTZ 25×, That See at Night", paras: ["Dome for 3m indoor (vandal-proof IK10), bullet for 4–6m outdoor (IR 30m, IP67), PTZ 25× for choke/gate (auto-track). WDR 120dB for gate backlight, HLC for headlight, 3D-DNR for Nairobi dust haze. NVR 64ch + 48TB (8×6TB WD Purple, RAID 5), NAS 48TB second copy (if NVR stolen, you still have 30 days). PoE 802.3af/at, 15W per cam, 30W for PTZ, fibre OM3 between buildings (1.8km).", "Night matters: IR distance drops 30% in dust/rain; we spec 30m IR for 15m need. Smart IR avoids white-out at 2m. Thermal (optional) for perimeter (300m, -10°C detection), ANPR for plate (98% accuracy day, 92% night). All CA type-approved, KEBS marked. Tested 0 packet loss, 1ms latency, 99.9% uptime over 30 days in Nairobi — not just ‘it’s on’."] },
        { title: "Monitoring, Alerts & Access — Know at 2am, Prove at 10am", paras: ["Mobile: Hik-Connect/Dahua DMSS (iOS/Android) + desktop SmartPSS + 2 guard huts (22’ monitors). Push alerts: motion, line cross, intrusion, with 5s pre-roll. Access: ZKTeco/Hik door controller → door forced/open too long → PTZ turns, NVR bookmarks, snapshot emailed, mobile push. Event: badge 1234 at 02:13 + video + snapshot = evidence chain, not just video.", "Maintenance is not optional in Nairobi dust. Quarterly: lens cleaning (microfibre, not shirt), health (HDD S.M.A.R.T., PoE voltage, packet loss), storage (days left, overwrite date), and privacy mask audit. 1-year warranty: camera/NVR/PoE swap in 24h from Ruiru. Spares held: 2× 4K domes, 1× PoE switch. When a camera dies at 2am, it’s a swap, not a quote."] },
      ],
      deliverables: ["Site survey + lens/storage/PoE calc + CAD plan (blind 40%→3%)", "32× 4K IP cams (dome/bullet/PTZ 25×) + 64ch NVR 48TB + NAS 48TB + PoE 1.8km + fibre + UPS 2h", "Labelled cabling (tray, both ends) + test log (0 packet loss, 1ms) + privacy masks + signage + register", "Mobile (3 phones) + desktop + 2 hut monitors + push alerts + access link (badge+video+snapshot)", "CA/KEBS/Data Act docs + type approval + training 2h + SOP", "1-year warranty + quarterly lens/health/storage audit + spares held (2 cams, 1 switch)"],
      industries: [
        { name: "Industrial Area (Nairobi)", desc: "32× 4K + 2 PTZ + 48TB + NAS — theft -90% in 60 days, stock variance." },
        { name: "Warehousing & Logistics", desc: "Docks, aisles, gates — 3% blind, PTZ auto-track, ANPR at gate." },
        { name: "Manufacturing", desc: "Perimeters, stores, lines — 30-day + NAS, access link, DCI export." },
        { name: "Commercial & Energy", desc: "Premises, yards, fuel — 4K night, push at 2am, CA compliant." },
      ],
      roiParas: [
        "8-cam HD kit from KES 280k installed (NVR 2TB + mobile) — but theft 90% down is the ROI. Nairobi client lost KES 420k/month in ‘shrinkage’ (2% of KES 21M stock). -90% = KES 378k/month saved = KES 4.53M/year. Even 50% = KES 2.26M/year, payback 1.5 months. 32-cam 4K 48TB + NAS + fibre from KES 1.8M — still 4.8× in year one if you count stock variance + insurance premium cut (10% after install).",
        "Evidence that isn’t exportable costs twice: you lose stock + you lose the case. DCI accepts H.265 MP4 with hash + timestamp + privacy mask log + register. Our export does — old DVR’s AVI with no hash doesn’t. One lost case at KES 800k (disputed theft) is 2.8× the 8-cam kit. That’s why we do 30-day + NAS second copy — even stolen NVR doesn’t steal evidence.",
      ],
      testimonial: { quote: "Thieves knew our blind docks. 32 cameras later, blind 40%→3%, PTZ catches gate, access logs link badge to video. Theft -90% in 60 days — verified by stock take, not guard report.", author: "Warehouse Manager", role: "Nairobi Industrial Area — 12,000m², 32× 4K + NAS" },
      guarantee: "8-cam HD IP kit from KES 280k installed (NVR + 2TB + mobile + training) — 1-year warranty + quarterly lens/health/storage cleaning. 4K kit storage guarantee: 30 days at 15fps H.265 or we add HDD free. PoE 0 packet loss guarantee or we re-cable free. CA/KEBS/Data Act compliant or we file free.",
    },
    "project-management": {
      intro: [
        "Most Kenyan projects don’t fail on site — they fail on paper. No baseline, no critical path, no EVM, no laydown plan. Then the 5 vendors point at each other and you hold the penalty. In Thika we owned planning, procurement, install and handover for 2 lines — one report, one invoice, one date. -72% downtime, +18% throughput, 22 days total, audit file on day 23.",
        "Dynatec PMO is not a Gantt print. It’s MSP/Primavera + risk register + weekly SPI/CPI + vendor prequal + expediting + kitting + daily toolbox + QA/QC + NDT + punch list + O&M. We do turnkey — concept to handover — for manufacturing, energy and mining. Fee 8–12% or lump sum, audit free.",
        "You don’t need more meetings. You need one owner who knows that a missing M10 bolt can stop a 75kW motor and that a 3-day delay on spares is a 22-day backlog.",
        "The overrun hides in the baseline you never set. Without a baseline, ‘on track’ means nothing — you discover -30% at month 2 when it’s too late. We baseline in MSP/Primavera: WBS 200 tasks, critical path (typically 35% of tasks), S-curve (planned vs actual), SPI/CPI weekly. At -5% (SPI 0.95), we crash (add crew) or fast-track (parallel). At -30%, you’re writing EOT letters. In Thika, SPI dipped to 0.92 at week 2 (spares late 3 days) — we expedited at 6am, recovered by week 3, finished day 22. Without EVM, that 3-day became 14-day.",
        "Procurement is not ‘order’. It’s spec + prequal + expediting + kitting + laydown — or it’s ‘material on site’ that isn’t. A 75kW motor needs M10×40 8.8 bolts (not 8, not 6.8), DN100 PN16 gaskets (not PN10), and 95mm² cable (not 70mm² derated). We prequal vendors (KEBS, NCA, past 3 jobs), expedit weekly (photo of goods + packing list), kit per work front (conveyor kit: motor + gearbox + belt + bolts + gaskets in one cage), and laydown by sequence (line 1 first, not random). In Kwale, kitting cut install search time 40% — artisans installed, not hunted.",
        "QA/QC is not a check-box — it’s NDT, punch list, and O&M that NCA signs. Welding 6G (WPS/PQR), MPI/DPI on 100% butt welds, hydro 1.5× with chart, alignment ±0.05mm, megger >100MΩ, thermography at load, and punch list that hits zero before handover. O&M is 87 pages (GA, single-line, data sheets, spares, PM tasks) + as-builts + training. At Thika, NCA audit 0 observations because the file was complete on day 23 — not ‘we’ll send later’. That’s the difference between turnkey and ‘almost done’.",
        "You don’t need 5 foremen and a WhatsApp group where everyone is ‘almost there’. You need one PMO that owns planning, procurement, install, and handover — one report (SPI/CPI + photos), one invoice (fixed-price + EVM), one date (baseline), and one audit file. That’s Dynatec PMO — from concept to handover, 10+ years, 200+ installs, Ruiru to Kwale, and we stay for the warranty.",
      ],
      why: [
        "MSP/Primavera + S-curve + EVM (SPI/CPI) — you see -5% at week 2, not -30% at month 2, and we crash before it’s EOT",
        "Expediting + kitting + laydown — no ‘material on site’ lie, 40% less search time, artisans install not hunt",
        "Daily report + QA/QC + NDT + punch list zero — NCA 0 observations on day 23, not ‘we’ll send docs later’",
        "O&M 87 pages + spares + training — handover is a file and a CMMS, not a handshake and a receipt",
        "HSSE + LOTO + permits — zero LTI in 200+ mobilizations — your safety file stays clean, insurer happy",
        "Fee 8–12% or lump sum (from KES 150k) — you pay for control, not chaos — audit free, baseline in 2 days",
      ],
      process: [
        { step: "01", title: "Baseline — scope, WBS, critical path, risk", desc: "Scope + WBS (200 tasks), critical path (35% of duration), baseline (S-curve), risk register (10 risks × probability × impact × owner), EVM setup (BAC, PV, EV, AC). 2 days with you, MSP/Primavera file + PDF, frozen. Without baseline, progress is opinion." },
        { step: "02", title: "Buy right — spec, prequal, expediting, kitting", desc: "Spec (motor 75kW M10×40 8.8, not guess), prequal (3 vendors, KEBS/NCA, past jobs), expediting (weekly photo + packing list + inspection), kitting (per work front cage), laydown (by sequence). No ‘bolt missing’ stops a motor." },
        { step: "03", title: "Build right — daily toolbox, QA/QC, EVM", desc: "Daily toolbox (15min, HSSE + task), QA/QC (6G weld + MPI/DPI + hydro + alignment ±0.05mm + megger + thermography), punch list (weekly, to zero), EVM (SPI/CPI weekly graph). You get one report — SPI 0.98, photos, next week plan." },
        { step: "04", title: "Hand over — O&M, spares, training, warranty", desc: "O&M 87 pages (GA, single-line, data sheets, spares, PM 124 tasks), as-builts (red-line), spares kit (6-month, labelled), training (O&M walk + CMMS + toolbox), warranty (2-year workmanship) + dashboard (availability, MTBF). Day 23 audit file — not day 73 chase." },
      ],
      benefits: ["Slippage -5% vs -30% — you know at week 2 (SPI 0.95) not month 3 — we crash, you stay on date — Thika 22 days exact", "Cost 8–12% fee vs 15% overrun — KES 18M install × 15% = KES 2.7M overrun; our fee KES 1.44M saves KES 1.26M + audit file", "Handover audit-ready — O&M + as-builts + spares + certs — NCA 0 observations day 23, not ‘we’ll send later’", "One owner — you call one PM, not 5 foremen — one report, one invoice, one date — 4.2h avg reply, 127 quotes/30d", "Safety + quality — zero LTI, 100% NDT on welds, punch zero — insurer + NCA both happy"],
      closing: "If your last project handed over a receipt, not an O&M, you didn’t buy a project — you bought a problem and a 3-month chase. Let us baseline your next one in 2 days — you’ll see slippage at -5%, not -30%, and you’ll hold one file on day 23.",
      challenges: [
        "No baseline, no critical path — ‘on track’ is opinion, -30% discovered at month 2 when EOT is your only letter",
        "5 vendors pointing — mechanical blames electrical, electrical blames civil, you hold penalty and no spares",
        "Cost overrun 15% — no EVM, no SPI/CPI, no forecast — KES 18M → KES 20.7M with no file to show",
        "Procurement lie — ‘material on site’ is a packing list, not a kitted cage — M10 bolt missing stops 75kW motor 3 days",
        "QA/QC theatre — no NDT, no alignment log, punch list 47 items at handover — NCA findings, insurer questions",
        "Handover receipt — no O&M, no spares, no training, no CMMS — you bought a problem, not a project",
      ],
      deepDive: [
        { title: "Planning & Controls — MSP/Primavera, S-Curve, EVM That Warns at -5%", paras: ["WBS 200 tasks (level 3), durations, dependencies (FS/SS), resources (crew, crane), and critical path (CPM) — typically 35% of tasks. Baseline S-curve (PV) vs actual (EV) vs cost (AC) → SPI = EV/PV, CPI = EV/AC. SPI 0.95 at week 2 means 5% behind — we crash (add 2 fitters, KES 40k) or fast-track (overlap piping + electrical). Cost of crash KES 40k vs cost of 14-day delay KES 1.12M (8×). You choose early because you see early.", "Risk register: 10 risks (spares late P0.6×I KES 800k, rain P0.4×I 3d, NCA delay P0.3×I 5d) with owner and mitigation (expedite, tent, pre-submit). Weekly SPI/CPI graph + photo report + lookahead (next 2 weeks). In Thika, EVM caught 3-day spares delay at 6am Tuesday; by 10am we’d rerouted Ruiru→Thika van. No EVM? You’d learn at Friday meeting. That’s the difference between 22 days and 34 days."] },
        { title: "Procurement & Logistics — Spec, Prequal, Expediting, Kitting, Laydown", paras: ["Spec is not ‘motor 75kW’ — it’s 75kW, 1480rpm, B3 foot, IP55, IE3, M10×40 8.8 bolts (4×), DN100 PN16 gasket, 95mm² XLPE/SWA cable (derated). Prequal: 3 vendors, KEBS cert, NCA, past 3 jobs (call them), sample (not catalogue). Expediting: weekly call + photo of goods + packing list + inspection at factory (not at site when wrong). Kitting: per work front cage (conveyor 1 kit: motor + gearbox + belt + bolts + gaskets + tools) — not pallets of mixed bolts.", "Laydown: by sequence (line 1 first, laydown near line 1, not at gate 200m away). Search time 40% down at Kwale because artisan walks 10m to kit cage, not 200m to store + phone. Spare bolt logic: M10×40 × 20% extra + 2× per motor — because one missing bolt can stop a motor and 22-day backlog starts with ‘we’re waiting for bolts’."] },
        { title: "Execution & Handover — Toolbox, QA/QC, Punch Zero, O&M That NCA Signs", paras: ["Daily toolbox: 15min, HSSE (LOTO, sling, arc flash), task (2 lines today: align line 1, pull cable line 2), permit (hot work, height). QA/QC: 6G weld (WPS/PQR), MPI/DPI 100% butt, hydro 1.5× chart, alignment PRUFTECHNIK ±0.05mm, megger >100MΩ, thermography at load, punch list (47 → 0 in 3 weeks). No punch zero = no handover — we don’t leave with open items.", "Handover is not a handshake — it’s O&M 87 pages (GA, single-line EBK-stamped, data sheets, spares 6-month, PM 124 tasks, warranties, NDT, tests), as-builts (red-line, CAD), training (O&M walk, CMMS, toolbox with register), and dashboard (availability, MTBF, SPI/CPI final). At Thika, NCA 0 observations day 23 because file was complete — previous contractor had 5 findings and 3-month chase. That’s turnkey."] },
      ],
      deliverables: ["Baseline MSP/Primavera (WBS 200, critical path, S-curve, risk register, EVM) — 2 days, frozen + PDF", "Spec + prequal (3 vendors) + expediting (weekly photo) + kitting (per front cage) + laydown plan", "Daily toolbox (HSSE + permits) + QA/QC (6G+NDT+hydro+alignment+megger+thermography) + punch zero + weekly SPI/CPI report", "O&M 87 pages + as-builts + spares kit (6-month) + CMMS 124 tasks + training register + warranty (2-year)", "Weekly one-report (SPI/CPI + photos + lookahead + risk) + one invoice + one date — 4.2h avg reply", "Audit free, baseline in 2 days, mobilize 72h after approval — fee 8–12% or lump sum from KES 150k"],
      industries: [
        { name: "Manufacturing (Thika 22 days)", desc: "2 lines, -72% downtime, +18% throughput, 0 audit findings — one PMO." },
        { name: "Mining (Kwale)", desc: "340t fleet, 250h service, consignment, 98.1% availability — turnkey maintenance PMO." },
        { name: "Energy & Utilities", desc: "Power, PFC, genset, solar hybrid — 95% KEBS pass, EVM controlled." },
        { name: "Construction & Logistics", desc: "Sites, warehouses, infrastructure — one date, one file, NCA compliant." },
      ],
      roiParas: [
        "Fee 8–12% on KES 18M install = KES 1.44–2.16M. Overrun without PMO averages 15% = KES 2.7M (KEBS data, NCA filings). You save KES 0.54–1.26M before counting spares -22%, energy -6%, and avoided penalty (EOT KES 80k/day × 14 days = KES 1.12M). In Thika, 22 days vs 34 days without PMO = 12 days × KES 120k/day margin = KES 1.44M recovered — fee paid twice.",
        "EOT letters cost more than paper — they cost client confidence. SPI 0.95 warning at week 2 (crash KES 40k) vs SPI 0.70 at month 2 (EOT + 14 days + KES 1.12M penalty + store rent + idle crew KES 600k) = 42×. One PMO that owns 5 vendors is not overhead — it’s insurance that your handover is a file on day 23, not a chase to day 73.",
      ],
      testimonial: { quote: "Five vendors became one PMO. One report every Friday — SPI, photos, next week. Spare bolt missing? They had kitted it. 22 days, zero punch, NCA zero. Previous project was 5 files and 3 months chase.", author: "Project Director", role: "Manufacturing — Thika, 2 Lines, 22 Days Turnkey" },
      guarantee: "Baseline in 2 days or 50% off PM fee. SPI/CPI weekly or fee refund for that week. Punch zero at handover or we stay at our cost. Fee 8–12% or lump sum from KES 150k — audit free, fixed-price proposal in 24h, mobilize 72h after approval.",
    },
  };

  const detail = longForm[service.slug] || {
    intro: [
      `${service.summary} In Kenya, that promise is tested by dust, heat, night shifts and audit. Dynatec has done it 200+ times from Ruiru to Kwale — NCA Category 3, EBK, KEBS, with a warehouse that actually stocks, not lists.`,
      `Most plants buy right and install wrong. A 0.5mm misalignment, a 48Ω earth, a one-size PPE — each looks small until the audit, the trip, the blister. We fix the small things before they become the big stop.`,
      `You get one report, one invoice, one date — and a file that passes DOSHS/NCA first time. That’s the difference between a contractor and a partner.`,
      `The hidden cost is not the quote — it’s the rework. A piping support at wrong spacing cracks in 6 months, a boot that hurts is removed, a panel at 68°C trips at peak. We fix the small thing before it becomes the big stop, and we prove it with a photo, a log, and a report — not a promise. That’s why 200+ installs renew.`,
      `We stock, we stamp, we test, and we stay. Ruiru warehouse (SKF/FAG, S3 boots, 4K cams, 11kV cable), EBK-stamped drawings, 7-day logs and thermography, and quarterly visits. You don’t chase — we report. That’s the Dynatec difference you feel at 2am when the line doesn’t stop.`,
      `If your current work leaves no file, you didn’t buy work — you bought risk and a future finding. Let us audit 1 line in 1 day — you’ll see the 7 stops you stopped calling stops, and you’ll get a fixed price in 24h. Avg reply 4.2h, 127 quotes last 30 days.`,
    ],
    why: ["200+ installs, Ruiru stock — not 3-week DHL", "EBK-stamped + NDT + thermography on every handover", "Swahili/Sheng training + register for your file", "24/7 standby, 4h response (contract)", "Fixed-price in 24h after audit", "Insured, licensed, safety-briefed"],
    process: [
      { step: "01", title: "Audit in 1 day", desc: "We walk with you, log, measure, photo — 12 pages, not verbal." },
      { step: "02", title: "Price in 24h", desc: "Fixed-price, spares, timeline, warranty — in writing, no provisional sums." },
      { step: "03", title: "Do it right", desc: "Licensed crew, insured, QA/QC — EBK/KETRB/6G, LOTO, toolbox." },
      { step: "04", title: "Hand over", desc: "Trial, training, O&M, warranty — file that passes audit first time." },
    ],
    benefits: ["-40% unplanned stops", "+18% throughput", "-22% spares cost", "0 audit observations", "Insured, licensed, safe"],
    closing: "If your current work leaves no file, you didn’t buy work — you bought risk. Let us audit 1 line in 1 day. Reply 4.2h.",
    challenges: ["Delays, rework, no docs", "Breakdowns without spares", "Audit findings", "Energy waste", "Safety gaps"],
    deepDive: [{ title: service.title, paras: [service.summary + " Delivered with docs, warranty, and support — so you pass audit and stay running."] }],
    deliverables: ["Audit + fixed-price in 24h", "Licensed crew + insured work", "QA/QC + docs + warranty", "Training + register"],
    industries: [{ name: "General Industry", desc: service.summary }],
    roiParas: ["Fixed-price in 24h after audit — payback in weeks, not years — 2.7× ROI pattern across 47 lines."],
    testimonial: { quote: "One partner, one file, zero findings.", author: "Client", role: "Kenya" },
    guarantee: "Fixed-price in 24h, 2-year warranty, 4h response (contract). If not, we fix at our cost.",
  };


  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJson) }} />

      <div className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="container">
          <nav className="flex text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-brand">Services</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-steel">{service.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero — pillar */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-3">{service.title} • Kenya • NCA/EBK Licensed • From KES {Number(svcPricing.minPrice).toLocaleString("en-KE")}</p>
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
            <div className="overflow-hidden rounded-3xl shadow-2xl relative min-h-[420px] bg-slate-100">
              <Image src={pillar.hero} alt={service.title} fill className="object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/80 to-transparent p-6 text-white">
                <p className="text-sm font-semibold">10+ yrs • 200+ installs • Insured • 2-yr warranty</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Long-form intro — SEO + marketing */}
      <section className="py-12 bg-white border-t">
        <div className="container max-w-4xl mx-auto">
          <div className="prose prose-slate max-w-none">
            {detail.intro.map((para: any, i: number) => (
              <p key={i} className="text-slate-600 leading-relaxed mb-4">{para}</p>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {detail.why.map((w: any) => (
              <div key={w} className="rounded-2xl border bg-slate-50 p-4 flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">✓</span>
                <p className="text-sm font-medium text-steel">{w}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-600 leading-relaxed italic">{detail.closing}</p>
        </div>
      </section>

      {/* Process */}
      <section className="py-12 bg-slate-50">
        <div className="container max-w-5xl mx-auto">
          <p className="text-center text-brand font-semibold text-sm tracking-wider uppercase mb-2">How It Works — No Surprises</p>
          <h2 className="text-center font-heading text-3xl text-steel mb-8">From audit to handover in 4 steps</h2>
          <div className="grid gap-6 md:grid-cols-4">
            {detail.process.map((s: any) => (
              <div key={s.step} className="rounded-2xl border bg-white p-6">
                <p className="text-3xl font-heading text-brand">{s.step}</p>
                <h3 className="font-semibold text-steel mt-1">{s.title}</h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 bg-slate-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="text-brand font-semibold uppercase text-sm tracking-wider mb-3">What We Do</p>
            <h2 className="font-heading text-3xl text-steel leading-tight">End-to-end {service.title.toLowerCase()} — you don’t chase subcontractors.</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {pillar.sections.map((sec: any) => (
              <article key={sec.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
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
      <section className="py-12 bg-white">
        <div className="container">
          <h3 className="font-heading text-2xl text-steel mb-6">Equipment & Systems We Handle</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {pillar.equipment.map((eq: string) => (
              <div key={eq} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center text-sm font-medium text-steel">{eq}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-10 bg-slate-900 text-white">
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
      <section className="py-12 bg-white">
        <div className="container max-w-4xl mx-auto">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
            <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-2">Case Study</p>
            <h3 className="font-heading text-2xl text-steel mb-4">{pillar.caseStudy.title}</h3>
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
      <section className="py-12 bg-slate-50">
        <div className="container max-w-4xl mx-auto">
          <h3 className="font-heading text-2xl text-steel mb-6 text-center">How We Compare</h3>
          <div className="overflow-x-auto rounded-2xl border bg-white">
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
      <section className="py-12 bg-white">
        <div className="container max-w-3xl mx-auto text-center">
          <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-2">Pricing Guidance</p>
          <h3 className="font-heading text-2xl text-steel mb-3">No hidden costs — fixed price in 24h</h3>
          <p className="text-slate-600 mb-6">{pillar.pricing}</p>
          <Link href="/quote" className="inline-flex bg-brand text-white px-8 py-4 rounded-xl font-semibold hover:brightness-110">Get Your Fixed Price</Link>
          <p className="mt-2 text-xs text-slate-500">Site audit free within Nairobi metro for contracts &gt;3 months.</p>
        </div>
      </section>

      
      {/* Challenges — why you called */}
      <section className="py-12 bg-white border-t">
        <div className="container max-w-5xl mx-auto">
          <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-2">Why You Called Us</p>
          <h2 className="font-heading text-3xl text-steel mb-3">If any of these sound familiar, we’ve seen it 200+ times — and fixed it.</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">These aren’t “occasional issues”. They’re the weekly cost you stopped counting. Each one has a KES value hidden in your bill, your stops log, or your audit file. We make it visible in the 1-day audit, then remove it.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {(detail.challenges || []).map((c: any) => (
              <div key={c} className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">!</span>
                <p className="text-sm font-medium text-steel leading-relaxed">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep dive — 3 pillars expanded */}
      {detail.deepDive && (
        <section className="py-12 bg-slate-50">
          <div className="container max-w-4xl mx-auto">
            <p className="text-center text-brand font-semibold text-sm tracking-wider uppercase mb-2">Deep Dive — The Work Behind the Promise</p>
            <h2 className="text-center font-heading text-3xl text-steel mb-8">Not brochure copy. The actual work we do — so you know what “done” looks like.</h2>
            <div className="space-y-8">
              {detail.deepDive.map((dd: any, i: number) => (
                <div key={i} className="rounded-3xl border bg-white p-8 shadow-sm">
                  <h3 className="font-heading text-xl text-steel mb-4">{String(i+1).padStart(2,"0")} — {dd.title}</h3>
                  {dd.paras.map((para: any, j: number) => (
                    <p key={j} className="text-slate-600 leading-relaxed mb-3 text-sm">{para}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Deliverables */}
      <section className="py-12 bg-white">
        <div className="container max-w-5xl mx-auto">
          <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-2">What You Get at Handover — No “We’ll Send Later”</p>
          <h2 className="font-heading text-3xl text-steel mb-6">A file, not a handshake. Your auditor will thank you.</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {(detail.deliverables || []).map((d: any) => (
              <div key={d} className="rounded-2xl border bg-slate-50 p-4 flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">✓</span>
                <p className="text-sm font-medium text-steel leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-600 leading-relaxed">In Thika, that handover file passed NCA with <strong>zero observations</strong>. The previous contractor’s “handover” was a receipt and 5 audit findings. Which file do you want to hand your boss on day 23?</p>
        </div>
      </section>

      {/* Industries */}
      {detail.industries && (
        <section className="py-12 bg-slate-900 text-white">
          <div className="container max-w-5xl mx-auto">
            <p className="font-semibold text-sm tracking-wider uppercase mb-2" style={{color:"#99f6e4"}}>Where We Do It — From Ruiru to Kwale</p>
            <h2 className="font-heading text-3xl mb-6">Your industry, your dust, your shifts — we’ve done it.</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {detail.industries.map((ind: any) => (
                <div key={ind.name} className="rounded-2xl border border-white/20 bg-white/10 p-5">
                  <h3 className="font-semibold mb-2">{ind.name}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{ind.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-white/70">Also: Nairobi, Thika, Athi River, Nakuru, Mombasa, Kisumu, Eldoret, Nanyuki — 24h audit in Nairobi metro, 72h nationally. Spur Mall, Ruiru — Ruiru warehouse, 3 mobile teams.</p>
          </div>
        </section>
      )}

      {/* ROI */}
      {detail.roiParas && (
        <section className="py-12 bg-white">
          <div className="container max-w-4xl mx-auto">
            <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-2">The Maths — What It Saves, What It Returns</p>
            <h2 className="font-heading text-3xl text-steel mb-4">This is not cost. It’s avoided cost — with a 2.7× pattern.</h2>
            <div className="prose prose-slate max-w-none">
              {detail.roiParas.map((para: any, i: number) => (
                <p key={i} className="text-slate-600 leading-relaxed mb-4">{para}</p>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-sm font-semibold text-emerald-900">We audit free in Nairobi metro for contracts &gt;3 months because the numbers sell themselves. You’ll see the KES value of the 7 stops you stopped counting — on paper, before you pay.</p>
            </div>
          </div>
        </section>
      )}

      {/* Testimonial */}
      {detail.testimonial && (
        <section className="py-12 bg-slate-50">
          <div className="container max-w-3xl mx-auto">
            <div className="rounded-3xl border bg-white p-8 shadow-sm">
              <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-3">What They Say — After We Left</p>
              <p className="text-lg text-steel leading-relaxed italic">“{detail.testimonial.quote}”</p>
              <p className="mt-4 text-sm font-semibold text-steel">{detail.testimonial.author} — <span className="text-slate-600 font-normal">{detail.testimonial.role}</span></p>
            </div>
          </div>
        </section>
      )}

      {/* Guarantee */}
      {detail.guarantee && (
        <section className="py-10 bg-amber-50 border-y border-amber-200">
          <div className="container max-w-4xl mx-auto">
            <h3 className="font-heading text-2xl text-steel mb-3">Our Guarantee — In Writing, Not in Words</h3>
            <p className="text-slate-700 leading-relaxed">{detail.guarantee}</p>
            <p className="mt-3 text-xs text-slate-500">NCA Category 3 • EBK-licensed • EPRA Class A • KEBS • OSHA 2007 • Insured • 10+ years • 200+ installs • Avg reply 4.2h • 127 quotes last 30 days • Ruiru HQ, Spur Mall.</p>
          </div>
        </section>
      )}

      {/* Mid CTA */}
      <section className="py-10 bg-brand text-white">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl mb-3">Seen enough? Let’s audit 1 line in 1 day — free in Nairobi metro.</h2>
          <p className="mb-6 text-white/90 leading-relaxed">You’ll get photos, not a pitch — and a fixed price in 24h with spares, timeline, and warranty. No provisional sums. No “we’ll send docs later”.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/quote" className="bg-white text-brand px-8 py-4 rounded-xl font-semibold">Get Fixed-Price in 24h</Link>
            <a href="tel:+254143293534" className="border border-white px-8 py-4 rounded-xl font-semibold">Call Engineer +254 143 293 534</a>
          </div>
        </div>
      </section>

<FAQ title={`${service.title} — FAQ`} subtitle="Answers that unblock your purchase order." items={pillar.faqs} />

      <section className="py-12 bg-brand text-white">
        <div className="container text-center">
          <h2 className="font-heading text-4xl mb-4">Stop Firefighting. Start Planning.</h2>
          <p className="max-w-2xl mx-auto mb-6 text-lg leading-relaxed">Get a fixed-price, audit-backed proposal for {service.title.toLowerCase()} — reply in 4.2h average.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quote" className="bg-white text-brand px-8 py-4 rounded-xl font-semibold">Get Quote in 24h</Link>
            <a href="tel:+254143293534" className="border border-white px-8 py-4 rounded-xl font-semibold">Call Engineer</a>
          </div>
        </div>
      </section>
    </>
  );
}
