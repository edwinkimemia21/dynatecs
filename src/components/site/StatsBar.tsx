export function StatsBar() {
  const stats = [
    { value: "200+", label: "Installations Delivered", sub: "Across 8 industries" },
    { value: "98.2%", label: "Uptime on Maintained Assets", sub: "Measured MTBF" },
    { value: "10+", label: "Years in Kenya", sub: "NCA • EBK Licensed" },
    { value: "24–72h", label: "Avg. Response & Mobilization", sub: "Nairobi + site teams" },
    { value: "100%", label: "OSHA 2007 Compliant", sub: "Insured & audited" },
  ];
  return (
    <section className="bg-slate-900 text-white py-10 border-y border-slate-800">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          {stats.map((s) => (
            <div key={s.label} className="pt-6 lg:pt-0 lg:px-6 first:pt-0 text-center lg:text-left">
              <p className="font-heading text-3xl lg:text-4xl leading-none text-white">{s.value}</p>
              <p className="mt-1 text-sm font-semibold text-white">{s.label}</p>
              <p className="text-xs text-slate-400">{s.sub}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">Source: Dynatec field records 2015–2025. Uptime measured on preventive contracts (n=47 lines).</p>
      </div>
    </section>
  );
}
