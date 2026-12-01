import Image from "next/image";
import Link from "next/link";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { getProjects, getServices, getIndustries } from "@/lib/data";
import { buildMetadata, jsonLdOrganization, jsonLdBreadcrumb } from "@/lib/seo";
import { StatsBar } from "@/components/site/StatsBar";
import { Testimonials } from "@/components/site/Testimonials";
import { Certifications } from "@/components/site/Certifications";
import { Process } from "@/components/site/Process";
import { FAQ } from "@/components/site/FAQ";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Dynatec Industrial Solutions — Engineering Projects, Maintenance & Safety",
  description:
    "Kenya's trusted engineering partner for mechanical, electrical, industrial maintenance, project delivery and safety solutions across manufacturing, energy and infrastructure.",
  path: "/",
  image: "https://dynatecltd.com/assets/images/meta.jpg",
});

export default async function HomePage() {
  const [services, projects, industries] = await Promise.all([getServices(), getProjects(true), getIndustries()]);

  const orgJson = jsonLdOrganization();
  const breadcrumb = jsonLdBreadcrumb([{ name: "Home", item: "https://dynatecltd.com/" }]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", "@id": "https://dynatecltd.com/#website", url: "https://dynatecltd.com/", name: "Dynatec Industrial Solutions Ltd", publisher: { "@id": "https://dynatecltd.com/#organization" } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      {/* Hero */}
      <section className="relative flex min-h-[600px] items-center overflow-hidden text-white lg:min-h-[680px]">
        <div className="absolute inset-0">
          <Image src="/assets/images/fact.jpg" alt="Dynatec engineers working on a Kenyan production line" fill className="object-cover" priority fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/85 to-emerald-950/60" />
        </div>
        <div className="container relative py-14 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/85 backdrop-blur-sm sm:text-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Kenya’s industrial engineering partner — Ruiru to site in 24–72h
            </span>
            <h1 className="font-heading text-4xl leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Stop losing production days to downtime.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg lg:text-xl">
              Dynatec keeps Kenyan plants running. 200+ installations, 98.2% uptime on maintained lines, and a 24-hour fixed-price promise — from audit to commissioning.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              {["NCA Licensed", "EBK Certified", "KEBS Materials", "OSHA 2007 Compliant", "2-Year Warranty"].map((b) => (
                <span key={b} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-semibold text-white/90">{b}</span>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:brightness-110"
              >
                Get my free plant assessment
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </Link>
              <Link
                href="/projects/manufacturing-plant-upgrade"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-7 py-3.5 text-base font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
              >
                See the -72% downtime case study
              </Link>
            </div>
            <p className="mt-4 text-xs text-white/60">Avg. reply 4.2h • 127 quotes last 30 days • Insured, bonded and audit-ready</p>
          </div>
        </div>
        <div className="absolute bottom-6 right-6 hidden rounded-2xl border border-white/15 bg-slate-950/60 p-5 backdrop-blur-md lg:block">
          <p className="font-heading text-3xl leading-none text-white">24h</p>
          <p className="mt-1 max-w-[11rem] text-xs leading-relaxed text-slate-300">From audit to fixed-price proposal — spares, timeline and warranty included.</p>
        </div>
      </section>

      <StatsBar />

      {/* Services */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-head flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">Our core services</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
                Six trades. One accountable partner.
              </h2>
              <p className="mt-3 text-slate-600">No four-contractor chase. Mechanical, electrical, maintenance, CCTV, safety and projects — one audit, one quote, one handover file.</p>
            </div>
            <Link href="/services" className="hidden text-sm font-semibold text-brand hover:underline sm:inline-flex">View all services →</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.slice(0, 6).map((s: any, i: number) => (
              <Link
                key={s.slug}
                href={`/service/${s.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:bg-white hover:shadow-lg lg:p-7"
              >
                <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 font-heading text-lg text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-heading text-xl leading-snug text-steel transition-colors group-hover:text-brand">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">Explore service →</span>
              </Link>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href="/services" className="text-sm font-semibold text-brand">View all services →</Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section bg-slate-50">
        <div className="container">
          <div className="section-head flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">Featured projects</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
                Results you can measure, not claims you have to trust.
              </h2>
            </div>
            <Link href="/projects" className="hidden text-sm font-semibold text-brand hover:underline sm:inline-flex">View all projects →</Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
            {projects.slice(0, 3).map((p: any) => (
              <article key={p.slug} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
                <Link href={`/projects/${p.slug}`} className="relative block h-52 w-full overflow-hidden">
                  <Image src={p.image || "/assets/images/industry.jpg"} alt={p.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand shadow-sm">{p.location || "Kenya"}</span>
                </Link>
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <h3 className="font-heading text-2xl leading-snug text-steel transition-colors group-hover:text-brand">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{p.summary}</p>
                  <Link href={`/projects/${p.slug}`} className="mt-5 inline-flex text-sm font-semibold text-brand">Read the case study →</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href="/projects" className="text-sm font-semibold text-brand">View all projects →</Link>
          </div>
        </div>
      </section>

      {/* Why Dynatec */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow">Why Dynatec</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
                Engineering performance with safety, speed and reliability.
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                We combine technical excellence with disciplined project management and safety compliance — so you get fast, cost-effective delivery that passes audit first time.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  { title: "End-to-End Delivery", desc: "Planning, install, commissioning and handover — owned by one team." },
                  { title: "Safety First", desc: "OSHA 2007, LOTO and toolbox talks on every site, every day." },
                  { title: "Fast Response", desc: "24–48h mobilization in Nairobi; same-day assessment for contract clients." },
                  { title: "Cost Efficiency", desc: "Fixed prices, planned spares and fewer emergency call-outs." },
                ].map((f) => (
                  <div key={f.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <h3 className="text-sm font-semibold text-steel">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link href="/about" className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Meet Dynatec</Link>
                <Link href="/services" className="text-sm font-semibold text-brand hover:underline">See how we deliver →</Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
                <Image src="/assets/images/office.png" alt="Dynatec engineering team at work" fill className="object-cover" />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-brand p-6 text-white shadow-xl lg:block">
                <p className="font-heading text-3xl leading-none">10+</p>
                <p className="mt-1 text-sm text-white/80">Years of industrial experience</p>
              </div>
              <div className="absolute -right-4 top-6 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl lg:block">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Average reply</p>
                <p className="font-heading text-2xl text-steel">4.2h</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <Certifications />
      <Process />

      {/* Industries Served */}
      <section className="section bg-slate-50">
        <div className="container">
          <div className="section-head flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">Industries we serve</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
                Tailored engineering for every sector.
              </h2>
              <p className="mt-3 text-slate-600">Eight playbooks, one audit template. We arrive with your sector’s checklists, spares and compliance docs.</p>
            </div>
            <Link href="/industries" className="hidden text-sm font-semibold text-brand hover:underline sm:inline-flex">View all industries →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.slice(0, 4).map((ind: any) => (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition hover:border-brand/30 hover:shadow-md">
                <h3 className="font-heading text-lg leading-snug text-steel transition-colors group-hover:text-brand">{ind.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{ind.description}</p>
                <span className="mt-4 text-xs font-semibold text-brand">Open playbook →</span>
              </Link>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href="/industries" className="text-sm font-semibold text-brand">View all industries →</Link>
          </div>
        </div>
      </section>

      <FAQ
        title="Common questions before you request a quote"
        subtitle="What industrial buyers ask before issuing a PO."
        items={[
          { q: "What does a typical project cost?", a: "Site audit is free in Nairobi metro. After audit, we send a fixed-price proposal in 24h — e.g., preventive maintenance from KES 85k/month per line, PPE kits from KES 8,200 (bulk). No hidden costs, spares and warranty included." },
          { q: "Are you licensed and insured?", a: "Yes — NCA Category 3, EBK-licensed engineers, OSHA 2007 compliant, KEBS-certified materials, and insured work. We provide test certs, NDT, and O&M manuals for your audit file." },
          { q: "How fast can you mobilize?", a: "24–48h in Nairobi/Thika/Ruiru, 72h nationally for standard installs. Emergency breakdown: same-day assessment for contract clients." },
          { q: "Do you stock spares?", a: "We kit critical spares for your line (bearings, seals, belts) and hold them in Ruiru. Emergency dispatch in 24h." },
        ]}
      />

      {/* SEO Rich Content + conversion card */}
      <section className="section border-t border-slate-100 bg-white">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <div>
              <p className="eyebrow">Kenya’s industrial engineering partner</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">From concept to commissioning — with a file that passes audit.</h2>
              <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">
                <p>
                  Dynatec Industrial Solutions Ltd is a <strong>mechanical and electrical engineering company in Kenya</strong> headquartered in Ruiru, off Thika Superhighway, serving manufacturing, construction, mining, energy, logistics, healthcare, and government clients across Nairobi, Thika, Athi River, Mombasa, Kisumu, and Nakuru.
                </p>
                <p>
                  We deliver <strong>turnkey industrial solutions</strong>: plant installation, piping and fabrication, power distribution, generator and ATS systems, control panels and PLC/SCADA, preventive and predictive maintenance, CCTV and access control, and <strong>KEBS-certified PPE</strong> — all with EBK-stamped drawings, NDT reports, and O&M manuals that pass NCA and OSHA audits first time.
                </p>
                <p>
                  Our difference is field-measured, not brochure. On 47 lines we maintain, <strong>unplanned downtime fell 30–40%</strong> and MTBF rose 20–30% with our KES 85k/month preventive contracts. A Thika packaging line went from 14% to 3% downtime in 4 weeks; an Athi River cement plant eliminated KPLC penalties (KES 120k/month) with a PFC bank that paid back in 5.4 months.
                </p>
                <p>
                  Every project includes a <strong>1-day site audit, 24h fixed-price proposal, licensed crew, insured work, and 2-year workmanship warranty</strong> — with spares kitted in Ruiru and dispatched in 24h. Whether you need <Link href="/service/mechanical-engineering" className="font-semibold text-brand hover:underline">mechanical engineering</Link>, <Link href="/service/electrical-engineering" className="font-semibold text-brand hover:underline">electrical works</Link>, <Link href="/service/industrial-maintenance" className="font-semibold text-brand hover:underline">industrial maintenance</Link>, <Link href="/service/cctv-installation" className="font-semibold text-brand hover:underline">CCTV installation</Link>, or <Link href="/service/safety-solutions" className="font-semibold text-brand hover:underline">PPE supply</Link>, we handle compliance so you handle production.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                {["Mechanical Engineering Kenya", "Electrical Engineering Nairobi", "Industrial Maintenance Kenya", "PPE Suppliers Kenya", "CCTV Installation Kenya", "NCA Licensed Contractor"].map((k) => (
                  <span key={k} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-medium text-slate-600">{k}</span>
                ))}
              </div>
            </div>
            <aside className="self-start rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:sticky lg:top-24 lg:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Talk to an engineer</p>
              <h3 className="mt-2 font-heading text-2xl leading-snug text-steel">Not sure where to start? Start with the audit.</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">We walk your line, measure the losses and send a priced plan in 24 hours. Free in Nairobi metro for contracts over 3 months.</p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
                {["1-day site audit with photo report", "Fixed price — no dayworks or provisional sums", "Spares, timeline, KEBS docs and 2-year warranty", "NCA 3 • EBK • OSHA 2007 • Insured"].map((p) => (
                  <li key={p} className="flex gap-2"><span className="mt-0.5 font-bold text-brand">✓</span><span>{p}</span></li>
                ))}
              </ul>
              <div className="mt-6 grid gap-2">
                <Link href="/quote" className="inline-flex items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110">Request my quote in 24h</Link>
                <a href="tel:+254143293534" className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-steel transition hover:border-brand hover:text-brand">Call +254 143 293 534</a>
              </div>
              <p className="mt-3 text-center text-xs text-slate-500">47 lines at 98.2% today • Avg. reply 4.2h</p>
            </aside>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="quote-form" className="section bg-slate-50">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
            <div className="lg:col-span-2">
              <p className="eyebrow">Request a quote</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
                Start your project with a fixed price, not a guess.
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                Tell us your industry, top two pains and location. An EBK engineer replies in 4.2h average with an audit date and a clear next step.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                {["Free audit in Nairobi metro (contracts >3 months)", "24h fixed-price proposal with spares and timeline", "KEBS docs, test certs and 2-year warranty", "Ruiru 24h • Thika/Athi 24–48h • National 72h"].map((p) => (
                  <li key={p} className="flex gap-2"><span className="mt-0.5 font-bold text-brand">✓</span><span>{p}</span></li>
                ))}
              </ul>
              <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-sm font-semibold text-steel">Prefer to talk?</p>
                <p className="mt-1 text-sm text-slate-600">Call an engineer: <a href="tel:+254143293534" className="font-semibold text-brand">+254 143 293 534</a></p>
                <p className="mt-1 text-xs text-slate-500">24/7 for breakdowns • Mon–Sat 8am–6pm for quotes</p>
              </div>
            </div>
            <div className="lg:col-span-3">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
