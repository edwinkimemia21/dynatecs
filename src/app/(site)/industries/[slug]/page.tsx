import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getIndustries, getIndustryBySlug, getProjects } from "@/lib/data";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { FAQ } from "@/components/site/FAQ";

export const revalidate = 3600;

export async function generateStaticParams() {
  const industries = await getIndustries();
  return industries.map((i: any) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = await getIndustryBySlug(slug);
  if (!ind) return {};
  return buildMetadata({
    title: `${ind.name} Engineering Solutions in Kenya | Dynatec`,
    description: ind.description || `Engineering services for ${ind.name} in Kenya — mechanical, electrical, maintenance, safety and PPE.`,
    path: `/industries/${ind.slug}`,
    image: ind.image || "https://dynatecltd.com/assets/images/meta.jpg",
  });
}

const industryPillars: Record<string, any> = {
  manufacturing: {
    hero: "/assets/images/fact.jpg",
    h1: "Manufacturing — Zero-Downtime Production Lines",
    sub: "For flour, cement, and packaging plants where 1 hour downtime = KES 500k. We keep your OEE 98%+ with PM done in Swahili.",
    pains: ["Line downtime 8–15% — 22-day backlog, missed supermarket OTIF", "Motor energy waste 15–30% on old drives, PFC penalties", "Spare parts stockouts — 3-week DHL, no warranty", "KEBS/NCA audit findings on rigging, alignment, docs"],
    services: ["Mechanical: conveyors, pumps, piping — laser ±0.05mm", "Electrical: MCC, VFDs, PFC — 32% saving shown in 7-day log", "Maintenance: vibration + thermography + oil — 30% fewer stops", "PPE: cut-5 gloves, S3 boots, helmets — fit-tested, 3 sizes"],
    regs: ["OSHA 2007", "KEBS KS 2942", "NCA Category 3", "EBK-licensed"],
    caseStudy: "manufacturing-plant-upgrade",
    ppeBundle: ["cut-level-5-gloves", "steel-toe-work-boots", "full-brim-hard-hat", "anti-fog-safety-goggles"],
    faqs: [
      { q: "What maintenance interval for manufacturing lines?", a: "Critical lines every 250h, auxiliary every 500h — with vibration and oil analysis. We set intervals after audit and load study. Thika: 14% → 3% downtime in 4 weeks." },
      { q: "Can you work without stopping production?", a: "Yes — phased shutdowns and night shifts. Most clients keep at least one line running. We plan with your production manager and hand over with spares kit + O&M." },
    ],
  },
  construction: {
    hero: "/assets/images/factory.jpg",
    h1: "Construction — NCA-Compliant Power & Zero-Theft Sites",
    sub: "For 5–30 floor builds where KPLC trips and night theft kill margin. We pass NCA first time and cut theft -90%.",
    pains: ["Site power trips — 63A DB on 100A load, no load study", "Theft on site — Ksh 2M/month, no evidence, insurance rejects", "OSHA observations — 12 → stop-work, no KEBS docs", "PPE non-wear — helmets off in heat, boots blister"],
    services: ["Electrical: site power, tower lighting, 80–200kVA gensets + ATS", "CCTV: 32× 4K + NVR 30-day + access + mobile — theft -90%", "PPE: helmets (EN 397), boots (S3 SRC), hi-vis (Class 3), harnesses (EN 361)", "Maintenance: pumps, mixers, vibrators — 250h mobile service"],
    regs: ["NCA", "OSHA Construction 2007", "KEBS PPE EN 397/20345", "EBK temporary works"],
    caseStudy: "cctv-surveillance-project",
    ppeBundle: ["full-brim-hard-hat", "steel-toe-work-boots", "class-3-hi-vis-vest", "full-body-harness"],
    faqs: [
      { q: "Do you supply NCA-compliant site power?", a: "Yes — EBK-stamped drawings, 7-day load log, test certs, and NCA docs. First-time pass >95%. Includes 4h response." },
      { q: "Can you install CCTV on active sites?", a: "Yes — night and weekend installs, PoE, no trenching across slab. Mobile viewing from day one, 30-day storage." },
    ],
  },
  "energy-utilities": {
    hero: "/assets/images/power.jpg",
    h1: "Energy & Utilities — Zero KPLC Penalties, 100% Uptime",
    sub: "For cement, milling, and water plants paying KES 120k+/mo in power factor penalties. We log, correct, and guarantee 0.",
    pains: ["KPLC power factor penalties 20–35% — PF 0.78, no PFC", "Genset not syncing — ATS fails, 8-min blackout, scrap", "Hot panels 68°C, trips, neutral burn — no thermography", "No earthing report — 48Ω (need ≤5Ω), audit fail"],
    services: ["Power: 11kV/415V, PFC 150kVAR 6-step, earthing 3.2Ω (was 48Ω)", "Backup: 200kVA Perkins + AMF/ATS 8s sync, burn-in log", "Maintenance: quarterly thermography + load balance", "Safety: arc 8cal, LOTO, RCD 30mA"],
    regs: ["EPRA", "EBK (Lic. A)", "IEEE 446", "KEBS + Energy Act"],
    caseStudy: "power-system-installation",
    ppeBundle: ["vented-safety-helmet", "electrical-insulating-gloves", "dielectric-safety-boots"],
    faqs: [
      { q: "Can you remove KPLC penalties?", a: "Yes — 7-day log, PFC sizing, install, re-measure. Guarantee: penalties 0 in 30 days or we re-size free. Most save 20–35%." },
      { q: "Do you do earth testing?", a: "3-point fall-of-potential, 3.2Ω cert. If >5Ω, we add rods + bentonite and re-test." },
    ],
  },
  mining: {
    hero: "/assets/images/skill.jpg",
    h1: "Mining — 98.1% Fleet Availability in Dust & Heat",
    sub: "For 100–340t excavators where 1% availability = KES 4M/month. We do 250h service in the pit, not in town.",
    pains: ["340t fleet availability <90% — 3 unscheduled stops/week", "Dust + vibration + heat — failures in 2 months, not 12", "MSD compliance — 12 observations, no docs", "PPE failures — boots delaminate, respirators leak"],
    services: ["Maintenance: 250h in-pit service, 38 checks, 1.5h avg", "Mechanical: hydraulics, undercarriage, ground engaging", "PPE: P3 respirators, S3 boots, harnesses — fit-tested", "Safety: MSD training + docs, LOTO, permits"],
    regs: ["Mining Act 2016", "OSHA", "MSD (Directorate)", "KEBS KS 2528"],
    caseStudy: "industrial-maintenance-mining",
    ppeBundle: ["half-mask-respirator", "steel-toe-work-boots", "high-nrr-earmuffs"],
    faqs: [
      { q: "What is availability on maintained fleets?", a: "98.1% on CAT 6040 (340t) with 250h PM + oil analysis (42 samples/90d). MTBF 140→310h, MTTR 8.2→3.1h. Measured." },
      { q: "Do you stock spares at Kwale?", a: "Consignment at site: 2× final drives, 4× chains, filters, hoses — KES 8M, vendor-managed, 24h Ruiru→Kwale." },
    ],
  },
  "logistics-warehousing": {
    hero: "/assets/images/house.jpg",
    h1: "Logistics & Warehousing — Forklifts & CCTV That Keep Moving",
    sub: "For 5,000-pallet warehouses where 1 forklift down = 12 trucks queued. We do mobile SLA.",
    pains: ["Forklift downtime — 2 days to get tech, no spares", "Racking damage — weekly, no inspection", "No CCTV — shrinkage 2%, no proof", "Energy waste — old fluorescents, no PFC"],
    services: ["Maintenance: forklifts (250h), conveyors, dock levelers — mobile", "CCTV + access: 32ch, ANPR, WMS link", "Electrical: LED 120lm/W + PFC", "PPE: hi-vis, composite hiker, helmets"],
    regs: ["OSHA Warehousing", "KEBS KS 1522", "NCA"],
    caseStudy: "cctv-surveillance-project",
    ppeBundle: ["class-3-hi-vis-vest", "composite-toe-hiker", "full-brim-hard-hat"],
    faqs: [{ q: "Can you maintain forklifts on site?", a: "Yes — mobile team, 250h service, spares kitting, QR + CMMS, 4h SLA. Call for SLA." }],
  },
  "healthcare-commercial": {
    hero: "/assets/images/hospital.jpg",
    h1: "Healthcare & Commercial — N+1 Power for Critical Loads",
    sub: "For hospitals and malls where power for theatre/cold room cannot fail. We do 7-day log + N+1 design.",
    pains: ["Power for critical loads — theatre on same DB as office, no ATS", "HVAC failures — chiller trip, theatre 28°C, cancel list", "No backup — 20-min blackout, vaccine cold chain risk", "Compliance — no test certs for MOH audit"],
    services: ["Electrical: UPS 40kVA N+1 + 200kVA genset + ATS 8s", "Maintenance: HVAC/chillers, pumps, medical gas — 250h", "Safety: PPE, signage, spill kits", "CCTV: access control, baby ward, pharmacy"],
    regs: ["MOH", "EBK", "OSHA", "PPB"],
    caseStudy: "electrical-infrastructure",
    ppeBundle: ["disposable-earplugs", "n95-ffp2-masks", "class-3-hi-vis-vest"],
    faqs: [{ q: "Do you do hospital power audits?", a: "Yes — 7-day log on critical DBs, N+1 recommendation, failover test under load. Report for MOH." }],
  },
  "oil-gas": {
    hero: "/assets/images/power.jpg",
    h1: "Oil & Gas — ATEX & Corrosion-Proof Installs",
    sub: "For depots and stations where 1 spark = shutdown. We do ATEX zones, stainless piping and FR PPE.",
    pains: ["ATEX zones — uncertified fittings, no gas detection, audit fail", "Corrosion — carbon pipe 2 years, not 10, leak risk", "Shutdown cost — 1 day = KES 3M, no spares", "Safety docs — no FR certs, respirator fit test"],
    services: ["Mechanical: 316L piping, vessels, NDT + passivation", "Electrical: ATEX Ex d/e, earthing, gas detection", "Safety: FR coveralls (CAT 2), half-masks, boots — fit-tested", "Maintenance: predictive — vibration + thermography in ATEX"],
    regs: ["Petroleum Act", "OSHA ATEX", "KEBS KS 1938", "EPRA"],
    caseStudy: "manufacturing-plant-upgrade",
    ppeBundle: ["flame-resistant-coverall", "half-mask-respirator", "steel-toe-work-boots"],
    faqs: [{ q: "Do you do ATEX installations?", a: "Yes — Zone 1/2 Ex d/e, gas detection, certs. ATEX log book + training." }],
  },
  government: {
    hero: "/assets/images/fact.jpg",
    h1: "Government — PPRA Audit-Ready Projects",
    sub: "For ministries and counties where audit query = surcharge. We deliver PPRA docs + performance bond + as-builts.",
    pains: ["Audit queries — no variation docs, no test certs", "Delayed projects — 6 months over, no EOT, penalty", "No docs — O&M missing, no spares", "Budget overruns — 15% no contingency, no EVM"],
    services: ["Project management: baseline, EVM, EOT, handover", "Electrical & mechanical: EBK-stamped, NCA", "PPE & safety: KEBS, training, register", "Maintenance: SLA, CMMS, quarterly thermography"],
    regs: ["PPRA", "NCA", "OSHA", "PFM Act"],
    caseStudy: "electrical-infrastructure",
    ppeBundle: ["class-3-hi-vis-vest", "full-brim-hard-hat", "steel-toe-work-boots"],
    faqs: [{ q: "Do you handle public procurement?", a: "Yes — PPRA compliant docs, performance bond 10%, EOT, and audit-ready files with test certs." }],
  },
};

export default async function IndustryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = await getIndustryBySlug(slug);
  if (!industry) notFound();

  const pillar = industryPillars[industry.slug] || industryPillars.manufacturing;
  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "Industries", item: "https://dynatecltd.com/industries" },
    { name: industry.name, item: `https://dynatecltd.com/industries/${industry.slug}` },
  ]);

  const projects = await getProjects();
  const related = projects.filter((p: any) => p.slug === pillar.caseStudy).slice(0, 1);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <div className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="container">
          <nav className="flex text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/industries" className="hover:text-brand">Industries</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-steel">{industry.name}</span>
          </nav>
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-2">Industry Focus • {industry.name}</p>
              <h1 className="font-heading text-4xl lg:text-5xl text-steel leading-tight mb-4">{pillar.h1 || `${industry.name} — Engineering That Keeps You Running`}</h1>
              <p className="text-lg text-slate-600 mb-6">{pillar.sub || `${industry.description} — mechanical, electrical, maintenance, safety and PPE, tailored for ${industry.name.toLowerCase()} regulations and shifts.`}</p>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 mb-6">
                <p className="text-sm font-semibold text-amber-900">Top pains we solve for {industry.name}:</p>
                <ul className="mt-2 space-y-1 text-sm text-amber-800">
                  {pillar.pains.map((p: string) => <li key={p}>• {p}</li>)}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/quote" className="bg-brand text-white px-8 py-3 rounded-xl font-semibold hover:brightness-110">Get {industry.name} Assessment</Link>
                <Link href={`/projects/${pillar.caseStudy}`} className="border border-slate-300 px-8 py-3 rounded-xl font-semibold hover:border-brand">See Case Study</Link>
              </div>
            </div>
            <div className="relative h-[420px] overflow-hidden rounded-3xl shadow-2xl bg-slate-100">
              <Image src={pillar.hero} alt={industry.name} fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-slate-50">
        <div className="container">
          <h2 className="font-heading text-2xl text-steel mb-6">Services Tailored for {industry.name}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {pillar.services.map((s: string) => (
              <div key={s} className="rounded-2xl border bg-white p-5">
                <p className="font-semibold text-steel">{s.split(":")[0]}</p>
                <p className="text-sm text-slate-600">{s.split(":")[1] || s}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {pillar.regs.map((r: string) => <span key={r} className="rounded-full bg-white border px-3 py-1 text-xs font-semibold text-steel">{r}</span>)}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-12 bg-white">
          <div className="container max-w-4xl mx-auto">
            <h3 className="font-heading text-2xl text-steel mb-4">Featured Case Study for {industry.name}</h3>
            {related.map((p: any) => (
              <div key={p.slug} className="rounded-3xl border bg-slate-50 p-6 flex gap-6">
                <div className="relative h-32 w-32 overflow-hidden rounded-2xl shrink-0 bg-white">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-semibold text-steel">{p.title}</h4>
                  <p className="text-sm text-slate-600 mt-1">{p.summary}</p>
                  <Link href={`/projects/${p.slug}`} className="mt-2 inline-flex text-sm font-semibold text-brand">Read case study →</Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="py-12 bg-slate-900 text-white">
        <div className="container text-center">
          <h3 className="font-heading text-2xl mb-3">PPE Bundle for {industry.name}</h3>
          <p className="text-slate-300 mb-4">Pre-kitted for {industry.name.toLowerCase()} — KEBS certs, training, 7-day swap. From KES 8,200/kit (50+).</p>
          <Link href={`/ppe-products#bundle`} className="bg-white text-slate-900 px-8 py-3 rounded-xl font-semibold">Build {industry.name} Bundle</Link>
        </div>
      </section>

      <FAQ title={`${industry.name} — FAQ`} items={pillar.faqs} />

      <section className="py-12 bg-brand text-white">
        <div className="container text-center">
          <h2 className="font-heading text-3xl mb-4">Need {industry.name} Experts?</h2>
          <Link href="/quote" className="bg-white text-brand px-8 py-4 rounded-xl font-semibold">Get Fixed-Price Quote in 24h</Link>
        </div>
      </section>
    </>
  );
}
