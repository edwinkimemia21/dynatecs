export function StatsBar() {
  const stats = [
    { value: "200+", label: "Installs delivered", sub: "Across 8 industries" },
    { value: "98.2%", label: "Uptime on maintained lines", sub: "Measured MTBF" },
    { value: "10+", label: "Years in Kenya", sub: "NCA 3 • EBK licensed" },
    { value: "24–72h", label: "Mobilization, Ruiru → site", sub: "3 mobile teams" },
    { value: "2-yr", label: "Workmanship warranty", sub: "Insured & bonded" },
  ];

  return (
    <section className="bg-slate-900 text-white">
      <div className="container py-10 lg:py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">Proof, not promises</p>
          <p className="text-xs text-slate-400">Field records 2015–2025 • 47 lines under preventive maintenance today</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="border-l border-white/10 pl-5 first:border-0 first:pl-0 sm:first:border-l sm:first:pl-5 lg:first:border-0 lg:first:pl-0">
              <p className="font-heading text-3xl leading-none text-white lg:text-4xl">{s.value}</p>
              <p className="mt-2 text-sm font-semibold leading-snug text-white">{s.label}</p>
              <p className="mt-0.5 text-xs text-slate-400">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
