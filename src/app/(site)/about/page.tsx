import Image from "next/image";
import Link from "next/link";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Testimonials } from "@/components/site/Testimonials";
import { Certifications } from "@/components/site/Certifications";
import { Process } from "@/components/site/Process";
import { FAQ } from "@/components/site/FAQ";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "About Dynatec Industrial Solutions Ltd | Engineering Company in Kenya",
  description:
    "Dynatec Industrial Solutions Ltd is a leading engineering company in Kenya offering mechanical engineering, electrical works, industrial maintenance, and safety solutions.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "About Us", item: "https://dynatecltd.com/about" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      {/* Hero */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow">Why choose Dynatec • Ruiru • Thika Superhighway • 2015–2025</p>
              <h1 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
                Engineering excellence built on trust — 200+ installs that stay running.
              </h1>
              <p className="mt-5 leading-relaxed text-slate-600">
                Dynatec Industrial Solutions Ltd is a <strong>Kenyan engineering company headquartered in Spur Mall, Ruiru</strong> — 30 minutes from Nairobi CBD — specializing in mechanical installation, electrical power and automation, industrial maintenance, project management, and <Link href="/service/safety-solutions" className="font-semibold text-brand hover:underline">KEBS-certified PPE</Link>.
                We staff <strong>EBK-licensed engineers and KETRB technicians</strong> who do toolbox talks in Swahili and hand over with test certs, not receipts.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                From <Link href="/projects/manufacturing-plant-upgrade" className="font-semibold text-brand hover:underline">Thika (14% → 3% downtime in 4 weeks, +18% throughput)</Link> to <Link href="/projects/power-system-installation" className="font-semibold text-brand hover:underline">Athi River (KPLC penalties KES 120k → 0)</Link> to <Link href="/projects/safety-ppe-rollout" className="font-semibold text-brand hover:underline">Kwale (12 → 0 OSHA observations in 6 months)</Link>, we deliver measurable uptime — with 47 production lines today at <strong>98.2% uptime</strong>.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  { title: "EBK/KETRB Licensed Crew", desc: "NCA Category 3 (mechanical & electrical). Stamped drawings, NDT, thermography and O&M manuals that pass first time." },
                  { title: "Safety-Driven, Field-Proven", desc: "OSHA 2007 and WIBA compliant. 180 crews kitted, fit-tested in 3 sizes, with 7-day swap." },
                  { title: "Ruiru Warehouse, National Reach", desc: "Spares kitted in Ruiru plus 3 mobile teams. Nairobi 24h, Thika/Athi 24–48h, national 72h." },
                  { title: "Fixed Price, 4.2h Reply", desc: "1-day audit (free in Nairobi metro for contracts >3 months) → fixed-price proposal in 24h with a 2-year warranty." },
                ].map((f) => (
                  <div key={f.title} className="flex gap-3">
                    <span className="mt-0.5 font-bold text-brand">✓</span>
                    <div>
                      <h4 className="text-sm font-semibold text-steel">{f.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-500">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/quote" className="inline-flex rounded-xl bg-brand px-7 py-3 font-semibold text-white shadow-md shadow-brand/20 transition hover:brightness-110">Request audit in 24h</Link>
                <a href="tel:+254143293534" className="inline-flex rounded-xl border border-slate-300 px-7 py-3 font-semibold transition hover:border-brand hover:text-brand">Call engineer: +254 143 293 534</a>
              </div>
              <p className="mt-3 text-xs text-slate-500">Avg. reply 4.2h • 127 quotes last 30 days • Insured & bonded</p>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
                <Image src="/assets/images/officew.jpg" alt="Dynatec engineers at Ruiru headquarters" fill className="object-cover" />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-brand p-6 text-white shadow-xl lg:block">
                <p className="font-heading text-3xl leading-none">2015 → 2025</p>
                <p className="mt-1 text-sm text-white/80">10+ years • 200+ installs • 47 lines at 98.2%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-slate-900 text-white">
        <div className="container py-10 lg:py-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">By the numbers</p>
            <p className="text-xs text-slate-400">Measured on live contracts, not estimated</p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { value: "200+", label: "Installs delivered", sub: "Thika -72% • Athi 0 penalties • Kwale 0 obs" },
              { value: "47", label: "Lines under PM today", sub: "98.2% uptime • MTBF 140→310h" },
              { value: "180", label: "Crews kitted & fit-tested", sub: "3 sizes • 7-day swap • KEBS docs" },
              { value: "24–72h", label: "Mobilization, Ruiru → site", sub: "3 mobile teams • Spares kitted" },
              { value: "2-yr", label: "Workmanship warranty", sub: "Insured & bonded • NCA 3 • EBK" },
            ].map((s) => (
              <div key={s.label} className="border-l border-white/10 pl-5 first:border-0 first:pl-0">
                <p className="font-heading text-3xl leading-none lg:text-4xl">{s.value}</p>
                <p className="mt-2 text-sm font-semibold leading-snug text-white">{s.label}</p>
                <p className="mt-0.5 text-xs text-slate-400">{s.sub}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-500">Source: Dynatec field records 2015–2025. Uptime measured on 47 preventive-contract lines. MTBF/MTTR from Thika and Kwale (90-day window).</p>
        </div>
      </section>

      <Certifications />

      {/* Company overview */}
      <section className="section bg-white">
        <div className="container">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm lg:p-10">
            <p className="eyebrow">Company overview • Spur Mall, Ruiru</p>
            <h2 className="font-heading text-3xl leading-tight text-steel">Who we are — Ruiru-based, nationally mobile.</h2>
            <p className="mt-4 leading-relaxed text-slate-600">Headquartered at <strong>Spur Mall, Ruiru (Thika Superhighway)</strong> with a spares warehouse and 3 mobile teams, Dynatec serves manufacturing, construction, mining, energy, logistics, healthcare, oil and gas, and government across Kenya and East Africa.</p>
            <p className="mt-3 leading-relaxed text-slate-600">We combine Nairobi speed (4.2h quote reply, 24h audit) with site pragmatism: night shifts so you keep one line running, vibration and thermography before failure, and KEBS docs per batch so you pass DOSHS first time.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "Mechanical — Thika proven", desc: "Conveyors, pumps, piping, alignment ±0.05mm. 14%→3% downtime in 4 weeks. From KES 85k/mo per line." },
                { title: "Electrical — Athi proven", desc: "MCC/PCC, PFC, genset + ATS 8s sync, earthing 3.2Ω. Penalties 0. Audit from KES 45k." },
                { title: "Maintenance — Kwale proven", desc: "250h PM and oil analysis. 98.1% availability on a 340t fleet. 38 checks, 1.5h average." },
                { title: "CCTV — Nairobi IA proven", desc: "32× 4K, NVR 30-day and mobile. Theft -90% in 60 days. 8-cam kit KES 280k." },
                { title: "Safety & PPE — 180 crews", desc: "32 products, 8 categories, KEBS D-mark. Starter KES 9,500, bulk 50+ KES 8,200. 7-day swap." },
                { title: "Project Management — one PMO", desc: "Baseline, EVM, EOT and as-builts. Fee 8–12% or lump sum from KES 150k." },
              ].map((s) => (
                <div key={s.title} className="rounded-xl border border-slate-200 bg-white p-5">
                  <p className="text-sm font-semibold text-steel">{s.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-slate-50">
        <div className="container">
          <div className="section-head text-center">
            <p className="eyebrow">Our timeline — built one line at a time</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">10 years of installs, audits and handover files.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { yr: "2015", title: "Founded in Ruiru", desc: "2 engineers, 1 pickup, Thika Superhighway base. First 3 conveyor aligns for flour mills. Day 1 audit and photo report from day one." },
              { yr: "2017", title: "50th Install", desc: "Flour mill, Thika — first NCA filing. Spares kitting started: bearings, seals, belts in Ruiru. 1-day audit formalized." },
              { yr: "2019", title: "NCA Category 3 + EBK", desc: "Licensed mechanical and electrical, EBK engineers and KETRB techs. Stamped drawings, NDT, thermography. Pass rate 95%." },
              { yr: "2021", title: "100+ Installs, 20 Under PM", desc: "Warehouse expanded, 47 lines today at 98.2% uptime. 3 mobile teams. 4.2h average quote reply achieved." },
              { yr: "2023", title: "PPE E-Commerce Live", desc: "32 products, 8 categories, KEBS D-mark batch docs. 180 crews kitted (Kwale 12→0 obs). WhatsApp cart and 7-day swap." },
              { yr: "2024", title: "200+ Installs, 98.1% Mining", desc: "340t CAT 6040 at 98.1% availability. ISO 45001 aligned, insured and bonded. 200th project: electrical upgrade, Ruiru." },
            ].map((e) => (
              <div key={e.yr} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="font-heading text-xl text-brand">{e.yr}</p>
                <p className="mt-1 font-semibold text-steel">{e.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{e.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-slate-500">2015 → 2025 • Ruiru → Thika → Athi River → Kwale → national. Every milestone has a case study, photo log and handover file. <Link href="/projects" className="font-semibold text-brand hover:underline">See projects →</Link></p>
        </div>
      </section>

      <Process />

      {/* Mission */}
      <section className="section bg-slate-50">
        <div className="container">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-10">
            <p className="eyebrow">Mission, vision & values — how we work on site</p>
            <div className="grid gap-5 lg:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-6">
                <h3 className="font-heading text-xl text-steel">Our mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">Deliver installs that stay running — measured in downtime, not brochures: Thika 14%→3%, Athi penalties 0, Kwale 0 observations. Every job leaves with test certs and a spares kit.</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-6">
                <h3 className="font-heading text-xl text-steel">Our vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">The East African partner plants call first at 2am — because we mobilize in 24h, hand over an audit file, and honor a 2-year warranty from Ruiru.</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-6">
                <h3 className="font-heading text-xl text-steel">Core values — visible on site</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                  <li>✓ Integrity — stamped drawings, batch KEBS docs</li>
                  <li>✓ Excellence — laser ±0.05mm, thermography</li>
                  <li>✓ Safety — Swahili toolbox talks, LOTO, fit tests</li>
                  <li>✓ Innovation — VFDs, PFC, vibration and oil analysis</li>
                  <li>✓ Reliability — 4h SLA, 98.2% uptime</li>
                  <li>✓ Customer focus — you keep one line running</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <FAQ
        title="About Dynatec — FAQ"
        subtitle="What procurement and plant managers ask before signing."
        items={[
          { q: "Where are you located and where do you work?", a: "Headquartered in Ruiru (Spur Mall, off Thika Superhighway) with mobile teams covering Nairobi, Thika, Athi River, Mombasa, Kisumu, Nakuru and Eldoret. We mobilize 24–72h nationally and keep spares kitted in Ruiru." },
          { q: "What industries do you serve?", a: "Manufacturing, construction, mining, energy and utilities, logistics and warehousing, healthcare and commercial, oil and gas, and government. See /industries for tailored scopes and case studies per sector." },
          { q: "Are you licensed for NCA audits?", a: "Yes — NCA Category 3 (mechanical and electrical), EBK-licensed engineers, KETRB technicians, OSHA 2007 compliant. We provide stamped drawings, NDT, thermography and O&M manuals that pass first time." },
          { q: "How do you price projects?", a: "1-day site audit (free in Nairobi metro for contracts over 3 months), then a fixed-price proposal in 24h with spares, timeline and 2-year warranty. No hidden costs." },
        ]}
      />

      {/* SEO content */}
      <section className="section bg-white border-t border-slate-100">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">Why Kenyan industry chooses Dynatec over freelance fixes and imports.</h2>
            <p className="mt-5 text-lg font-medium leading-relaxed text-steel">
              Choosing an <strong>engineering company in Kenya</strong> is a bet on uptime. Freelance fixes are cheap until the line stops at 2am and no one answers.
            </p>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600">
              <p>
                Dynatec is built for plants that can’t afford that call: <strong>200+ installations, 10+ years, NCA 3, EBK, KEBS and insured work</strong>. From <Link href="/service/mechanical-engineering" className="font-semibold text-brand hover:underline">mechanical installation</Link> to <Link href="/service/electrical-engineering" className="font-semibold text-brand hover:underline">power and automation</Link> to <Link href="/service/safety-solutions" className="font-semibold text-brand hover:underline">PPE that workers actually wear</Link>, we own the job from audit to commissioning — with photos, test certs and training.
              </p>
              <p>
                Our <Link href="/projects" className="font-semibold text-brand hover:underline">case studies</Link> show -72% downtime in 4 weeks and penalties cut to zero. That’s why procurement and HSE sign with us, not just engineering.
              </p>
              <p>
                Based in Ruiru but national, we combine Nairobi speed with site pragmatism: Swahili toolbox talks, spares kitting and a 4.2h average quote reply. Explore <Link href="/services" className="font-semibold text-brand hover:underline">our services</Link>, see <Link href="/industries/manufacturing" className="font-semibold text-brand hover:underline">manufacturing solutions</Link>, or <Link href="/quote" className="font-semibold text-brand hover:underline">get a fixed-price proposal in 24h</Link> — free audit in Nairobi metro.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-tight bg-brand text-white">
        <div className="container text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Need reliable engineering solutions?</p>
          <h2 className="mt-2 font-heading text-3xl leading-tight sm:text-4xl">Partner with Dynatec Industrial Solutions Ltd.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">Ruiru → Nairobi 24h • Thika/Athi 24–48h • National 72h • 4.2h average reply • 47 lines at 98.2% today.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/quote" className="rounded-xl bg-white px-7 py-3 font-semibold text-brand transition hover:bg-slate-100">Request a quote</Link>
            <a href="tel:+254143293534" className="rounded-xl border border-white/50 px-7 py-3 font-semibold text-white transition hover:bg-white/10">Call +254 143 293 534</a>
          </div>
        </div>
      </section>
    </>
  );
}
