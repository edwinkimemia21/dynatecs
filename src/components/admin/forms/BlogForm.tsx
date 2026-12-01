"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "../AdminToast";
import { RichTextEditor } from "../RichTextEditor";
import { ImageUpload } from "../ImageUpload";

type Post = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  coverImage?: string | null;
  status: string;
  seoTitle?: string | null;
  seoDesc?: string | null;
  tagSlugs?: string[];
};

export function BlogForm({ initial }: { initial?: Post }) {
  const router = useRouter();
  const isEdit = !!initial?.id;
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Post>({
    slug: initial?.slug || "",
    title: initial?.title || "",
    excerpt: initial?.excerpt || "",
    body: initial?.body || "",
    coverImage: initial?.coverImage || "",
    status: initial?.status || "DRAFT",
    seoTitle: initial?.seoTitle || "",
    seoDesc: initial?.seoDesc || "",
    tagSlugs: initial?.tagSlugs || [],
  });
  const [tagsInput, setTagsInput] = useState((initial?.tagSlugs || []).join(", "));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    let slug = form.slug.trim();
    if (!slug && form.title) slug = form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!form.title || !slug || !form.excerpt || !form.body) { toast("Title, slug, excerpt, body required", "error"); return; }
    setSaving(true);
    try {
      const url = isEdit ? `/api/admin/blog/${initial!.id}` : "/api/admin/blog";
      const method = isEdit ? "PATCH" : "POST";
      const payload = { ...form, slug, tagSlugs: tagsInput.split(",").map((s) => s.trim()).filter(Boolean) };
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      toast(isEdit ? "Post updated" : "Post created");
      router.push("/admin/blog");
      router.refresh();
    } catch (err: any) { toast(err.message, "error"); } finally { setSaving(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-semibold text-slate-900">{isEdit ? `Edit — ${initial?.title}` : "New post"}</h1><p className="text-sm text-slate-500">Blog • HTML rich text • /blog/[slug]</p></div>
        <div className="flex gap-2"><Link href="/admin/blog" className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancel</Link><button type="submit" disabled={saving} className="rounded-lg bg-slate-900 px-6 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">{saving ? "Saving…" : isEdit ? "Save" : "Create"}</button></div>
      </div>

      <div className="rounded-xl border bg-white p-6 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold text-slate-700">Title *</label><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" required /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Slug *</label><input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-mono" /></div>
        </div>

        <div><label className="block text-xs font-semibold text-slate-700">Excerpt * (20–500 chars)</label><textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} rows={3} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" required /></div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Body * — Rich text editor</label>
          <p className="text-xs text-slate-500 mb-2">Use toolbar to format. Headings, lists and links are saved as HTML.</p>
          <RichTextEditor value={form.body} onChange={(html) => setForm({ ...form, body: html })} placeholder="Write the 800w pillar post… Use H2/H3, bullets, links…" minHeight={420} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div><ImageUpload value={form.coverImage || ""} onChange={(url) => setForm({ ...form, coverImage: url })} label="Cover image" /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Status</label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm"><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option><option value="ARCHIVED">Archived</option></select></div>
        </div>

        <div><label className="block text-xs font-semibold text-slate-700">Tags (comma separated)</label><input value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" placeholder="safety, ppe, industrial" /></div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold text-slate-700">SEO title</label><input value={form.seoTitle || ""} onChange={(e) => setForm({ ...form, seoTitle: e.target.value || "" })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" /></div>
          <div><label className="block text-xs font-semibold text-slate-700">SEO desc</label><input value={form.seoDesc || ""} onChange={(e) => setForm({ ...form, seoDesc: e.target.value || "" })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" /></div>
        </div>
      </div>
    </form>
  );
}
