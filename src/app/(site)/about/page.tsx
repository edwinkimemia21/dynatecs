import Image from "next/image";
import Link from "next/link";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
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

      <div className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="container">
          <nav className="flex text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-steel">About Us</span>
          </nav>
        </div>
      </div>

      <section className="py-12 lg:py-16 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-3">Why Choose Dynatec • Ruiru • Thika Superhighway • 2015–2025</p>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-steel leading-tight mb-6">Engineering Excellence Built on Trust — 200+ Installs That Stay Running</h1>
              <p className="text-slate-600 leading-relaxed mb-6">
                Dynatec Industrial Solutions Ltd is a <strong>Kenyan engineering company headquartered in Spur Mall, Ruiru</strong> — 30 min from Nairobi CBD — specializing in mechanical installation, electrical power & automation, industrial maintenance, project management, and <Link href="/service/safety-solutions" className="text-brand font-semibold hover:underline">KEBS-certified PPE</Link>.
                We staff <strong>EBK-licensed engineers and KETRB technicians</strong> who do toolbox talks in Swahili/Sheng and hand over with test certs, not receipts.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                From <Link href="/projects/manufacturing-plant-upgrade" className="text-brand font-semibold hover:underline">Thika (14%→3% downtime in 4 weeks, +18% throughput)</Link> to <Link href="/projects/power-system-installation" className="text-brand font-semibold hover:underline">Athi River (KPLC penalties KES 120k→0)</Link> to <Link href="/projects/safety-ppe-rollout" className="text-brand font-semibold hover:underline">Kwale (12→0 OSHA observations in 6 months)</Link>, we deliver measurable uptime — with 47 production lines today at <strong>98.2% uptime (MTBF 140→310h)</strong>.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex gap-3">
                  <span className="text-brand">✓</span>
                  <div>
                    <h4 className="font-semibold text-steel text-sm mb-1">EBK/KETRB Licensed Crew</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">NCA Category 3 (mechanical & electrical). Stamped drawings, NDT, thermography, O&M manual — 95% pass first time.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-brand">✓</span>
                  <div>
                    <h4 className="font-semibold text-steel text-sm mb-1">Safety-Driven, Field-Proven</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">OSHA 2007 + WIBA. 180 crews kitted, fit-tested in 3 sizes, 7-day swap. Workers keep PPE on.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-brand">✓</span>
                  <div>
                    <h4 className="font-semibold text-steel text-sm mb-1">Ruiru Warehouse, National Reach</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">Spares kitted in Ruiru + 3 mobile teams. Nairobi 24h, Thika/Athi 24–48h, Mombasa/Kisumu 72h.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-brand">✓</span>
                  <div>
                    <h4 className="font-semibold text-steel text-sm mb-1">Fixed Price, 4.2h Reply</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">1-day audit (free in Nairobi metro for contracts &gt;3 mo) → fixed-price proposal in 24h. 2-year warranty.</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/quote" className="inline-flex bg-brand text-white px-8 py-3 rounded-xl font-semibold hover:brightness-110">
                  Request Audit in 24h
                </Link>
                <a href="tel:+254143293534" className="inline-flex border border-slate-300 px-8 py-3 rounded-xl font-semibold hover:border-brand hover:text-brand">Call Engineer: +254 143 293 534</a>
              </div>
              <p className="mt-3 text-xs text-slate-500">Avg. reply 4.2h • 127 quotes last 30 days • Insured & bonded</p>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative">
                <Image src="/assets/images/officew.jpg" alt="Dynatec engineers at Ruiru headquarters" fill className="object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand text-white rounded-2xl p-6 shadow-xl hidden lg:block">
                <p className="text-3xl font-heading leading-none mb-1">2015 → 2025</p>
                <p className="text-sm text-white/80">10+ yrs • 200+ installs • 47 lines at 98.2%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subject-specific stats — not generic 200+ / 10+ */}
      <section className="bg-slate-900 text-white py-10 border-y border-slate-800">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
            <div className="pt-6 lg:pt-0 lg:px-6 first:pt-0 text-center lg:text-left">
              <p className="font-heading text-3xl lg:text-4xl leading-none">200+</p>
              <p className="mt-1 text-sm font-semibold text-white">Installs Delivered</p>
              <p className="text-xs text-slate-400">Thika -72% downtime • Athi 0 penalties • Kwale 0 obs</p>
            </div>
            <div className="pt-6 lg:pt-0 lg:px-6 text-center lg:text-left">
              <p className="font-heading text-3xl lg:text-4xl leading-none">47</p>
              <p className="mt-1 text-sm font-semibold text-white">Lines Under PM Today</p>
              <p className="text-xs text-slate-400">98.2% uptime • MTBF 140→310h • MTTR 8.2→3.1h</p>
            </div>
            <div className="pt-6 lg:pt-0 lg:px-6 text-center lg:text-left">
              <p className="font-heading text-3xl lg:text-4xl leading-none">180</p>
              <p className="mt-1 text-sm font-semibold text-white">Crews Kitted & Fit-Tested</p>
              <p className="text-xs text-slate-400">3 sizes • Swahili talks • 7-day swap • KEBS docs</p>
            </div>
            <div className="pt-6 lg:pt-0 lg:px-6 text-center lg:text-left">
              <p className="font-heading text-3xl lg:text-4xl leading-none">24–72h</p>
              <p className="mt-1 text-sm font-semibold text-white">Mobilization, Ruiru → Site</p>
              <p className="text-xs text-slate-400">3 mobile teams • Spares kitted • 4.2h avg quote</p>
            </div>
            <div className="pt-6 lg:pt-0 lg:px-6 text-center lg:text-left">
              <p className="font-heading text-3xl lg:text-4xl leading-none">2-yr</p>
              <p className="mt-1 text-sm font-semibold text-white">Workmanship Warranty</p>
              <p className="text-xs text-slate-400">Insured & bonded • NCA 3 • EBK • OSHA 2007</p>
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">Source: Dynatec field records 2015–2025. Uptime measured on 47 preventive-contract lines. MTBF/MTTR from Thika + Kwale (90-day window). Mobilization Nairobi 24h, Thika/Athi 24–48h, coast 72h.</p>
        </div>
      </section>

      <Certifications />

      <section className="py-12 bg-slate-50">
        <div className="container max-w-4xl mx-auto">
          <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
            <p className="text-brand font-semibold uppercase text-sm tracking-wider mb-3">Company Overview • Spur Mall, Ruiru</p>
            <h2 className="font-heading text-3xl text-steel mb-6">Who We Are — Ruiru-Based, Nationally Mobile</h2>
            <p className="text-slate-600 leading-relaxed mb-4">Headquartered at <strong>Spur Mall, Ruiru (Thika Superhighway)</strong> with a spares warehouse and 3 mobile teams, Dynatec serves manufacturing, construction, mining, energy, logistics, healthcare, oil & gas, and government across Kenya and East Africa.</p>
            <p className="text-slate-600 leading-relaxed mb-6">We combine Nairobi speed (4.2h quote reply, 24h audit) with site pragmatism: night shifts so you keep one line running, vibration + thermography before failure, and KEBS docs per batch so you pass DOSHS first time.</p>
            <div className="grid gap-3 sm:grid-cols-2 text-sm">
              <div className="rounded-2xl border bg-slate-50 p-4"><p className="font-semibold text-steel">Mechanical — Thika proven</p><p className="text-slate-600">Conveyors, pumps, piping, alignment ±0.05mm. 14%→3% downtime in 4 wks. From KES 85k/mo per line.</p></div>
              <div className="rounded-2xl border bg-slate-50 p-4"><p className="font-semibold text-steel">Electrical — Athi proven</p><p className="text-slate-600">MCC/PCC, PFC, genset+ATS 8s sync, earthing 3.2Ω. Penalties 0. Audit KES 45k.</p></div>
              <div className="rounded-2xl border bg-slate-50 p-4"><p className="font-semibold text-steel">Maintenance — Kwale proven</p><p className="text-slate-600">250h PM + oil analysis. 98.1% availability on 340t fleet. 38 checks, 1.5h avg.</p></div>
              <div className="rounded-2xl border bg-slate-50 p-4"><p className="font-semibold text-steel">CCTV — Nairobi IA proven</p><p className="text-slate-600">32× 4K + NVR 30-day + mobile. Theft -90% in 60d. 8-cam kit KES 280k.</p></div>
              <div className="rounded-2xl border bg-slate-50 p-4"><p className="font-semibold text-steel">Safety & PPE — 180 crews</p><p className="text-slate-600">32 products, 8 categories, KEBS D-mark. Starter KES 9,500, bulk 50+ KES 8,200. 7-day swap.</p></div>
              <div className="rounded-2xl border bg-slate-50 p-4"><p className="font-semibold text-steel">Project Management — one PMO</p><p className="text-slate-600">Baseline, EVM, EOT, as-builts. Fee 8–12% or lump sum from KES 150k.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Subject-specific timeline */}
      <section className="py-12 bg-white border-y">
        <div className="container max-w-5xl mx-auto">
          <p className="text-brand font-semibold uppercase text-sm tracking-wider mb-3 text-center">Our Timeline — Built One Line at a Time</p>
          <h2 className="font-heading text-3xl text-steel mb-8 text-center">10 Years of Installs, Audits, and Handover Files</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              { yr: "2015", title: "Founded in Ruiru", desc: "2 engineers, 1 pickup, Thika Superhighway base. First 3 conveyor aligns for flour mills. Day 1 audit + photo report from day one." },
              { yr: "2017", title: "50th Install", desc: "Flour mill, Thika — first NCA filing. Spares kitting started: bearings, seals, belts in Ruiru. 1-day audit formalized." },
              { yr: "2019", title: "NCA Category 3 + EBK", desc: "Licensed mechanical & electrical, EBK engineers + KETRB techs. Stamped drawings, NDT, thermography. Pass rate 95%." },
              { yr: "2021", title: "100+ Installs, 20 Under PM", desc: "Warehouse expanded, 47 lines today at 98.2% uptime. 3 mobile teams. 4.2h avg quote reply achieved." },
              { yr: "2023", title: "PPE E-Commerce Live", desc: "32 products, 8 categories, KEBS D-mark batch docs. 180 crews kitted (Kwale 12→0 obs). WhatsApp cart + 7-day swap." },
              { yr: "2024", title: "200+ Installs, 98.1% Mining", desc: "340t CAT 6040 at 98.1% availability. ISO 45001 aligned, insured & bonded. 200th: electrical upgrade, Ruiru." },
            ].map((e) => (
              <div key={e.yr} className="rounded-2xl border bg-slate-50 p-5">
                <p className="text-brand font-heading text-xl">{e.yr}</p>
                <p className="font-semibold text-steel">{e.title}</p>
                <p className="text-sm text-slate-600 leading-relaxed mt-1">{e.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">2015 → 2025 • Ruiru → Thika → Athi River → Kwale → National • Every milestone has a case study, photo log, and handover file. See <Link href="/projects" className="text-brand font-semibold hover:underline">projects</Link>.</p>
        </div>
      </section>

      <Process />

      <section className="py-12 bg-white">
        <div className="container max-w-4xl mx-auto">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-10 shadow-sm">
            <p className="text-brand font-semibold uppercase text-sm tracking-wider mb-3">Mission, Vision & Values — How We Work on Site</p>
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h3 className="font-heading text-xl text-steel mb-3">Our Mission</h3>
                <p className="text-slate-600 leading-relaxed text-sm">Deliver installs that stay running — measured in downtime, not brochures: Thika 14%→3%, Athi penalties 0, Kwale 0 observations. Every job leaves with test certs and a spares kit.</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h3 className="font-heading text-xl text-steel mb-3">Our Vision</h3>
                <p className="text-slate-600 leading-relaxed text-sm">The East African partner plants call first at 2am — because we mobilize in 24h, hand over an audit file, and honor a 2-year warranty from Ruiru.</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h3 className="font-heading text-xl text-steel mb-3">Core Values — Visible on Site</h3>
                <ul className="space-y-2 text-slate-600 text-sm">
                  <li>✓ Integrity — stamped drawings, batch KEBS docs</li><li>✓ Excellence — laser ±0.05mm, thermography</li><li>✓ Safety — Swahili toolbox, LOTO, fit test</li><li>✓ Innovation — VFDs, PFC, vibration + oil</li><li>✓ Reliability — 4h SLA, 98.2% uptime</li><li>✓ Customer Focus — you keep one line running</li>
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
          { q: "Where are you located and where do you work?", a: "Headquartered in Ruiru (Spur Mall, off Thika Superhighway) with mobile teams covering Nairobi, Thika, Athi River, Mombasa, Kisumu, Nakuru, and Eldoret. We mobilize 24–72h nationally and keep spares kitted in Ruiru." },
          { q: "What industries do you serve?", a: "Manufacturing, construction, mining, energy & utilities, logistics & warehousing, healthcare & commercial, oil & gas, and government. See /industries for tailored scopes and case studies per sector." },
          { q: "Are you licensed for NCA audits?", a: "Yes — NCA Category 3 (mechanical & electrical), EBK-licensed engineers, KETRB technicians, OSHA 2007 compliant. We provide stamped drawings, NDT, thermography, and O&M manuals that pass first time." },
          { q: "How do you price projects?", a: "1-day site audit (free in Nairobi metro for contracts >3 months), then a fixed-price proposal in 24h with spares, timeline, and 2-year warranty. No hidden costs." },
        ]}
      />

      <section className="py-16 bg-white border-t">
        <div className="container max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl text-steel mb-6 text-center">Why Kenyan Industry Chooses Dynatec Over Freelance and Imports</h2>
          <div className="prose prose-slate max-w-none text-sm leading-relaxed text-slate-600">
            <p>
              Choosing an <strong>engineering company in Kenya</strong> is a bet on uptime. Freelance fixes are cheap until the line stops at 2am and no one answers. Dynatec is built for plants that can’t afford that call: <strong>200+ installations, 10+ years, NCA 3, EBK, KEBS, and insured work</strong>. From <Link href="/service/mechanical-engineering" className="text-brand font-semibold hover:underline">mechanical installation</Link> to <Link href="/service/electrical-engineering" className="text-brand font-semibold hover:underline">power and automation</Link> to <Link href="/service/safety-solutions" className="text-brand font-semibold hover:underline">PPE that workers actually wear</Link>, we own the job from audit to commissioning — with photos, test certs, and training. Our <Link href="/projects" className="text-brand font-semibold hover:underline">case studies</Link> show -72% downtime in 4 weeks and penalties cut to zero. That’s why procurement and HSE sign with us, not just engineering.
            </p>
            <p>
              Based in Ruiru but national, we combine Nairobi speed with site pragmatism: Swahili toolbox talks, spares kitting, and 4.2h average quote reply. Explore <Link href="/services" className="text-brand font-semibold hover:underline">our services</Link>, see <Link href="/industries/manufacturing" className="text-brand font-semibold hover:underline">manufacturing solutions</Link>, or <Link href="/quote" className="text-brand font-semibold hover:underline">get a fixed-price proposal in 24h</Link> — free audit in Nairobi metro.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container max-w-6xl mx-auto">
          <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm mb-8 text-center">
            <p className="text-brand font-semibold uppercase text-sm tracking-wider mb-3">Need Reliable Engineering Solutions?</p>
            <h2 className="font-heading text-3xl mb-4">Partner with Dynatec Industrial Solutions Ltd</h2>
            <p className="text-slate-600 mb-8">Ruiru → Nairobi 24h • Thika/Athi 24–48h • National 72h • 4.2h avg reply • 47 lines at 98.2% today.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/quote" className="bg-brand text-white px-8 py-3 rounded-xl font-semibold hover:brightness-110">Request a Quote</Link>
              <a href="tel:+254143293534" className="border border-slate-300 px-8 py-3 rounded-xl font-semibold hover:border-brand hover:text-brand">Call Now +254 143 293 534</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
