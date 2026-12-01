export function Process() {
  const steps = [
    { n: "01", title: "Site Audit (Day 1)", desc: "We walk your line, log failures, measure loads, check compliance. You get a photo report." },
    { n: "02", title: "Proposal + Spares (Day 2)", desc: "Fixed-price proposal with spares, timeline, warranty, and KEBS docs. No hidden costs." },
    { n: "03", title: "Mobilize & Install", desc: "Licensed crew, insured work, daily progress photos. Your production keeps running." },
    { n: "04", title: "Test & Commission", desc: "Load tests, thermography, calibration. We don’t leave until it passes." },
    { n: "05", title: "Handover + Training", desc: "O&M manual, spares list, and operator training. 2-year workmanship warranty." },
  ];
  return (
    <section className="py-16 bg-white">
      <div className="container">
        <div className="max-w-2xl mb-10">
          <p className="text-brand font-semibold text-sm tracking-wider uppercase mb-3">How We Deliver</p>
          <h2 className="font-heading text-3xl sm:text-4xl text-steel leading-tight">From audit to commissioning — in 5 steps, with zero surprises.</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-5">
          {steps.map((s) => (
            <div key={s.n} className="relative rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="font-heading text-3xl text-brand leading-none">{s.n}</p>
              <h3 className="mt-2 font-semibold text-steel">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">Avg. 3–7 days for standard installs. Emergency breakdown: 24–48h mobilization in Nairobi region.</p>
      </div>
    </section>
  );
}
