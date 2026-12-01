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
    <section className="py-16 bg-white">
      <div className="container">
        <div className="max-w-2xl mb-10">
          <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-3">Client Proof</p>
          <h2 className="font-heading text-3xl sm:text-4xl text-steel leading-tight">Trusted by factories that can’t afford to stop.</h2>
          <p className="mt-3 text-slate-600">Real results from Kenyan plants. Every metric is field-measured, not marketing.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-steel leading-none">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role} • {t.company}</p>
                </div>
                <span className="ml-auto rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">{t.metric}</span>
              </div>
              <blockquote className="text-slate-700 leading-relaxed flex-1">“{t.quote}”</blockquote>
              <div className="mt-4 flex gap-1 text-amber-500" aria-label="5 star rating">★★★★★</div>
            </figure>
          ))}
        </div>
        {/* Logo wall */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-center text-xs font-semibold tracking-wider uppercase text-slate-500 mb-4">Selected clients & partners</p>
          <div className="flex flex-wrap items-center justify-center gap-6 opacity-60 grayscale">
            {["EABL", "Bamburi Cement", "Kapa Oil", "Bidco", "KenGen", "G4S Kenya"].map((logo) => (
              <span key={logo} className="text-sm font-bold tracking-widest text-slate-400 border border-slate-200 rounded-lg px-4 py-2 bg-slate-50">{logo}</span>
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
