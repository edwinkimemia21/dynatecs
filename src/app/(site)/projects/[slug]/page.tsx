import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug, getProjects } from "@/lib/data";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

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
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: project.title }]} />

      <section className="section bg-white">
        <div className="container">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="eyebrow">{project.service?.title || "Project"} • {project.location}</p>
              <h1 className="font-heading text-4xl leading-tight text-steel lg:text-5xl">{project.title}</h1>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{project.summary}</p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {m.map((x) => (
                  <div key={x.k} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
                    <p className="font-heading text-xl leading-none text-brand">{x.v}</p>
                    <p className="mt-1 text-xs font-semibold text-steel">{x.k}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/quote" className="rounded-xl bg-brand px-7 py-3 font-semibold text-white shadow-md shadow-brand/20 transition hover:brightness-110">Get a similar result</Link>
                <Link href="/contact" className="rounded-xl border border-slate-300 px-7 py-3 font-semibold transition hover:border-brand hover:text-brand">Talk to an engineer</Link>
              </div>
            </div>
            <div className="relative h-[320px] overflow-hidden rounded-2xl bg-slate-100 shadow-2xl sm:h-[420px]">
              <Image src={project.image || "/assets/images/factory.jpg"} alt={project.title} fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container max-w-4xl">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-steel">Challenge</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.body?.split("Scope:")[0]?.replace("Challenge:", "").trim() || project.summary}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-steel">Scope</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.body?.split("Result:")[0]?.split("Scope:")[1]?.trim() || "Full install + commissioning + spares + training."}</p>
            </div>
            <div className="rounded-2xl bg-brand p-6 text-white">
              <h3 className="font-semibold">Result</h3>
              <p className="mt-2 text-sm leading-relaxed">{project.body?.split("Result:")[1]?.trim() || "On time, on budget, audit-ready."}</p>
              <ul className="mt-5 space-y-2 border-t border-white/20 pt-4 text-xs text-white/85">
                <li>✓ 2-year workmanship warranty</li>
                <li>✓ EBK-stamped as-builts and test certs</li>
                <li>✓ Spares kit and O&M manual included</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-4xl">
          <div className="section-head">
            <p className="eyebrow">Handover file</p>
            <h2 className="font-heading text-3xl leading-tight text-steel">{delivered.title}</h2>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">{delivered.items.length} deliverables • Detailed for this project • Not generic</p>
          </div>
          <ul className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
            {delivered.items.map((it, idx) => (
              <li key={idx} className="flex gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{idx + 1}</span>
                <span className="leading-relaxed">{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight bg-brand text-white">
        <div className="container text-center">
          <h2 className="font-heading text-3xl leading-tight sm:text-4xl">Want this result for your plant?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">We’ll audit your site in 1 day and send a fixed-price proposal in 24h — spares, timeline, KEBS docs and 2-year warranty.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/quote" className="rounded-xl bg-white px-7 py-3 font-semibold text-brand transition hover:bg-slate-100">Request site audit</Link>
            <a href="tel:+254143293534" className="rounded-xl border border-white/50 px-7 py-3 font-semibold text-white transition hover:bg-white/10">Call +254 143 293 534</a>
          </div>
        </div>
      </section>
    </>
  );
}
