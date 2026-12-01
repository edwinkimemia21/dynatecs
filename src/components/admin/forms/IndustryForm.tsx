"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "../AdminToast";
import { RichTextEditor } from "../RichTextEditor";
import { ImageUpload } from "../ImageUpload";

type Industry = { id?: string; slug: string; name: string; description?: string | null; image?: string | null; sortOrder: number; isPublished: boolean };

export function IndustryForm({ initial }: { initial?: Industry }) {
  const router = useRouter();
  const isEdit = !!initial?.id;
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Industry>({
    slug: initial?.slug || "",
    name: initial?.name || "",
    description: initial?.description || "",
    image: initial?.image || "",
    sortOrder: initial?.sortOrder ?? 0,
    isPublished: initial?.isPublished ?? true,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    let slug = form.slug.trim();
    if (!slug && form.name) slug = form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!form.name || !slug) { toast("Name and slug required", "error"); return; }
    setSaving(true);
    try {
      const url = isEdit ? `/api/admin/industries/${initial!.id}` : "/api/admin/industries";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, slug }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      toast(isEdit ? "Updated" : "Created");
      router.push("/admin/industries");
      router.refresh();
    } catch (err: any) { toast(err.message, "error"); } finally { setSaving(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-semibold text-slate-900">{isEdit ? `Edit — ${initial?.name}` : "New industry"}</h1><p className="text-sm text-slate-500">Sector page • /industries/[slug]</p></div>
        <div className="flex gap-2"><Link href="/admin/industries" className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancel</Link><button type="submit" disabled={saving} className="rounded-lg bg-slate-900 px-6 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">{saving ? "Saving…" : isEdit ? "Save" : "Create"}</button></div>
      </div>
      <div className="rounded-xl border bg-white p-6 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold text-slate-700">Name *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" required /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Slug *</label><input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-mono" /></div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700">Description — Rich text</label>
          <RichTextEditor value={form.description || ""} onChange={(html) => setForm({ ...form, description: html })} placeholder="Sector overview, pain points, PPE bundles, case study…" minHeight={280} />
        </div>
        <ImageUpload value={form.image || ""} onChange={(url) => setForm({ ...form, image: url })} label="Industry image" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold text-slate-700">Order</label><input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Published</label><select value={String(form.isPublished)} onChange={(e) => setForm({ ...form, isPublished: e.target.value === "true" })} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm"><option value="true">Published</option><option value="false">Draft</option></select></div>
        </div>
      </div>
    </form>
  );
}
