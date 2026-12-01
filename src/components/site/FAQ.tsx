export type FAQItem = { q: string; a: string };

export function FAQ({ title = "Frequently Asked Questions", subtitle, items }: { title?: string; subtitle?: string; items: FAQItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
  return (
    <section className="py-16 bg-slate-50">
      <div className="container max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-3">FAQ</p>
          <h2 className="font-heading text-3xl text-steel">{title}</h2>
          {subtitle && <p className="mt-2 text-slate-600">{subtitle}</p>}
        </div>
        <div className="space-y-3">
          {items.map((it) => (
            <details key={it.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-sm">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                <h3 className="font-semibold text-steel text-left">{it.q}</h3>
                <span className="text-brand group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
