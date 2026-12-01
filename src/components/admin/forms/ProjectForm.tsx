"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "../AdminToast";
import { RichTextEditor } from "../RichTextEditor";
import { ImageUpload } from "../ImageUpload";

type Project = {
  id?: string;
  slug: string;
  title: string;
  summary: string;
  body?: string | null;
  serviceId?: string | null;
  image?: string | null;
  location?: string | null;
  isFeatured: boolean;
  isPublished: boolean;
};

type ServiceOpt = { id: string; title: string };

export function ProjectForm({ initial, services }: { initial?: Project; services: ServiceOpt[] }) {
  const router = useRouter();
  const isEdit = !!initial?.id;
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Project>({
    slug: initial?.slug || "",
    title: initial?.title || "",
    summary: initial?.summary || "",
    body: initial?.body || "",
    serviceId: initial?.serviceId || null,
    image: initial?.image || "",
    location: initial?.location || "",
    isFeatured: initial?.isFeatured || false,
    isPublished: initial?.isPublished ?? true,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    let slug = form.slug.trim();
    if (!slug && form.title) slug = form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!form.title || !slug || !form.summary) { toast("Title, slug and summary required", "error"); return; }
    setSaving(true);
    try {
      const url = isEdit ? `/api/admin/projects/${initial!.id}` : "/api/admin/projects";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, slug, serviceId: form.serviceId || null }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      toast(isEdit ? "Project updated" : "Project created");
      router.push("/admin/projects");
      router.refresh();
    } catch (err: any) { toast(err.message, "error"); } finally { setSaving(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-semibold text-slate-900">{isEdit ? `Edit — ${initial?.title}` : "New project"}</h1><p className="text-sm text-slate-500">Case study • Shown on /projects</p></div>
        <div className="flex gap-2"><Link href="/admin/projects" className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancel</Link><button type="submit" disabled={saving} className="rounded-lg bg-slate-900 px-6 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">{saving ? "Saving…" : isEdit ? "Save" : "Create"}</button></div>
      </div>

      <div className="rounded-xl border bg-white p-6 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold text-slate-700">Title *</label><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" required /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Slug *</label><input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-mono" placeholder="auto from title" /></div>
        </div>

        <div><label className="block text-xs font-semibold text-slate-700">Summary *</label><textarea value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} rows={2} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" required /></div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Body — Rich text</label>
          <RichTextEditor value={form.body || ""} onChange={(html) => setForm({ ...form, body: html })} placeholder="Full case study: challenge → scope → result → metrics…" minHeight={320} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold text-slate-700">Service</label><select value={form.serviceId || ""} onChange={(e) => setForm({ ...form, serviceId: e.target.value || null })} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm"><option value="">— None —</option>{services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}</select></div>
          <div><label className="block text-xs font-semibold text-slate-700">Location</label><input value={form.location || ""} onChange={(e) => setForm({ ...form, location: e.target.value || "" })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" placeholder="Thika, Kenya" /></div>
        </div>

        <ImageUpload value={form.image || ""} onChange={(url) => setForm({ ...form, image: url })} label="Cover image" />

        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} /> Featured</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} /> Published</label>
        </div>
      </div>
    </form>
  );
}
