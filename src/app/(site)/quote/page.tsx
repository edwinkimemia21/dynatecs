import Link from "next/link";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Request a Quote — 24h Fixed Price, 1-Day Audit, Ruiru | Dynatec",
  description: "1-day audit (free Nairobi metro >3 mo) → 24h fixed-price proposal with spares, timeline, KEBS docs, 2-year warranty. Mechanical KES 85k/mo, electrical audit KES 45k, PPE KES 9,500.",
  path: "/quote",
});

export default function QuotePage() {
  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "Request a Quote", item: "https://dynatecltd.com/quote" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Request a Quote" }]} />

      <section className="section bg-white">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
            <div className="lg:col-span-2">
              <p className="eyebrow">Fixed-price proposal in 24h • 4.2h average reply</p>
              <h1 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">Request your free quote — audit in 1 day, price in 24h.</h1>
              <p className="mt-4 leading-relaxed text-slate-600">Tell us your <strong>industry, top two pains and location/shift pattern</strong> and an EBK engineer replies in 4.2h average with an audit date. <strong>Ruiru 24h • National 72h • Free audit Nairobi metro for contracts &gt;3 months.</strong> See proof: <Link href="/projects/manufacturing-plant-upgrade" className="font-semibold text-brand hover:underline">Thika -72%</Link>, <Link href="/projects/power-system-installation" className="font-semibold text-brand hover:underline">Athi penalties 0</Link>, <Link href="/projects/safety-ppe-rollout" className="font-semibold text-brand hover:underline">Kwale 0 observations</Link>.</p>

              <div className="space-y-4 mb-6">
                <div className="rounded-2xl border bg-slate-50 p-4">
                  <h4 className="font-semibold text-steel text-sm mb-2">What to Include for Fastest Routing</h4>
                  <ul className="space-y-1 text-sm text-slate-600">
                    <li>• Photos of line/panel/PPE need + quantity (e.g., “2 lines, 30 staff”)</li>
                    <li>• Location (Nairobi/Thika/Athi/Kwale) + shift hours + access constraints</li>
                    <li>• Current pain: downtime %, penalty amount, audit finding, theft incident</li>
                    <li>• Budget hint & timeline (we fit to FY/budget cycle)</li>
                  </ul>
                </div>
                <div className="rounded-2xl border bg-white p-4">
                  <h4 className="font-semibold text-steel text-sm mb-2">What You Get in 24 Hours — Not Just a Price</h4>
                  <ul className="space-y-1 text-sm text-slate-600">
                    <li>• <strong>Photo audit report</strong> (failures, loads, compliance gaps)</li>
                    <li>• <strong>Fixed-price proposal</strong> — spares kit, timeline, warranty, KEBS/docs, delivery</li>
                    <li>• <strong>O&M + training plan</strong> — Swahili toolbox, 2-year workmanship warranty</li>
                  </ul>
                </div>
                <div className="rounded-2xl border bg-amber-50 border-amber-200 p-4">
                  <h4 className="font-semibold text-amber-900 text-sm mb-1">Pricing Guidance — Fixed After Audit</h4>
                  <div className="grid gap-1 text-xs text-amber-800">
                    <div className="flex justify-between"><span>Mechanical preventive (per line)</span><span className="font-bold">KES 85k/mo</span></div>
                    <div className="flex justify-between"><span>Electrical audit (7-day log + report)</span><span className="font-bold">KES 45k</span></div>
                    <div className="flex justify-between"><span>CCTV 8-cam HD + NVR 30d</span><span className="font-bold">KES 280k</span></div>
                    <div className="flex justify-between"><span>PPE starter kit → bulk 50+</span><span className="font-bold">KES 9,500 → 8,200</span></div>
                    <div className="flex justify-between"><span>Project PM fee</span><span className="font-bold">8–12% or KES 150k</span></div>
                  </div>
                  <p className="text-xs text-amber-700 mt-2">Thika, Athi, Kwale quotes delivered in 24h avg. No hidden costs.</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <span className="text-brand">📍</span>
                  <div>
                    <p className="font-semibold text-steel text-sm">Spur Mall, Ruiru — Thika Superhighway</p>
                    <p className="text-slate-500 text-sm">2nd Floor + warehouse. 30m from Nairobi CBD, parking at Spur Mall. Mon–Sat 8am–6pm.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-brand">📞</span>
                  <div>
                    <p className="font-semibold text-steel text-sm">Phone — Fastest</p>
                    <a href="tel:+254143293534" className="text-brand font-bold text-sm">+254 143 293 534</a>
                    <span className="text-xs text-slate-500 ml-2">24/7 breakdown • 4h SLA (contract)</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-brand">✉️</span>
                  <div>
                    <p className="font-semibold text-steel text-sm">Email</p>
                    <a href="mailto:info@dynatecltd.com" className="text-slate-500 text-sm hover:text-brand">info@dynatecltd.com</a>
                    <span className="text-xs text-slate-500 ml-2">Avg 4.2h • KEBS docs attached</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="mb-4">
                <h2 className="font-heading text-2xl text-steel">Tell us your project — get an audit date today.</h2>
                <p className="mt-1 text-xs text-slate-500">127 quotes last 30 days • Manufacturing 42%, construction 28%, mining 15%, energy 15% • Average reply 4.2h</p>
              </div>
              <QuoteForm />
              <p className="mt-3 text-center text-xs text-slate-500">By submitting you agree to be contacted by email or phone. View the <Link href="/projects/manufacturing-plant-upgrade" className="font-semibold text-brand hover:underline">Thika case</Link> or <Link href="/ppe-products" className="font-semibold text-brand hover:underline">PPE shop (32 products)</Link> while you wait.</p>
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Industries we serve — with playbook</p>
                <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                  {["Manufacturing: Thika -72%", "Construction: theft -90%", "Energy: penalties 0", "Mining: 98.1% (340t)", "Logistics: 4h forklift SLA", "Government: PPRA ready"].map((k) => (
                    <span key={k} className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-slate-600">{k}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container">
          <div className="section-head mx-auto max-w-2xl text-center">
            <p className="eyebrow">What you get</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">In 24 hours — not just a price.</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
              <p className="font-heading text-2xl text-brand">Day 1</p>
              <h3 className="font-semibold text-steel mt-2">Site Audit — Photo Report (Free Nairobi metro &gt;3 mo)</h3>
              <p className="text-sm text-slate-600 mt-1">We walk your line, measure loads (PFC log), thermal scan (68°C hotspots), vibration, and compliance gaps. You get 12-page report.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
              <p className="font-heading text-2xl text-brand">Day 2</p>
              <h3 className="font-semibold text-steel mt-2">Fixed-Price Proposal + Spares + Warranty</h3>
              <p className="text-sm text-slate-600 mt-1">Scope, BOQ, spares kit (Ruiru), timeline (you keep one line), KEBS docs, 2-year warranty — no “TBD” or dayworks.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
              <p className="font-heading text-2xl text-brand">Day 3–7</p>
              <h3 className="font-semibold text-steel mt-2">Mobilize & Commission — Daily Photos</h3>
              <p className="text-sm text-slate-600 mt-1">Licensed crew, insured work, LOTO, test & commission (load test, earthing 3.2Ω), O&M + training, handover file.</p>
            </div>
          </div>
          <div className="mt-8 max-w-5xl text-sm leading-relaxed text-slate-600">
            <p>
              Requesting a <strong>quote from an industrial engineering company in Kenya</strong> shouldn’t take a week. At Dynatec, <strong>Spur Mall, Ruiru</strong> is 30m from Nairobi CBD, and our mobile teams cover Thika, Athi River, Mombasa, Kisumu, and Nakuru. Whether it’s <Link href="/service/mechanical-engineering" className="text-brand font-semibold hover:underline">mechanical installation (Thika -72% in 4 wks)</Link>, <Link href="/service/electrical-engineering" className="text-brand font-semibold hover:underline">electrical power (Athi 0 penalties, 32% saving)</Link>, <Link href="/service/industrial-maintenance" className="text-brand font-semibold hover:underline">preventive maintenance (Kwale 98.1% on 340t)</Link>, or <Link href="/service/safety-solutions" className="text-brand font-semibold hover:underline">PPE with KEBS docs (Kwale 0 obs)</Link>, we reply in 4.2h average and audit in 24–48h. We’ve delivered <strong>200+ projects</strong> for <Link href="/industries/manufacturing" className="text-brand font-semibold hover:underline">manufacturing</Link>, <Link href="/industries/construction" className="text-brand font-semibold hover:underline">construction</Link>, and <Link href="/industries/mining" className="text-brand font-semibold hover:underline">mining</Link> — with NCA, EBK, and OSHA compliance handled. Fill the form, or call <a href="tel:+254143293534" className="text-brand font-semibold hover:underline">+254 143 293 534</a> for an immediate engineer. See <Link href="/projects" className="text-brand font-semibold hover:underline">6 case studies</Link> or <Link href="/ppe-products" className="text-brand font-semibold hover:underline">32 PPE products</Link> while you wait.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs">
            {["Free Site Audit (Nairobi)", "24h Fixed Price", "2-Year Warranty", "KEBS Docs per Batch", "NCA 3 • EBK • OSHA", "47 Lines at 98.2% Today"].map((k) => (
              <span key={k} className="rounded-full border bg-white px-3 py-1 font-medium text-slate-600">{k}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
