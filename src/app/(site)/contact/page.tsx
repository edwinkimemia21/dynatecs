import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Contact Us — Dynatec Industrial Solutions | Spur Mall, Ruiru | 4.2h Reply",
  description: "Spur Mall, Ruiru (Thika Superhighway) — 30 min from Nairobi CBD. Call +254 143 293 534 (24/7 breakdown), WhatsApp cart in 30s, audit in 24–48h, proposal in 24h.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "Contact Us", item: "https://dynatecltd.com/contact" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ContactPage", url: "https://dynatecltd.com/contact", name: "Contact Us — Dynatec Industrial Solutions" }) }} />

      <div className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="container">
          <nav className="flex text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-steel">Contact Us</span>
          </nav>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-3">Contact • Spur Mall, Ruiru • 30 min from Nairobi CBD • 4.2h Avg Reply</p>
              <h1 className="font-heading text-4xl text-steel mb-4 leading-tight">Connect with Dynatec — Get an Engineer, Not a Call Center</h1>
              <p className="text-slate-600 mb-6 leading-relaxed">Whether it’s a <Link href="/service/mechanical-engineering" className="text-brand font-semibold hover:underline">jammed conveyor at Thika</Link>, <Link href="/service/electrical-engineering" className="text-brand font-semibold hover:underline">KPLC penalties at Athi River</Link>, or <Link href="/ppe-products" className="text-brand font-semibold hover:underline">180 helmets for Kwale</Link> — you get an EBK/KETRB engineer in 4.2h avg (8am–6pm EAT) and a site audit in 24–48h (Nairobi/Thika). 24/7 for breakdowns.</p>

              <div className="grid gap-4 mb-6">
                <div className="rounded-2xl border bg-slate-50 p-4">
                  <h4 className="font-semibold text-steel text-sm">📍 Office & Warehouse — Visit Us</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">Spur Mall, 2nd Floor, Ruiru — Thika Superhighway (Exit 7), 30m from Nairobi CBD. Parking at Spur Mall, signage “Dynatec Industrial Solutions”. Warehouse: spares kitted, PPE stock, NDT kit. Mon–Sat 8am–6pm, Sun by appointment.</p>
                  <p className="text-xs text-slate-500 mt-1">Matatu: 237/Thika Road → Ruiru Spur Mall. Landmark: opposite Ruiru Bypass.</p>
                </div>
                <div className="rounded-2xl border bg-white p-4 flex gap-3">
                  <div className="w-10 h-10 bg-brand/10 rounded-full flex items-center justify-center text-brand shrink-0">📞</div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-steel text-sm">Phone — Fastest for Breakdowns</h4>
                    <a href="tel:+254143293534" className="text-brand font-bold">+254 143 293 534</a>
                    <span className="text-xs text-slate-500 ml-2">24/7 breakdown • 4h SLA for contract • Next-day ad-hoc</span>
                    <p className="text-xs text-slate-500">WhatsApp same number — cart checkout in 30s, catalog PDF on request.</p>
                  </div>
                </div>
                <div className="rounded-2xl border bg-white p-4 flex gap-3">
                  <div className="w-10 h-10 bg-brand/10 rounded-full flex items-center justify-center text-brand shrink-0">✉️</div>
                  <div>
                    <h4 className="font-semibold text-steel text-sm">Email — For Quotes & Docs</h4>
                    <a href="mailto:info@dynatecltd.com" className="text-slate-600 hover:text-brand font-semibold">info@dynatecltd.com</a>
                    <span className="text-xs text-slate-500 ml-2">Avg 4.2h (8am–6pm EAT) • Attach KEBS docs, drawings on reply</span>
                    <p className="text-xs text-slate-500">Use subject “Mechanical/Electrical/PPE — [Your Plant]” for 2× faster routing.</p>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3 mb-6">
                <div className="rounded-xl border bg-white p-3 text-center">
                  <p className="text-xs font-bold tracking-wider uppercase text-brand">Mechanical</p>
                  <p className="text-xs text-slate-600 mt-1">Bearing/vibration? Ask for Peter — 200+ lines</p>
                  <a href="tel:+254143293534" className="text-xs font-semibold text-brand">Call Peter →</a>
                </div>
                <div className="rounded-xl border bg-white p-3 text-center">
                  <p className="text-xs font-bold tracking-wider uppercase text-brand">Electrical</p>
                  <p className="text-xs text-slate-600 mt-1">Penalties/trips? Ask for Faith — 7-day load log</p>
                  <a href="tel:+254143293534" className="text-xs font-semibold text-brand">Call Faith →</a>
                </div>
                <div className="rounded-xl border bg-white p-3 text-center">
                  <p className="text-xs font-bold tracking-wider uppercase text-brand">PPE Bulk 50+</p>
                  <p className="text-xs text-slate-600 mt-1">Fit test + KES 8,200/kit + KEBS docs</p>
                  <a href="https://wa.me/254143293534?text=Hello%20Dynatec%2C%20need%20PPE%20bulk%20quote%20for%2050%20staff." target="_blank" className="text-xs font-semibold text-brand">WhatsApp →</a>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs font-bold tracking-wider uppercase text-slate-500 mb-2">Find Us — Spur Mall, Ruiru</p>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.033598478328!2d36.96771927496534!3d-1.1363864988527261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f3fc955678a67%3A0xb42cac64d8e16dea!2sSpur%20Mall!5e0!3m2!1sen!2ske!4v1781509506068!5m2!1sen!2ske"
                  style={{ border: 0, width: "100%", maxWidth: 600, height: 300 }}
                  className="rounded-2xl border"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dynatec Industrial Solutions office location map — Spur Mall, Ruiru"
                />
                <p className="text-xs text-slate-500 mt-2">30m from Nairobi CBD via Thika Superhighway. Free audit in Nairobi metro for contracts &gt;3 months — we come to you in 24–48h.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <h3 className="font-heading text-2xl text-steel mb-2">Send us a Message — 4.2h Reply</h3>
              <p className="text-sm text-slate-500 mb-6">Tell us: 1) Industry 2) Top 2 pains 3) Location/shift pattern. We reply with audit date + priced plan. Or <a href="tel:+254143293534" className="text-brand font-semibold">call for immediate engineer</a>.</p>
              <ContactForm />
              <div className="mt-4 rounded-xl bg-white border p-3 text-xs">
                <p className="font-semibold text-steel">What to include for fastest quote:</p>
                <ul className="mt-1 space-y-1 text-slate-600">
                  <li>• Photos of line/panel/PPE need + count</li>
                  <li>• Location (Thika/Athi/Kwale/Nairobi) & access hours</li>
                  <li>• Budget range & timeline (audit free if &gt;3 mo contract)</li>
                </ul>
              </div>
              <p className="mt-3 text-xs text-slate-500 text-center">By submitting you agree to reply via email/phone. 127 quotes last 30 days. No spam — just a proposal + KEBS docs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl text-steel mb-6 text-center">What Happens After You Contact Us? — Day 1 Audit, Day 2 Price, 72h Mobilization</h2>
          <div className="grid gap-6 lg:grid-cols-3 mb-8">
            <div className="rounded-2xl border bg-white p-6 text-center">
              <p className="font-heading text-2xl text-brand">04h</p>
              <p className="text-sm font-semibold text-steel">Avg. First Reply (8am–6pm EAT)</p>
              <p className="text-xs text-slate-500">Engineer assigned • WhatsApp/email/call • Mon–Sat. 24/7 for breakdown.</p>
            </div>
            <div className="rounded-2xl border bg-white p-6 text-center">
              <p className="font-heading text-2xl text-brand">24h</p>
              <p className="text-sm font-semibold text-steel">Fixed-Price Proposal + Photo Report</p>
              <p className="text-xs text-slate-500">After 1-day audit (free Nairobi metro). Spares, warranty, KEBS docs included.</p>
            </div>
            <div className="rounded-2xl border bg-white p-6 text-center">
              <p className="font-heading text-2xl text-brand">24–72h</p>
              <p className="text-sm font-semibold text-steel">Mobilization Ruiru → Site</p>
              <p className="text-xs text-slate-500">Licensed crew, insured, daily photos. You keep one line running.</p>
            </div>
          </div>
          <div className="prose prose-slate max-w-none text-sm leading-relaxed text-slate-600">
            <p>
              Contacting <strong>Dynatec Industrial Solutions Ltd</strong> at Spur Mall, Ruiru is the fastest way to get a licensed <strong>industrial engineering company in Kenya</strong> on your site. Whether you need <Link href="/service/mechanical-engineering" className="text-brand font-semibold hover:underline">mechanical installation (Thika -72% downtime)</Link>, <Link href="/service/electrical-engineering" className="text-brand font-semibold hover:underline">electrical power and automation (Athi penalties 0)</Link>, <Link href="/service/industrial-maintenance" className="text-brand font-semibold hover:underline">preventive maintenance (Kwale 98.1%)</Link>, or <Link href="/service/safety-solutions" className="text-brand font-semibold hover:underline">PPE with KEBS docs (Kwale 0 obs)</Link>, our engineers respond in 4.2h average and audit within 24–48h in Nairobi/Thika. We serve <Link href="/industries/manufacturing" className="text-brand font-semibold hover:underline">manufacturing</Link>, <Link href="/industries/construction" className="text-brand font-semibold hover:underline">construction</Link>, <Link href="/industries/mining" className="text-brand font-semibold hover:underline">mining</Link>, and <Link href="/industries/energy-utilities" className="text-brand font-semibold hover:underline">energy</Link> — with NCA, EBK, and OSHA compliance handled. Prefer to visit? We’re 30m from Nairobi CBD via Thika Superhighway, with parking at Spur Mall. Or <Link href="/quote" className="text-brand font-semibold hover:underline">request a quote</Link> for a fixed price in 24h.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs">
            <span className="rounded-full border bg-white px-3 py-1 font-medium text-slate-600">EBK-stamped drawings</span>
            <span className="rounded-full border bg-white px-3 py-1 font-medium text-slate-600">KEBS D-mark batch docs</span>
            <span className="rounded-full border bg-white px-3 py-1 font-medium text-slate-600">NDT + thermography</span>
            <span className="rounded-full border bg-white px-3 py-1 font-medium text-slate-600">2-year warranty</span>
            <span className="rounded-full border bg-white px-3 py-1 font-medium text-slate-600">Insured & bonded</span>
          </div>
        </div>
      </section>
    </>
  );
}
