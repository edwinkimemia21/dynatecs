import Image from "next/image";
import Link from "next/link";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { getProjects } from "@/lib/data";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Engineering Projects in Kenya | 200+ Installs, Measured Impact | Dynatec",
  description: "Thika -72% downtime in 4 weeks, Athi penalties 0, Kwale 0 obs in 6 mo, mining 98.1% on 340t, Nairobi theft -90%. 6 case studies with challenge→result, 2-year warranty.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getProjects();
  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "Projects", item: "https://dynatecltd.com/projects" },
  ]);

  const enrich: Record<string, { metric: string; service: string; duration: string; result: string; compliance: string }> = {
    "manufacturing-plant-upgrade": { metric: "-72% downtime", service: "Mechanical", duration: "4 weeks", result: "14% → 3% • +18% throughput", compliance: "NCA • EBK • KEBS NDT" },
    "power-system-installation": { metric: "Penalties 0", service: "Electrical", duration: "10 days", result: "KES 120k/mo → 0 • 32% saving", compliance: "EBK • EPRA • IEEE 446" },
    "safety-ppe-rollout": { metric: "0 observations", service: "Safety & PPE", duration: "6 months", result: "12 → 0 obs • -60% near-misses", compliance: "OSHA • KEBS D-mark" },
    "industrial-maintenance-mining": { metric: "98.1% availability", service: "Maintenance", duration: "Ongoing 250h", result: "MTBF 140→310h • MTTR 8.2→3.1h", compliance: "OSHA • MSD • KEBS" },
    "cctv-surveillance-project": { metric: "-90% theft", service: "CCTV", duration: "60 days", result: "32× 4K + NVR 30d + mobile", compliance: "CA • KEBS • Data Act" },
    "electrical-infrastructure": { metric: "0 rework", service: "Electrical", duration: "3 weeks", result: "KEBS pass first time", compliance: "EBK • NCA • OSHA" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <div className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="container">
          <nav className="flex text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-steel">Projects</span>
          </nav>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container text-center">
          <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-3">200+ Installs Since 2015 • Ruiru → Thika → Athi → Kwale → National</p>
          <h1 className="font-heading text-4xl lg:text-5xl text-steel mb-4 leading-tight">Engineering Projects That Deliver Real Industrial Impact — Measured Before/After</h1>
          <p className="text-slate-600 max-w-3xl mx-auto text-lg leading-relaxed">Every card below is a field record, not marketing: challenge → scope → measured result → handover file. 6 flagship cases with 2-year warranty, EBK-stamped docs, and spares kit.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs">
            <span className="rounded-full border bg-slate-50 px-3 py-1.5 font-semibold text-steel">Thika -72% downtime</span>
            <span className="rounded-full border bg-slate-50 px-3 py-1.5 font-semibold text-steel">Athi penalties 0 • 32% saving</span>
            <span className="rounded-full border bg-slate-50 px-3 py-1.5 font-semibold text-steel">Kwale 0 obs (12→0)</span>
            <span className="rounded-full border bg-slate-50 px-3 py-1.5 font-semibold text-steel">Mining 98.1% • 340t</span>
            <span className="rounded-full border bg-slate-50 px-3 py-1.5 font-semibold text-steel">Nairobi theft -90%</span>
          </div>
          <div className="mt-4 text-xs text-slate-500">NCA 3 • EBK/KETRB • KEBS • OSHA 2007 • Insured • 47 lines today at 98.2% uptime</div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p: any) => {
              const e = enrich[p.slug] || { metric: p.service?.title || "Turnkey", service: p.service?.title || "Engineering", duration: "On time", result: p.summary.slice(0, 40), compliance: "NCA • EBK" };
              const dateStr = p.createdAt ? new Date(p.createdAt).toLocaleDateString("en-KE", { year: "numeric", month: "short" }) : "";
              return (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-lg hover:border-brand/20 transition flex flex-col">
                <div className="mb-4 overflow-hidden rounded-2xl relative h-48">
                  <Image src={p.image || "/assets/images/factory.jpg"} alt={p.title} fill className="object-cover group-hover:scale-105 transition duration-500" />
                  <span className="absolute left-2 top-2 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand shadow">{e.metric}</span>
                  <span className="absolute right-2 top-2 rounded-full bg-slate-900 text-white px-3 py-1 text-xs font-semibold">{e.service}</span>
                  <span className="absolute left-2 bottom-2 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-slate-600">{e.duration} • {dateStr}</span>
                </div>
                <h3 className="font-heading text-xl text-steel group-hover:text-brand leading-tight">{p.title}</h3>
                <p className="text-slate-600 mt-2 text-sm leading-relaxed line-clamp-2">{p.summary}</p>
                <p className="mt-2 text-xs font-semibold text-brand">{e.result}</p>
                {p.location && <p className="text-xs text-slate-500 mt-1">📍 {p.location} • {e.compliance}</p>}
                <span className="mt-3 inline-flex text-sm font-semibold text-brand group-hover:underline">Read case study → challenge • scope • result • handover</span>
              </Link>
            )})}
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">6 flagship cases • Full delivery framework: Day 1 audit → Day 2 proposal → install → test & commission → O&M + 2-yr warranty. 200+ installs total.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl text-steel mb-6 text-center">How We Keep Projects On Time, On Budget, Audit-Ready</h2>
          <div className="grid gap-6 lg:grid-cols-3 mb-8">
            <div className="rounded-2xl border bg-slate-50 p-6 text-center">
              <p className="font-heading text-2xl text-brand">Day 1→2</p>
              <h3 className="font-semibold text-steel">Audit → Fixed Price</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Walk line, photo report, 1-day audit (free Nairobi metro &gt;3 mo) → 24h proposal with spares, timeline, warranty.</p>
            </div>
            <div className="rounded-2xl border bg-slate-50 p-6 text-center">
              <p className="font-heading text-2xl text-brand">-72% • 0 • 98.1%</p>
              <h3 className="font-semibold text-steel">Metrics, Not Marketing</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Thika -72% in 4 wks, Athi penalties 0, Kwale 0 obs, mining 98.1%. Measured before/after, not claimed.</p>
            </div>
            <div className="rounded-2xl border bg-slate-50 p-6 text-center">
              <p className="font-heading text-2xl text-brand">95%</p>
              <h3 className="font-semibold text-steel">Docs That Pass First Time</h3>
              <p className="text-sm text-slate-600 leading-relaxed">EBK-stamped, NDT, thermography 68°C→xx, earthing 3.2Ω, O&M + spares list + training log.</p>
            </div>
          </div>
          <div className="prose prose-slate max-w-none text-sm leading-relaxed text-slate-600">
            <p>
              Dynatec has delivered <strong>200+ engineering projects in Kenya</strong> — from <Link href="/service/mechanical-engineering" className="text-brand font-semibold hover:underline">mechanical installations</Link> in Thika to <Link href="/service/electrical-engineering" className="text-brand font-semibold hover:underline">power systems</Link> in Athi River and <Link href="/service/safety-solutions" className="text-brand font-semibold hover:underline">PPE rollouts</Link> in Kwale. As an <strong>NCA Category 3 licensed contractor</strong>, we handle <Link href="/industries/manufacturing" className="text-brand font-semibold hover:underline">manufacturing</Link>, <Link href="/industries/construction" className="text-brand font-semibold hover:underline">construction</Link>, <Link href="/industries/mining" className="text-brand font-semibold hover:underline">mining</Link>, and <Link href="/industries/energy-utilities" className="text-brand font-semibold hover:underline">energy</Link> with 24–72h mobilization and 2-year warranty. Explore each <Link href="/projects/manufacturing-plant-upgrade" className="text-brand font-semibold hover:underline">case study</Link> for challenge, scope, and measured result — or <Link href="/quote" className="text-brand font-semibold hover:underline">request a site audit</Link> and get a fixed-price proposal in 24h.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand text-white">
        <div className="container text-center">
          <h2 className="font-heading text-4xl mb-4">Need a Partner Who Owns the Audit File?</h2>
          <p className="max-w-2xl mx-auto mb-8 text-lg leading-relaxed">Thika proved -72%, Athi 0 penalties — we do the same audit for you in 1 day. Ruiru 24h • National 72h • 4.2h reply.</p>
          <Link href="/quote" className="bg-white text-brand px-8 py-4 rounded-xl font-semibold inline-flex">Request Audit in 24h</Link>
        </div>
      </section>
    </>
  );
}
