export function Certifications() {
  const certs = [
    { title: "NCA Licensed", desc: "Category 3 • Electrical & Mechanical", badge: "NCA" },
    { title: "EBK / KETRB", desc: "Licensed engineers & technicians", badge: "EBK" },
    { title: "OSHA 2007", desc: "Compliant & audited", badge: "OSHA" },
    { title: "KEBS Certified", desc: "PPE & materials", badge: "KEBS" },
    { title: "ISO 45001", desc: "Aligned HSE system", badge: "ISO" },
    { title: "Insured & Bonded", desc: "Work & liability cover", badge: "INS" },
  ];

  return (
    <section className="section-tight border-y border-slate-200 bg-slate-50">
      <div className="container">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Compliance handled</p>
            <h3 className="font-heading text-2xl text-steel lg:text-3xl">Licensed, certified, insured — audit-ready.</h3>
          </div>
          <p className="max-w-md text-sm text-slate-500">Docs provided with every handover. Pass KEBS/NCA/OSHA first time.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {certs.map((c) => (
            <div key={c.title} className="rounded-xl border border-slate-200 bg-white p-4 text-center">
              <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-[10px] font-bold tracking-wide text-white">{c.badge}</div>
              <p className="text-sm font-semibold leading-tight text-steel">{c.title}</p>
              <p className="mt-1 text-xs leading-snug text-slate-500">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
