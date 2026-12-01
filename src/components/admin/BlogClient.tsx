"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "./AdminToast";

type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  coverImage?: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  seoTitle?: string | null;
  seoDesc?: string | null;
  viewCount: number;
  publishedAt?: string | null;
  tags: { tag: { slug: string; name: string } }[];
};

export function BlogClient({ initial }: { initial: Post[] }) {
  const router = useRouter();
  const [items, setItems] = useState<Post[]>(initial);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = items.filter((p) => {
    if (q && !p.title.toLowerCase().includes(q.toLowerCase()) && !p.slug.includes(q.toLowerCase())) return false;
    if (statusFilter !== "all" && p.status !== statusFilter) return false;
    return true;
  });

  async function remove(p: Post) {
    if (!confirm(`Delete "${p.title}"?`)) return;
    try {
      const res = await fetch(`/api/admin/blog/${p.id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((prev) => prev.filter((x) => x.id !== p.id));
      toast("Deleted"); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  return (
    <div className="space-y-4 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-xl font-semibold text-slate-900">Blog</h1><p className="text-sm text-slate-500">{items.length} posts • {filtered.length} shown</p></div>
        <div className="flex flex-wrap gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="rounded-lg border bg-white px-3 py-2 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-slate-900/10" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border bg-white px-3 py-2 text-sm">
            <option value="all">All statuses</option><option value="PUBLISHED">Published</option><option value="DRAFT">Draft</option><option value="ARCHIVED">Archived</option>
          </select>
          <Link href="/admin/blog/new" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">+ New post</Link>
          <a href="/blog" target="_blank" className="rounded-lg border bg-white px-3 py-2 text-sm font-medium hover:bg-slate-50">View live</a>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr><th className="px-4 py-3">Post</th><th className="px-4 py-3">Slug</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Views</th><th className="px-4 py-3">Date</th><th className="px-4 py-3 text-right">Actions</th></tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3"><p className="font-medium text-slate-900 line-clamp-1">{p.title}</p><p className="max-w-[360px] truncate text-xs text-slate-500">{p.excerpt}</p><div className="mt-1 flex gap-1">{p.tags.slice(0,2).map((t) => <span key={t.tag.slug} className="rounded-full border bg-slate-50 px-2 py-0.5 text-xs">{t.tag.name}</span>)}</div></td>
                  <td className="px-4 py-3 font-mono text-xs">/{p.slug}</td>
                  <td className="px-4 py-3"><span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${p.status === "PUBLISHED" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : p.status === "DRAFT" ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-slate-100 text-slate-600"}`}>{p.status}</span></td>
                  <td className="px-4 py-3 text-xs">{p.viewCount}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{p.publishedAt ? new Date(p.publishedAt).toLocaleDateString() : "—"}</td>
                  <td className="px-4 py-3 text-right"><div className="inline-flex gap-1"><a href={`/blog/${p.slug}`} target="_blank" className="rounded-lg border bg-white px-2 py-1 text-xs font-medium hover:bg-slate-50">View</a><Link href={`/admin/blog/${p.slug}/edit`} className="rounded-lg bg-slate-900 px-3 py-1 text-xs font-medium text-white hover:bg-slate-800">Edit</Link><button onClick={() => remove(p)} className="rounded-lg border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50">Delete</button></div></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={6} className="px-4 py-12 text-center text-sm text-slate-500">No posts.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
