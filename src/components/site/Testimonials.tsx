import Image from "next/image";

const testimonials = [
  {
    quote: "Downtime fell from 12% to 3% in 4 weeks. Dynatec's preventive plan paid for itself in 2 months — we re-signed for 3 years.",
    name: "James Mwangi",
    role: "Plant Manager",
    company: "Thika Cloth Mills",
    avatar: "/assets/images/man.jpg",
    metric: "-75% downtime",
  },
  {
    quote: "They mobilized in 48 hours, installed the generator and ATS, and passed the KEBS inspection first time. No production lost.",
    name: "Aisha Noor",
    role: "Operations Lead",
    company: "Twiga Cement, Athi River",
    avatar: "/assets/images/meeting.jpg",
    metric: "48h mobilization",
  },
  {
    quote: "Our PPE audit used to fail. Dynatec supplied KEBS-certified kits with docs and training — we passed OSHA without a single observation.",
    name: "Peter Otieno",
    role: "HSE Manager",
    company: "Kwale Mining Site",
    avatar: "/assets/images/engineer.jpg",
    metric: "Zero audit findings",
  },
];

export function Testimonials() {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="section-head max-w-2xl">
          <p className="eyebrow">Client proof</p>
          <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
            Trusted by factories that can’t afford to stop.
          </h2>
          <p className="mt-3 text-slate-600">
            Real results from Kenyan plants. Every metric is field-measured, not marketing.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:p-7">
              <div className="mb-5 flex items-start gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-tight text-steel">{t.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{t.role} • {t.company}</p>
                </div>
                <span className="ml-auto shrink-0 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">{t.metric}</span>
              </div>
              <blockquote className="flex-1 text-slate-700 leading-relaxed">“{t.quote}”</blockquote>
              <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                <div className="flex gap-0.5 text-amber-500" aria-label="5 star rating">★★★★★</div>
                <span className="text-xs font-medium text-slate-500">Verified client</span>
              </div>
            </figure>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Selected clients & partners</p>
          <div className="flex flex-wrap items-center justify-center gap-3 opacity-70 grayscale sm:gap-6">
            {["EABL", "Bamburi Cement", "Kapa Oil", "Bidco", "KenGen", "G4S Kenya"].map((logo) => (
              <span key={logo} className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold tracking-widest text-slate-400">{logo}</span>
            ))}
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: testimonials.map((t, i) => ({
          "@type": "ListItem",
          position: i+1,
          item: {
            "@type": "Review",
            author: { "@type": "Person", name: t.name },
            reviewBody: t.quote,
            reviewRating: { "@type": "Rating", ratingValue: "5" }
          }
        }))
      })}} />
    </section>
  );
}
