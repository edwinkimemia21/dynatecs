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
    <section className="section bg-slate-50">
      <div className="container max-w-4xl">
        <div className="section-head text-center">
          <p className="eyebrow">FAQ</p>
          <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">{title}</h2>
          {subtitle && <p className="mx-auto mt-3 max-w-2xl text-slate-600">{subtitle}</p>}
        </div>
        <div className="space-y-3">
          {items.map((it) => (
            <details key={it.q} className="group rounded-xl border border-slate-200 bg-white px-5 py-4 open:shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <h3 className="text-left font-semibold text-steel">{it.q}</h3>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
