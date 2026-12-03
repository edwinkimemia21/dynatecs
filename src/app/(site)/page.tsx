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
  title: "Stop Losing Production Days to Downtime | Dynatec Kenya",
  description:
    "Free 47-point plant health assessment. Fixed price in writing within 24 hours, 2-year warranty, 98.2% uptime on maintained lines. Mechanical, electrical, maintenance, CCTV, PPE — one partner.",
  path: "/",
  image: "https://dynatecltd.com/assets/images/meta.jpg",
});

const serviceOutcomes: Record<string, { outcome: string; price: string }> = {
  "mechanical-engineering": { outcome: "Laser-aligned installs that cut unplanned stops by up to 72%.", price: "From KES 85k/mo per line" },
  "electrical-engineering": { outcome: "Stable power, zero KPLC penalties, 8-second backup that actually kicks in.", price: "Audit from KES 45k" },
  "industrial-maintenance": { outcome: "Preventive plans holding 98.1% availability on real fleets.", price: "From KES 85k/mo per line" },
  "cctv-installation": { outcome: "4K evidence-grade CCTV that cut theft 90% in 60 days.", price: "8-cam kit from KES 280k" },
  "safety-solutions": { outcome: "KEBS-certified PPE workers actually wear — zero audit observations.", price: "Kits from KES 9,500" },
  "project-management": { outcome: "One PMO, one date, one handover file — zero punch list.", price: "Fee 8–12% of install" },
};

const projectMetrics: Record<string, string> = {
  "manufacturing-plant-upgrade": "Downtime 14% → 3% in 4 weeks",
  "power-system-installation": "KPLC penalties KES 120k → 0",
  "safety-ppe-rollout": "12 observations → 0 in 6 months",
  "industrial-maintenance-mining": "98.1% availability on 340t fleet",
  "cctv-surveillance-project": "Theft −90% in 60 days",
  "electrical-infrastructure": "Passed KEBS first time",
};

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
      <section className="relative flex min-h-[calc(100svh-100px)] items-center overflow-hidden text-white lg:min-h-[calc(100svh-112px)]">
        <div className="absolute inset-0">
          <Image src="/assets/images/fact.jpg" alt="Dynatec engineers keeping a Kenyan production line running" fill className="object-cover" priority fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-slate-950/5" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/50 to-transparent" />
        </div>
        <div className="container relative py-14 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/85 backdrop-blur-sm sm:text-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Free 47-point plant health assessment — this week’s slots open
            </span>
            <h1 className="font-heading text-4xl leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Every stopped hour costs you. We make the stops stop.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg lg:text-xl">
              One engineering partner for mechanical, electrical, maintenance, CCTV and safety. We find every leak in your plant in one day, then fix it at a fixed price in writing — backed by a 2-year warranty.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              {["Fixed price in 24h", "2-year warranty", "NCA • EBK • KEBS", "98.2% uptime held"].map((b) => (
                <span key={b} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-semibold text-white/90">{b}</span>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:brightness-110"
              >
                Claim my free plant assessment
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </Link>
              <Link
                href="/projects/manufacturing-plant-upgrade"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-7 py-3.5 text-base font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
              >
                See proof: −72% downtime in 4 weeks
              </Link>
            </div>
            <p className="mt-4 text-xs text-white/60">Engineer replies in 4.2h average • 200+ installs • Insured, bonded, audit-ready</p>
          </div>
        </div>
        <div className="absolute bottom-6 right-6 hidden rounded-2xl border border-white/15 bg-slate-950/60 p-5 backdrop-blur-md lg:block">
          <p className="font-heading text-3xl leading-none text-white">47-pt</p>
          <p className="mt-1 max-w-[11rem] text-xs leading-relaxed text-slate-300">Photo report of every fault, priced fix for each — free in Nairobi metro.</p>
        </div>
      </section>

      <StatsBar />

      {/* Cost of waiting */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-head max-w-2xl">
            <p className="eyebrow">The cost of doing nothing</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
              The breakdown you postpone is the most expensive one.
            </h2>
            <p className="mt-3 text-slate-600">Three silent leaks we find in almost every first audit — each one bigger than our fee.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
            {[
              { n: "01", title: "Stoppages you stopped counting", desc: "Micro-stops of 7–11 minutes, several times a shift. At typical margins that is six figures leaking every week — with no ticket and no trend.", cost: "≈ KES 176k/day on a 20h line" },
              { n: "02", title: "Penalties you call normal", desc: "KPLC power-factor penalties of 20–35% and inflated energy bills from misaligned drives and untuned banks. Most plants pay for years.", cost: "≈ KES 90–150k every month" },
              { n: "03", title: "The 2am failure", desc: "One seized gearbox or burnt panel wipes out a week of margin, plus air-freighted spares and supermarket penalties. All of it preventable.", cost: "One event: KES 2M+" },
            ].map((c) => (
              <div key={c.n} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-brand/30 hover:bg-white hover:shadow-lg lg:p-7">
                <p className="font-heading text-lg text-brand">{c.n}</p>
                <h3 className="mt-2 font-heading text-xl leading-snug text-steel">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.desc}</p>
                <p className="mt-4 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white">{c.cost}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link href="/quote" className="inline-flex items-center justify-center rounded-xl bg-brand px-7 py-3 text-sm font-semibold text-white shadow-md shadow-brand/20 transition hover:brightness-110">Find my leaks — free assessment</Link>
            <p className="text-sm text-slate-500">If the audit finds nothing to fix, you pay nothing. That is the deal.</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-slate-50">
        <div className="container">
          <div className="section-head flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">What we fix</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
                Six fixes. One throat to choke.
              </h2>
              <p className="mt-3 text-slate-600">No four-contractor chase. One audit, one fixed price, one handover file your auditor will love.</p>
            </div>
            <Link href="/services" className="hidden text-sm font-semibold text-brand hover:underline sm:inline-flex">Compare all services →</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.slice(0, 6).map((s: any, i: number) => {
              const o = serviceOutcomes[s.slug] || { outcome: s.summary, price: "Fixed price after free assessment" };
              return (
                <Link
                  key={s.slug}
                  href={`/service/${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg lg:p-7"
                >
                  <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 font-heading text-lg text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-heading text-xl leading-snug text-steel transition-colors group-hover:text-brand">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{o.outcome}</p>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wider text-brand">{o.price}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-steel">Get this fixed →</span>
                </Link>
              );
            })}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href="/services" className="text-sm font-semibold text-brand">Compare all services →</Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-head flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">Before → after</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
                Don’t take our word. Take their meters.
              </h2>
              <p className="mt-3 text-slate-600">Every result below was measured on site — before we arrived, and after we left.</p>
            </div>
            <Link href="/projects" className="hidden text-sm font-semibold text-brand hover:underline sm:inline-flex">All case studies →</Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
            {projects.slice(0, 3).map((p: any) => (
              <article key={p.slug} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm transition hover:shadow-lg">
                <Link href={`/projects/${p.slug}`} className="relative block h-52 w-full overflow-hidden">
                  <Image src={p.image || "/assets/images/industry.jpg"} alt={p.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand shadow-sm">{p.location || "Kenya"}</span>
                </Link>
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  {projectMetrics[p.slug] && (
                    <p className="mb-2 inline-flex w-fit rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">{projectMetrics[p.slug]}</p>
                  )}
                  <h3 className="font-heading text-2xl leading-snug text-steel transition-colors group-hover:text-brand">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{p.summary}</p>
                  <Link href={`/projects/${p.slug}`} className="mt-5 inline-flex text-sm font-semibold text-brand">See how they did it →</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href="/projects" className="text-sm font-semibold text-brand">All case studies →</Link>
          </div>
        </div>
      </section>

      {/* Why Dynatec */}
      <section className="section bg-slate-900 text-white">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow !text-emerald-400">Why plants switch to Dynatec</p>
              <h2 className="font-heading text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
                Contractors sell hours. We sell uptime.
              </h2>
              <p className="mt-4 leading-relaxed text-slate-300">
                Four reasons procurement, engineering and HSE all sign the same PO — and renew it.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  { title: "One owner, zero finger-pointing", desc: "Mechanical, electrical, maintenance and safety under one PMO. When the line stops, there is exactly one number to call." },
                  { title: "Price in writing before we start", desc: "Fixed proposal in 24h with spares, timeline and warranty itemised. No dayworks, no provisional sums, no埋单 surprises." },
                  { title: "An audit file, not a receipt", desc: "EBK stamps, KEBS docs, NDT, thermography and O&M manuals. 95% of our clients pass NCA/OSHA first time." },
                  { title: "We stay after handover", desc: "24/7 standby, 4h response for contract clients, quarterly health checks. 47 lines under our care run at 98.2% today." },
                ].map((f) => (
                  <div key={f.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <h3 className="text-sm font-semibold text-white">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{f.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link href="/quote" className="inline-flex items-center justify-center rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110">Start with the free assessment</Link>
                <Link href="/about" className="text-sm font-semibold text-emerald-400 hover:underline">Meet the team →</Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
                <Image src="/assets/images/office.png" alt="Dynatec engineering team at work" fill className="object-cover" />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-brand p-6 text-white shadow-xl lg:block">
                <p className="font-heading text-3xl leading-none">98.2%</p>
                <p className="mt-1 text-sm text-white/80">Uptime held across 47 lines today</p>
              </div>
              <div className="absolute -right-4 top-6 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl lg:block">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Fixed price in</p>
                <p className="font-heading text-2xl text-steel">24h</p>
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
              <p className="eyebrow">Who we serve</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
                We speak your shift’s language.
              </h2>
              <p className="mt-3 text-slate-600">Eight sector playbooks — checklists, spares and compliance docs ready before we arrive.</p>
            </div>
            <Link href="/industries" className="hidden text-sm font-semibold text-brand hover:underline sm:inline-flex">Find your playbook →</Link>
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
            <Link href="/industries" className="text-sm font-semibold text-brand">Find your playbook →</Link>
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="section bg-white">
        <div className="container">
          <div className="overflow-hidden rounded-3xl bg-slate-900 text-white">
            <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:p-14">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">The Dynatec guarantee</p>
                <h2 className="mt-3 font-heading text-3xl leading-tight sm:text-4xl">Hiring us is the safest line on your budget.</h2>
                <ul className="mt-6 space-y-4">
                  {[
                    { t: "Fixed price in writing", d: "Agreed before we touch a spanner. If we missed something in our audit, that is our cost — not yours." },
                    { t: "2-year workmanship warranty", d: "Alignment drifts, a joint we welded fails, a setting we made trips the line — we come back and make it right, free." },
                    { t: "Audit that pays for itself", d: "Our assessment finds savings or faults worth multiples of the project — or you learn your plant is healthy, free." },
                  ].map((g) => (
                    <li key={g.t} className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-slate-900">✓</span>
                      <div>
                        <p className="font-semibold">{g.t}</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">{g.d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-center rounded-2xl bg-white/5 p-7 ring-1 ring-white/10 lg:p-8">
                <p className="font-heading text-5xl leading-none text-white">24<span className="text-2xl text-slate-300">h</span></p>
                <p className="mt-3 font-semibold">From walk-through to priced proposal.</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">Photo report, spares kit, timeline, KEBS docs and warranty — itemised, so procurement can approve in one sitting.</p>
                <Link href="/quote" className="mt-6 inline-flex items-center justify-center rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110">Claim my free assessment</Link>
                <p className="mt-3 text-center text-xs text-slate-400">No obligation • Engineer replies in 4.2h</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ
        title="Straight answers before you sign"
        subtitle="What plant managers, HSE and procurement ask us every week."
        items={[
          { q: "What will this cost me?", a: "Less than one breakdown. After a free 47-point assessment you get a fixed price in writing within 24h — e.g. preventive maintenance from KES 85k/month per line, PPE kits from KES 8,200 in bulk. No dayworks, no provisional sums." },
          { q: "How fast can you be on my site?", a: "Same-week assessments in Nairobi, Thika and Ruiru; 24–48h mobilisation for standard work and 72h nationally. Breakdown cover for contract clients runs 24/7 with 4h response." },
          { q: "Are you licensed? Will this pass audit?", a: "Yes — NCA Category 3, EBK-licensed engineers, OSHA 2007 compliant, KEBS-certified materials. We hand over stamped drawings, test certs, NDT and O&M manuals. 95% of clients pass first time." },
          { q: "What if you find nothing wrong?", a: "Then the assessment was free and you gain a certified health record of your plant. Most assessments find six figures in recoverable losses — that is why we can afford to make this offer." },
        ]}
      />

      {/* Quote Form */}
      <section id="quote-form" className="section bg-slate-50">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
            <div className="lg:col-span-2">
              <p className="eyebrow">Free 47-point assessment</p>
              <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
                Know exactly what your plant is costing you — by next week.
              </h2>
              <ol className="mt-6 space-y-4">
                {[
                  { n: "1", t: "Tell us about your plant", d: "60 seconds below — or WhatsApp us photos of the line." },
                  { n: "2", t: "We walk it with your team", d: "One day on site. 47 checks, photos, measurements. Zero downtime needed." },
                  { n: "3", t: "You get the priced truth", d: "Every fault, its cost, and its fixed-price fix — within 24 hours." },
                ].map((s) => (
                  <li key={s.n} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-sm text-white">{s.n}</span>
                    <div>
                      <p className="font-semibold text-steel">{s.t}</p>
                      <p className="mt-0.5 text-sm text-slate-600">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-sm font-semibold text-steel">Rather just talk?</p>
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
