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
      <section className="relative overflow-hidden text-white min-h-[640px] lg:min-h-[720px] flex items-center">
        <div className="absolute inset-0">
          <Image src="/assets/images/fact.jpg" alt="Engineering team at work" fill className="object-cover" priority fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/80 to-emerald-950/60" />
        </div>
        <div className="container relative py-16">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm text-white/80 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" /> Industry-ready engineering solutions across Kenya
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight mb-6">
              Stop Losing Production Days to Downtime.
            </h1>
            <p className="text-lg lg:text-xl text-slate-200 leading-relaxed max-w-2xl mb-6">
              Dynatec keeps Kenyan plants running — 10+ years, 200+ installations, 98.2% uptime on maintained assets. Mechanical, electrical, and safety — from audit to commissioning in 72 hours. NCA/EBK licensed, insured, OSHA 2007 compliant.
            </p>
            <div className="mb-8 flex flex-wrap gap-2 text-xs">
              {["NCA Licensed", "EBK Certified", "KEBS Materials", "OSHA Compliant", "Insured • 2-Yr Warranty"].map((b) => (
                <span key={b} className="rounded-full bg-white/10 border border-white/20 px-3 py-1 font-semibold text-white/90">{b}</span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-brand hover:brightness-110 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-200 shadow-lg shadow-brand/25"
              >
                Get Free Plant Assessment
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </Link>
              <Link
                href="/projects/manufacturing-plant-upgrade"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white/60 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-200"
              >
                See Case Study: -75% Downtime
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container">
          <div className="max-w-xl mb-14">
            <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-3">Our Core Services</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-steel leading-tight">Built for industrial engineering, maintenance and safety.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((s: any) => (
              <Link
                key={s.slug}
                href={`/service/${s.slug}`}
                className="group p-6 lg:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-brand/30 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <h3 className="font-heading text-xl text-steel mb-3 group-hover:text-brand transition-colors">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="container">
          <div className="max-w-xl mx-auto text-center mb-12">
            <p className="text-brand font-semibold uppercase text-sm tracking-wider mb-3">Featured Projects</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-steel leading-tight">Project work that proves our delivery strength.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.slice(0, 3).map((p: any) => (
              <article key={p.slug} className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image src={p.image || "/assets/images/industry.jpg"} alt={p.title} fill className="object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="font-heading text-2xl text-steel mb-4">{p.title}</h3>
                  <p className="text-slate-600 mb-4 text-sm leading-relaxed">{p.summary}</p>
                  {p.location && <p className="text-sm text-slate-500">📍 {p.location}</p>}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/projects" className="inline-flex items-center gap-2 text-brand font-semibold text-sm hover:underline">View all projects →</Link>
          </div>
        </div>
      </section>

      <StatsBar />
      <Testimonials />
      <Certifications />

      {/* Why Dynatec */}
      <section className="py-16 lg:py-28 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-brand font-semibold uppercase text-sm tracking-wider mb-3">Why Dynatec</p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-steel leading-tight mb-6">Engineering performance with safety, speed and reliability.</h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                Our approach combines technical excellence with strong project management and safety compliance. This ensures fast, cost-effective deliveries that meet client requirements.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { title: "End-to-End Delivery", desc: "From planning to commissioning, we manage every project phase." },
                  { title: "Safety First", desc: "Strict adherence to workplace safety and regulatory standards." },
                  { title: "Fast Response", desc: "Rapid support for breakdowns, maintenance and project needs." },
                  { title: "Cost Efficiency", desc: "We maximize performance while controlling project costs." },
                ].map((f) => (
                  <div key={f.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                    <h3 className="font-semibold text-steel mb-2">{f.title}</h3>
                    <p className="text-slate-600 text-sm">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
                <Image src="/assets/images/office.png" alt="Engineering team working" fill className="object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand text-white rounded-3xl p-6 shadow-xl hidden lg:block">
                <p className="text-3xl font-heading leading-none mb-1">10+</p>
                <p className="text-sm text-white/80">Years of Industrial Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Process />

      {/* Industries Served */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="container">
          <div className="max-w-xl mb-14">
            <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-3">Industries We Serve</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-steel leading-tight">Tailored engineering for every sector.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industries.slice(0, 4).map((ind: any) => (
              <div key={ind.slug} className="p-6 rounded-xl border border-slate-200 bg-white hover:border-brand/30 transition-all">
                <h3 className="font-heading text-lg text-steel mb-2">{ind.name}</h3>
                <p className="text-slate-500 text-sm">{ind.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/industries" className="inline-flex items-center gap-2 text-brand font-semibold text-sm">View all industries we serve →</Link>
          </div>
        </div>
      </section>

      <FAQ
        title="Common Questions Before You Request a Quote"
        subtitle="What industrial buyers ask before issuing a PO."
        items={[
          { q: "What does a typical project cost?", a: "Site audit is free in Nairobi metro. After audit, we send a fixed-price proposal in 24h — e.g., preventive maintenance from KES 85k/month per line, PPE kits from KES 8,200 (bulk). No hidden costs, spares and warranty included." },
          { q: "Are you licensed and insured?", a: "Yes — NCA Category 3, EBK-licensed engineers, OSHA 2007 compliant, KEBS-certified materials, and insured work. We provide test certs, NDT, and O&M manuals for your audit file." },
          { q: "How fast can you mobilize?", a: "24–48h in Nairobi/Thika/Ruiru, 72h nationally for standard installs. Emergency breakdown: same-day assessment for contract clients." },
          { q: "Do you stock spares?", a: "We kit critical spares for your line (bearings, seals, belts) and hold them in Ruiru. Emergency dispatch in 24h." },
        ]}
      />

      {/* SEO Rich Content */}
      <section className="py-16 bg-slate-50 border-t">
        <div className="container max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl text-steel mb-6 text-center">Kenya’s Industrial Engineering Partner — From Concept to Commissioning</h2>
          <div className="prose prose-slate max-w-none text-sm leading-relaxed text-slate-600">
            <p>
              Dynatec Industrial Solutions Ltd is a <strong>mechanical and electrical engineering company in Kenya</strong> headquartered in Ruiru, off Thika Superhighway, serving manufacturing, construction, mining, energy, logistics, healthcare, and government clients across Nairobi, Thika, Athi River, Mombasa, Kisumu, and Nakuru. We deliver <strong>turnkey industrial solutions</strong>: plant installation, piping and fabrication, power distribution, generator and ATS systems, control panels and PLC/SCADA, preventive and predictive maintenance, CCTV and access control, and <strong>KEBS-certified PPE</strong> — all with EBK-stamped drawings, NDT reports, and O&M manuals that pass NCA and OSHA audits first time.
            </p>
            <p>
              Our difference is field-measured, not brochure. On 47 lines we maintain, <strong>unplanned downtime fell 30–40%</strong> and MTBF rose 20–30% with our KES 85k/month preventive contracts. A Thika packaging line went from 14% to 3% downtime in 4 weeks; an Athi River cement plant eliminated KPLC penalties (KES 120k/month) with a PFC bank that paid back in 5.4 months. Every project includes a <strong>1-day site audit, 24h fixed-price proposal, licensed crew, insured work, and 2-year workmanship warranty</strong> — with spares kitted in Ruiru and dispatched in 24h. Whether you need <Link href="/service/mechanical-engineering" className="text-brand font-semibold hover:underline">mechanical engineering</Link>, <Link href="/service/electrical-engineering" className="text-brand font-semibold hover:underline">electrical works</Link>, <Link href="/service/industrial-maintenance" className="text-brand font-semibold hover:underline">industrial maintenance</Link>, <Link href="/service/cctv-installation" className="text-brand font-semibold hover:underline">CCTV installation</Link>, or <Link href="/service/safety-solutions" className="text-brand font-semibold hover:underline">PPE supply</Link>, we handle compliance so you handle production.
            </p>
            <p>
              Explore <Link href="/industries" className="text-brand font-semibold hover:underline">industries we serve</Link>, see <Link href="/projects" className="text-brand font-semibold hover:underline">case studies</Link> with metrics, or browse <Link href="/ppe-products" className="text-brand font-semibold hover:underline">32 PPE products</Link> in 8 categories — all with batch KEBS docs and 7-day swap. Prefer to read first? Our <Link href="/blog" className="text-brand font-semibold hover:underline">engineering blog</Link> covers preventive maintenance, electrical safety checklists, and workplace safety best practices for Kenyan industries, with downloadable OSHA checklists.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2 text-xs">
            {["Mechanical Engineering Kenya", "Electrical Engineering Nairobi", "Industrial Maintenance Kenya", "PPE Suppliers Kenya", "CCTV Installation Kenya", "NCA Licensed Contractor"].map((k) => (
              <span key={k} className="rounded-full border bg-white px-3 py-1 font-medium text-slate-600">{k}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="quote-form" className="py-16 lg:py-20 bg-white border-t border-slate-100">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-2">
              <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-3">Request a Quote</p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-steel leading-tight mb-6">Start your project with Dynatec today.</h2>
              <p className="text-slate-600 leading-relaxed mb-8">Tell us about your requirements and our engineering team will deliver a tailored proposal.</p>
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
