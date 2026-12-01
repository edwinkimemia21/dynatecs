export function Process() {
  const steps = [
    { n: "01", title: "Site Audit (Day 1)", desc: "We walk your line, log failures, measure loads and check compliance. You get a photo report." },
    { n: "02", title: "Proposal + Spares (Day 2)", desc: "Fixed-price proposal with spares, timeline, warranty and KEBS docs. No hidden costs." },
    { n: "03", title: "Mobilize & Install", desc: "Licensed crew, insured work, daily progress photos. Your production keeps running." },
    { n: "04", title: "Test & Commission", desc: "Load tests, thermography and calibration. We don’t leave until it passes." },
    { n: "05", title: "Handover + Training", desc: "O&M manual, spares list and operator training. 2-year workmanship warranty." },
  ];

  return (
    <section className="section bg-white">
      <div className="container">
        <div className="section-head flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow">How we deliver</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
              From audit to commissioning — 5 steps, zero surprises.
            </h2>
          </div>
          <p className="text-sm text-slate-500">Avg. 3–7 days for standard installs.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s) => (
            <div key={s.n} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-brand/30 hover:bg-white">
              <p className="font-heading text-3xl leading-none text-brand">{s.n}</p>
              <h3 className="mt-3 text-sm font-semibold leading-snug text-steel">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-500">Emergency breakdown: 24–48h mobilization in Nairobi region. Fixed-price proposals in 24h — never dayworks.</p>
      </div>
    </section>
  );
}
