"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "./AdminToast";

type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body?: string | null;
  serviceId?: string | null;
  service?: { title: string } | null;
  image?: string | null;
  location?: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  updatedAt: string;
};

type ServiceOpt = { id: string; title: string; slug: string };

export function ProjectsClient({ initial, services }: { initial: Project[]; services: ServiceOpt[] }) {
  const router = useRouter();
  const [items, setItems] = useState<Project[]>(initial);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft" | "featured">("all");

  const filtered = items.filter((p) => {
    if (q && !p.title.toLowerCase().includes(q.toLowerCase()) && !p.slug.includes(q.toLowerCase())) return false;
    if (statusFilter === "published" && !p.isPublished) return false;
    if (statusFilter === "draft" && p.isPublished) return false;
    if (statusFilter === "featured" && !p.isFeatured) return false;
    return true;
  });

  async function togglePublish(p: Project) {
    try {
      const res = await fetch(`/api/admin/projects/${p.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isPublished: !p.isPublished }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((prev) => prev.map((x) => (x.id === p.id ? { ...x, isPublished: !p.isPublished } : x)));
      toast("Updated");
      router.refresh();
    } catch (e: any) {
      toast(e.message, "error");
    }
  }

  async function remove(p: Project) {
    if (!confirm(`Delete "${p.title}"?`)) return;
    try {
      const res = await fetch(`/api/admin/projects/${p.id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((prev) => prev.filter((x) => x.id !== p.id));
      toast("Deleted");
      router.refresh();
    } catch (e: any) {
      toast(e.message, "error");
    }
  }

  return (
    <div className="space-y-4 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Projects</h1>
          <p className="text-sm text-slate-500">{items.length} case studies • {items.filter((p) => p.isFeatured).length} featured</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title…" className="rounded-lg border bg-white px-3 py-2 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-slate-900/10" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)} className="rounded-lg border bg-white px-3 py-2 text-sm">
            <option value="all">All</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="featured">Featured</option>
          </select>
          <Link href="/admin/projects/new" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">+ New project</Link>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Featured</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{p.title}</p>
                    <p className="font-mono text-xs text-slate-500">/{p.slug}</p>
                    <p className="max-w-[360px] truncate text-xs text-slate-500">{p.summary}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">{p.service?.title || "—"}</td>
                  <td className="px-4 py-3 text-xs">{p.location || "—"}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => togglePublish(p)} className={`rounded-full border px-2.5 py-1 text-xs font-medium ${p.isPublished ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-100 text-slate-600"}`}>
                      {p.isPublished ? "Published" : "Draft"}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-xs">{p.isFeatured ? "★ Yes" : "—"}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <Link href={`/admin/projects/${p.slug}/edit`} className="rounded-lg bg-slate-900 px-3 py-1 text-xs font-medium text-white hover:bg-slate-800">Edit</Link>
                      <button onClick={() => remove(p)} className="rounded-lg border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={6} className="px-4 py-12 text-center text-sm text-slate-500">No projects.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
