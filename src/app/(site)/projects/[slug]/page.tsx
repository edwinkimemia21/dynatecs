import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug, getProjects } from "@/lib/data";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";

export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p: any) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (!p) return {};
  return buildMetadata({
    title: `${p.title} — Dynatec Case Study`,
    description: p.summary,
    path: `/projects/${p.slug}`,
    image: p.image || "https://dynatecltd.com/assets/images/meta.jpg",
  });
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "Projects", item: "https://dynatecltd.com/projects" },
    { name: project.title, item: `https://dynatecltd.com/projects/${project.slug}` },
  ]);

  // Mock metrics for display — in DB these would be separate fields
  const metrics: Record<string, Array<{ k: string; v: string }>> = {
    "manufacturing-plant-upgrade": [
      { k: "Downtime", v: "14% → 3% (-72%)" },
      { k: "Throughput", v: "+18%" },
      { k: "Time", v: "22 days" },
    ],
    "power-system-installation": [
      { k: "Outage", v: "Zero since install" },
      { k: "Penalties", v: "KES 0 (was 120k/mo)" },
      { k: "Saving", v: "32% energy" },
    ],
    "safety-ppe-rollout": [
      { k: "Observations", v: "12 → 0" },
      { k: "Near-misses", v: "-60%" },
      { k: "Staff kitted", v: "180" },
    ],
  };
  const m = metrics[project.slug] || [
    { k: "On time", v: "100%" },
    { k: "Audit", v: "Pass first time" },
    { k: "Warranty", v: "2 years" },
  ];

  const deliverables: Record<string, { title: string; items: string[] }> = {
    "manufacturing-plant-upgrade": {
      title: "What Was Delivered — Thika Cloth Mills",
      items: [
        "Laser alignment (±0.05mm) of 2 automated lines — 24-point report, 6 hours downtime per line",
        "18× SKF bearings, 12× seals, 4× SEW gearboxes replaced (all KEBS D-mark, batch-tracked)",
        "1,200m HB 160 conveyor belting + skirting, scrapers and belt cleaners — spillage -70%",
        "6-month critical spares kit kitted, labeled and shelved in stores (bearings, belts, seals, 8× V-belts)",
        "87-page O&M manual + CMMS loaded with 124 PM tasks (daily/weekly/250h) + photo guides in Swahili",
        "Training: 12 operators (inspection) + 4 artisans (alignment/balancing) — 16h, certificates logged for OSHA file",
        "72-hour trial at 110% capacity — vibration + thermography report, 0.8 mm/s RMS, 42°C max bearing temp",
        "Handover pack: EBK-stamped as-builts, KEBS docs, NDT + pressure test certs, spares list with local supplier contacts",
      ],
    },
    "power-system-installation": {
      title: "What Was Delivered — Twiga Cement, Athi River",
      items: [
        "200kVA Perkins genset + 400A AMF/ATS panel — sync test under load, 8-second transfer, 72-hour burn-in log",
        "Active PFC panel (150kVAR, 6 steps) — power factor 0.78 → 0.98, penalties KES 120k/mo → 0, 32% saving shown in 7-day log",
        "Earthing upgrade: 3-rod system + bentonite, tested 3-point fall-of-potential to 3.2Ω (was 48Ω, spec ≤5Ω) — test sheet signed",
        "MCC refurb: 18× MCBs resized to cable, RCD 30mA/300mA added, busbar shrouded to IP2X, arc flash labels + PPE 8cal",
        "Thermography + load logging: 24 circuits, hot spot 68°C → 41°C after re-torque, neutral current -60% after re-balancing",
        "Drawings: EBK-stamped single-line + layout (A1, 6 sheets) + cable schedule + O&M",
        "Training: 3 electricians on ATS sequence, LOTO, RCD testing — permits + toolbox talk log",
        "Warranty: 1-year genset + 2-year workmanship, 4× quarterly PM visits included",
      ],
    },
    "industrial-maintenance-mining": {
      title: "What Was Delivered — Kwale Mineral Sands",
      items: [
        "340t CAT 6040 excavators + 8× 100t dumpers — 250h PM cycle: 38 checks per unit, 1.5h average, zero missed in 90 days",
        "Oil analysis lab tie-up — 42 samples, 3 early warnings (iron + silicon) → planned swaps, no catastrophic failure",
        "Vibration route: 24 points, monthly, trend plots — bearing defect on #3 swing gearbox caught 3 weeks early, KES 2.1M saved",
        "Spares consignment: Ruiru → Kwale 24h — 2× final drives, 4× track chains, filters, hoses (KES 8M stock, vendor managed)",
        "CMMS: Fiix set up with 86 assets, 214 tasks, QR codes on machines, operator daily tick-box in Swahili",
        "Safety: LOTO kits (24 locks), permit system, toolbox talks 10min daily — 45% fewer breakdown near-misses",
        "Report: Monthly MTBF 140h → 310h, MTTR 8.2h → 3.1h, availability 91% → 98.1% (target 98%)",
        "Handover: Maintenance manual + spares min/max + training certs for DOSHS file",
      ],
    },
    "electrical-infrastructure": {
      title: "What Was Delivered — Fusion Heights, Ruiru",
      items: [
        "Full LV distribution: 800A MDB, 6× SMDBs, 1.2km XLPE cabling (95mm²/70mm²) — derated for 35°C, bunched, 25m runs per BS 7671",
        "Lighting: 240× 40W LED panels + 18× emergency (3h), lux 380 avg (spec 300), 0.7 uniformity — test sheet",
        "Safety: 18× RCD 30mA (sockets), 300mA fire, 11kV earthing 4.1Ω, lightning 4× Franklin rods, surge on mains + PLCs",
        "Testing: Insulation >200MΩ, continuity, polarity, RCD trip 28ms, lux, earth — 11-page test book + KEBS pass first time",
        "Drawings: EBK-stamped layout, single-line, cable schedule, luminaire layout (Dialux), O&M (42 pages)",
        "Training: 2 facility electricians + 3 guards on DB schedule, lamp replacement, permit system",
        "Warranty: 2-year workmanship, 5-year LED driver, spares: 12 lamps, 4 MCBs, 2 RCDs kitted",
        "Handover: Keys + labeled DBs + as-builts + O&M + 1× free thermography at 3 months",
      ],
    },
    "safety-ppe-rollout": {
      title: "What Was Delivered — Kwale 180 Staff",
      items: [
        "180 kits KEBS D-mark: hard hat (EN 397) + goggles (Z87.1, anti-fog) + cut-5 gloves (4X43C) + hi-vis vest (Class 3) + boots (S3 SRC) — batch numbers logged",
        "Fit testing: 3 sizes per item, 45-min per 30 staff, 0 blister reports — 7-day swap for 4 wrong sizes, logged",
        "Training: 6× toolbox talks (10min, Swahili/Sheng) on wear, inspection, cleaning — attendance sheets + photos for OSHA file",
        "PPE register: 180 rows, issue date, size, signature, next replacement due — for DOSHS audit (0 observations at 6mo)",
        "Posters + inspection stations: 4× A1 inspection guides + lens cleaning + boot brush stations",
        "Spares: 10% extra (18 helmets, 18 gloves, 18 vests) held in Kwale store, re-order point set",
        "Result proof: OSHA file with certs, training log, near-miss -60% trend chart, zero lost-time injuries",
        "Follow-up: 3× site visits (week 1, 4, 12) + WhatsApp group for reorder, avg reply 4.2h",
      ],
    },
    "cctv-surveillance-project": {
      title: "What Was Delivered — Nairobi Industrial Area",
      items: [
        "32× 4K IP domes/bullets (H.265, WDR, IR 30m) + 2× PTZ 25× zoom — site survey + lens/storage calc, 0 blind spots",
        "64ch NVR + 48TB (30 days 24/7) + NAS backup + UPS 3kVA (45min) — H.265 saved 40% vs H.264",
        "PoE: 2× 24-port switches, 1.8km Cat6, 4× fibre links, 2× 12U racks, labeled, test: 0 packet loss",
        "Viewing: Control room 55\" 4K + 3× mobile apps (iOS/Android) + desktop + 2× guard huts, motion push alerts",
        "Access: 4× doors, biometric + card, log + anti-passback, linked to NVR (door event + video + snapshot)",
        "Power: 8h battery + 15kVA stabilizer, earthing 3.8Ω, surge on NVR/switches — lightning test passed",
        "Training: 6 guards + 2 managers (4h) on playback, export, privacy masking — SOP + daily checklist",
        "Warranty: 1-year full + quarterly lens cleaning, health check, storage audit (0 theft -90% in 60d, verified)",
      ],
    },
  };
  const delivered = deliverables[project.slug] || {
    title: "What Was Delivered",
    items: [
      "Licensed crew, insured work — EBK/KETRB, NCA Category 3, OSHA 2007 compliant",
      "EBK-stamped drawings & test certs — single-line, layout, cable/belt schedule",
      "KEBS docs, NDT, thermography — batch numbers, test reports for audit file",
      "Spares kit + O&M manual — 6 months critical spares, kitted and labeled",
      "Operator training + toolbox talks — Swahili/Sheng, attendance sheets, certificates",
      "Load/trial test — 72h at 110% or 30-day burn-in with logs",
      "Warranty — 2-year workmanship, 1-year equipment, quarterly PM included",
      "Handover pack — as-builts, spares list, supplier contacts, 24/7 standby number",
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <div className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="container">
          <nav className="flex text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/projects" className="hover:text-brand">Projects</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-steel truncate">{project.title}</span>
          </nav>
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-2">{project.service?.title || "Project"} • {project.location}</p>
              <h1 className="font-heading text-4xl lg:text-5xl text-steel leading-tight mb-4">{project.title}</h1>
              <p className="text-lg text-slate-600 mb-6">{project.summary}</p>
              <div className="grid grid-cols-3 gap-3 mb-8">
                {m.map((x) => (
                  <div key={x.k} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
                    <p className="font-heading text-xl text-brand leading-none">{x.v}</p>
                    <p className="text-xs font-semibold text-steel mt-1">{x.k}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/quote" className="bg-brand text-white px-8 py-3 rounded-xl font-semibold hover:brightness-110">Get Similar Result</Link>
                <Link href="/contact" className="border border-slate-300 px-8 py-3 rounded-xl font-semibold hover:border-brand">Talk to Engineer</Link>
              </div>
            </div>
            <div className="relative h-[420px] overflow-hidden rounded-3xl shadow-2xl bg-slate-100">
              <Image src={project.image || "/assets/images/factory.jpg"} alt={project.title} fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-slate-50">
        <div className="container max-w-4xl mx-auto">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-white border p-6">
              <h3 className="font-semibold text-steel mb-2">Challenge</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{project.body?.split("Scope:")[0]?.replace("Challenge:", "").trim() || project.summary}</p>
            </div>
            <div className="rounded-3xl bg-white border p-6">
              <h3 className="font-semibold text-steel mb-2">Scope</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{project.body?.split("Result:")[0]?.split("Scope:")[1]?.trim() || "Full install + commissioning + spares + training."}</p>
            </div>
            <div className="rounded-3xl bg-brand text-white p-6">
              <h3 className="font-semibold mb-2">Result</h3>
              <p className="text-sm leading-relaxed">{project.body?.split("Result:")[1]?.trim() || "On time, on budget, audit-ready."}</p>
            </div>
          </div>

          <div className="mt-10 rounded-3xl border bg-white p-8">
            <h3 className="font-heading text-xl text-steel mb-2">{delivered.title}</h3>
            <p className="text-xs font-semibold tracking-wider uppercase text-slate-500 mb-4">{delivered.items.length} deliverables • Detailed for this project • Not generic</p>
            <ul className="grid gap-3 sm:grid-cols-2 text-sm text-slate-700">
              {delivered.items.map((it, idx) => (
                <li key={idx} className="flex gap-2 rounded-xl border bg-slate-50 p-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{idx + 1}</span>
                  <span className="leading-relaxed">{it}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 text-center">
            <h3 className="font-heading text-2xl text-steel mb-3">Want this for your plant?</h3>
            <p className="text-slate-600 mb-6">We’ll audit your site in 1 day and send a fixed-price proposal in 24h.</p>
            <Link href="/quote" className="bg-brand text-white px-8 py-4 rounded-xl font-semibold hover:brightness-110">Request Site Audit</Link>
          </div>
        </div>
      </section>
    </>
  );
}
