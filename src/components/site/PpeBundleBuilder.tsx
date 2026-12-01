"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type Product = { slug: string; name: string; category: string; image?: string; badge?: string };

export function PpeBundleBuilder({ products }: { products: Product[] }) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);

  const toggle = (slug: string) => {
    const next = new Set(selected);
    if (next.has(slug)) next.delete(slug);
    else next.add(slug);
    setSelected(next);
  };

  const bundle = products.filter((p) => selected.has(p.slug));
  const bundleSummary = bundle.map((b) => `${b.name} (${b.category})`).join(", ");

  const submit = async () => {
    if (!name || !email || bundle.length === 0) {
      toast.error("Add at least one product and fill name + email.");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          phone,
          serviceSlug: "safety-solutions",
          message: `PPE Bundle Inquiry (${bundle.length} items): ${bundleSummary}. Please quote for bulk (50+ kits) with KEBS docs and 7-day swap. Delivery to: [add site].`,
          source: "/ppe-products#bundle",
        }),
      });
      const json = await res.json().catch(() => null);
      if (json?.success) {
        toast.success("Bundle quote sent! We’ll reply with bulk price + docs in 4 hours.");
        setSelected(new Set());
        setShowForm(false);
        setName("");
        setEmail("");
        setCompany("");
        setPhone("");
      } else {
        toast.error(json?.message || "Failed to send. Try emailing info@dynatecltd.com");
      }
    } catch {
      toast.error("Network error. Email info@dynatecltd.com");
    } finally {
      setSending(false);
    }
  };

  // Preset bundles
  const presets = [
    { label: "Construction Starter (5 pcs)", slugs: ["full-brim-hard-hat", "anti-fog-safety-goggles", "cut-level-5-gloves", "class-3-hi-vis-vest", "steel-toe-work-boots"] },
    { label: "Electrical Safe (4 pcs)", slugs: ["vented-safety-helmet", "electrical-insulating-gloves", "dielectric-safety-boots", "polycarbonate-face-shield"] },
    { label: "Mining Crew (6 pcs)", slugs: ["full-brim-hard-hat", "half-mask-respirator", "high-nrr-earmuffs", "cut-level-5-gloves", "steel-toe-work-boots", "full-body-harness"] },
  ];

  const applyPreset = (slugs: string[]) => {
    setSelected(new Set(slugs.filter((s) => products.some((p) => p.slug === s))));
    toast.success("Preset loaded — adjust and request quote.");
  };

  return (
    <div className="rounded-3xl border-2 border-brand/20 bg-white p-6 lg:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <h3 className="font-heading text-2xl text-steel">PPE Bundle Builder — Bulk Quote in 4 Hours</h3>
        <span className="rounded-full bg-brand text-white px-4 py-1 text-xs font-bold">KES 8,200/kit (50+ kits)</span>
      </div>
      <p className="text-sm text-slate-600 mb-4">Tick products to build a kit. We quote bulk with KEBS docs, training, and 7-day swap. No cheap imports.</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {presets.map((pre) => (
          <button key={pre.label} onClick={() => applyPreset(pre.slugs)} className="rounded-full border border-slate-300 bg-slate-50 px-4 py-1.5 text-xs font-semibold hover:border-brand hover:text-brand">
            {pre.label}
          </button>
        ))}
        <button onClick={() => setSelected(new Set())} className="rounded-full border px-4 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-50">
          Clear
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[320px] overflow-y-auto pr-1">
        {products.map((p) => {
          const isSelected = selected.has(p.slug);
          return (
            <label key={p.slug} className={`flex items-center gap-3 rounded-xl border p-3 cursor-pointer transition ${isSelected ? "border-brand bg-brand/5" : "border-slate-200 bg-slate-50 hover:border-brand/30"}`}>
              <input type="checkbox" checked={isSelected} onChange={() => toggle(p.slug)} className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-steel truncate">{p.name}</p>
                <p className="text-xs text-slate-500 truncate">{p.category} {p.badge ? `• ${p.badge}` : ""}</p>
              </div>
            </label>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <p className="text-sm font-semibold text-steel">{selected.size} items selected {bundle.length > 0 && <span className="font-normal text-slate-500">— {bundleSummary.slice(0, 80)}{bundleSummary.length > 80 ? "…" : ""}</span>}</p>
        <Button variant="brand" onClick={() => setShowForm((v) => !v)} disabled={selected.size === 0}>
          {showForm ? "Hide Form" : `Request Bundle Quote (${selected.size})`}
        </Button>
      </div>

      {showForm && (
        <div className="mt-6 grid gap-4 rounded-2xl border bg-slate-50 p-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <input placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm" />
            <input placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm" />
            <input placeholder="Email *" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm" />
            <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm" />
          </div>
          <p className="text-xs text-slate-500">We reply with bulk price, batch KEBS docs, and 7-day swap terms in ~4 hours (8am–6pm EAT). No spam.</p>
          <Button variant="brand" onClick={submit} disabled={sending} className="w-full">
            {sending ? "Sending…" : `Send Bundle Quote — ${selected.size} items`}
          </Button>
        </div>
      )}
    </div>
  );
}
