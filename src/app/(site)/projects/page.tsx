import Image from "next/image";
import Link from "next/link";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { getProjects } from "@/lib/data";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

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

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Projects" }]} />

      <section className="section bg-white">
        <div className="container text-center">
          <p className="eyebrow">200+ installs since 2015 • Ruiru → Thika → Athi → Kwale → National</p>
          <h1 className="mx-auto max-w-4xl font-heading text-4xl leading-tight text-steel lg:text-5xl">Engineering projects that deliver real industrial impact — measured before and after.</h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">Every card below is a field record, not marketing: challenge → scope → measured result → handover file. 6 flagship cases with 2-year warranty, EBK-stamped docs and spares kit.</p>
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

      <section className="section bg-slate-50">
        <div className="container">
          <div className="section-head flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Flagship case studies</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">Proof from six Kenyan sites.</h2>
            </div>
            <p className="text-sm text-slate-500">Measured before/after • 2-year warranty • Handover file included</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {projects.map((p: any) => {
              const e = enrich[p.slug] || { metric: p.service?.title || "Turnkey", service: p.service?.title || "Engineering", duration: "On time", result: p.summary.slice(0, 40), compliance: "NCA • EBK" };
              const dateStr = p.createdAt ? new Date(p.createdAt).toLocaleDateString("en-KE", { year: "numeric", month: "short" }) : "";
              return (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand/20 hover:shadow-lg lg:p-5">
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
                <span className="mt-3 inline-flex text-sm font-semibold text-brand group-hover:underline">Read the case study →</span>
              </Link>
            )})}
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">6 flagship cases • Full delivery framework: Day 1 audit → Day 2 proposal → install → test & commission → O&M + 2-yr warranty. 200+ installs total.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="section-head mx-auto max-w-2xl text-center">
            <p className="eyebrow">Delivery discipline</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">How we keep projects on time, on budget, audit-ready.</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <p className="font-heading text-2xl text-brand">Day 1→2</p>
              <h3 className="font-semibold text-steel">Audit → Fixed Price</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Walk line, photo report, 1-day audit (free Nairobi metro &gt;3 mo) → 24h proposal with spares, timeline, warranty.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <p className="font-heading text-2xl text-brand">-72% • 0 • 98.1%</p>
              <h3 className="font-semibold text-steel">Metrics, Not Marketing</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Thika -72% in 4 wks, Athi penalties 0, Kwale 0 obs, mining 98.1%. Measured before/after, not claimed.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <p className="font-heading text-2xl text-brand">95%</p>
              <h3 className="font-semibold text-steel">Docs That Pass First Time</h3>
              <p className="text-sm text-slate-600 leading-relaxed">EBK-stamped, NDT, thermography 68°C→41°C, earthing 3.2Ω, O&M + spares list + training log.</p>
            </div>
          </div>
          <div className="mt-8 max-w-5xl space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              Dynatec has delivered <strong>200+ engineering projects in Kenya</strong> — from <Link href="/service/mechanical-engineering" className="text-brand font-semibold hover:underline">mechanical installations</Link> in Thika to <Link href="/service/electrical-engineering" className="text-brand font-semibold hover:underline">power systems</Link> in Athi River and <Link href="/service/safety-solutions" className="text-brand font-semibold hover:underline">PPE rollouts</Link> in Kwale. As an <strong>NCA Category 3 licensed contractor</strong>, we handle <Link href="/industries/manufacturing" className="text-brand font-semibold hover:underline">manufacturing</Link>, <Link href="/industries/construction" className="text-brand font-semibold hover:underline">construction</Link>, <Link href="/industries/mining" className="text-brand font-semibold hover:underline">mining</Link>, and <Link href="/industries/energy-utilities" className="text-brand font-semibold hover:underline">energy</Link> with 24–72h mobilization and 2-year warranty.
            </p>
            <p>
              Explore each <Link href="/projects/manufacturing-plant-upgrade" className="text-brand font-semibold hover:underline">case study</Link> for challenge, scope, and measured result — or <Link href="/quote" className="text-brand font-semibold hover:underline">request a site audit</Link> and get a fixed-price proposal in 24h.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight bg-brand text-white">
        <div className="container text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Your site, next case study</p>
          <h2 className="mt-2 font-heading text-3xl leading-tight sm:text-4xl">Need a partner who owns the audit file?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-white/90">Thika proved -72%, Athi 0 penalties — we do the same audit for you in 1 day. Ruiru 24h • National 72h • 4.2h reply.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/quote" className="rounded-xl bg-white px-7 py-3 font-semibold text-brand transition hover:bg-slate-100">Request audit in 24h</Link>
            <a href="tel:+254143293534" className="rounded-xl border border-white/50 px-7 py-3 font-semibold text-white transition hover:bg-white/10">Call +254 143 293 534</a>
          </div>
        </div>
      </section>
    </>
  );
}
