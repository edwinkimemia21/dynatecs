export function Certifications() {
  const certs = [
    { title: "NCA Licensed", desc: "Category 3 Electrical & Mechanical", badge: "NCA" },
    { title: "EBK / KETRB", desc: "Licensed engineers", badge: "EBK" },
    { title: "OSHA 2007", desc: "Compliant & audited", badge: "OSHA" },
    { title: "KEBS Certified", desc: "PPE & materials", badge: "KEBS" },
    { title: "ISO 45001", desc: "Aligned HSE system", badge: "ISO" },
    { title: "Insured & Bonded", desc: "Work & liability cover", badge: "INS" },
  ];
  return (
    <section className="py-10 bg-slate-50 border-y border-slate-200">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h3 className="font-heading text-xl text-steel">Licensed, Certified, Insured — Audit-Ready</h3>
          <p className="text-sm text-slate-500">Docs provided with every handover. Pass KEBS/NCA/OSHA first time.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {certs.map((c) => (
            <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{c.badge}</div>
              <p className="text-sm font-semibold text-steel leading-none">{c.title}</p>
              <p className="text-xs text-slate-500">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
