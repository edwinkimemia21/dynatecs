"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "../AdminToast";
import { RichTextEditor } from "../RichTextEditor";
import { ImageUpload } from "../ImageUpload";

type Service = {
  id?: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  heroImage?: string | null;
  sortOrder: number;
  isPublished: boolean;
  seoTitle?: string | null;
  seoDesc?: string | null;
};

export function ServiceForm({ initial }: { initial?: Service }) {
  const router = useRouter();
  const isEdit = !!initial?.id;
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Service>({
    slug: initial?.slug || "",
    title: initial?.title || "",
    summary: initial?.summary || "",
    body: initial?.body || "",
    heroImage: initial?.heroImage || "",
    sortOrder: initial?.sortOrder ?? 0,
    isPublished: initial?.isPublished ?? true,
    seoTitle: initial?.seoTitle || "",
    seoDesc: initial?.seoDesc || "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.summary.trim()) {
      toast("Title and summary are required", "error");
      return;
    }
    let slug = form.slug.trim();
    if (!slug && form.title) slug = form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!slug) {
      toast("Slug required", "error");
      return;
    }
    setSaving(true);
    try {
      const url = isEdit ? `/api/admin/services/${initial!.id}` : "/api/admin/services";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, slug }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Failed");
      toast(isEdit ? "Service updated" : "Service created");
      router.push("/admin/services");
      router.refresh();
    } catch (err: any) {
      toast(err.message, "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">{isEdit ? `Edit — ${initial?.title}` : "New service"}</h1>
          <p className="text-sm text-slate-500">Pillar content • HTML saved • Rendered on /service/[slug]</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/services" className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancel</Link>
          <button type="submit" disabled={saving} className="rounded-lg bg-slate-900 px-6 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">{saving ? "Saving…" : isEdit ? "Save changes" : "Create service"}</button>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Title *</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" placeholder="Mechanical Engineering" required />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Slug *</label>
            <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-mono" placeholder="mechanical-engineering" />
            <p className="mt-1 text-xs text-slate-500">Auto-generated from title if blank. /service/[slug]</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Summary *</label>
          <textarea value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} rows={3} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" placeholder="1–2 sentence summary for cards and SEO" required />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Body — Rich text *</label>
          <p className="text-xs text-slate-500 mb-2">800w pillar: pain → equipment → compliance → case study → comparison → pricing → FAQ. Paste from Google Docs, format here.</p>
          <RichTextEditor value={form.body} onChange={(html) => setForm({ ...form, body: html })} placeholder="Write the full service pillar content…" minHeight={360} />
        </div>

        <ImageUpload value={form.heroImage || ""} onChange={(url) => setForm({ ...form, heroImage: url })} label="Hero image" />

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Order</label>
            <input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Status</label>
            <select value={String(form.isPublished)} onChange={(e) => setForm({ ...form, isPublished: e.target.value === "true" })} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm">
              <option value="true">Published</option>
              <option value="false">Draft</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">SEO title</label>
            <input value={form.seoTitle || ""} onChange={(e) => setForm({ ...form, seoTitle: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" placeholder="Optional" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">SEO description</label>
          <input value={form.seoDesc || ""} onChange={(e) => setForm({ ...form, seoDesc: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" placeholder="155 chars for Google snippet" />
        </div>
      </div>
    </form>
  );
}
