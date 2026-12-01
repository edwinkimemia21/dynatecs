"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "./AdminToast";

type Service = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  sortOrder: number;
  isPublished: boolean;
  seoTitle?: string | null;
  seoDesc?: string | null;
  updatedAt: string;
  _count?: { projects: number; quotes: number };
};

export function ServicesClient({ initial }: { initial: Service[] }) {
  const router = useRouter();
  const [items, setItems] = useState<Service[]>(initial);
  const [q, setQ] = useState("");

  const filtered = items.filter(
    (s) => !q || s.title.toLowerCase().includes(q.toLowerCase()) || s.slug.includes(q.toLowerCase()) || s.summary.toLowerCase().includes(q.toLowerCase())
  );

  async function togglePublish(s: Service) {
    try {
      const res = await fetch(`/api/admin/services/${s.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isPublished: !s.isPublished }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((prev) => prev.map((p) => (p.id === s.id ? { ...p, isPublished: !p.isPublished } : p)));
      toast(s.isPublished ? "Unpublished" : "Published");
      router.refresh();
    } catch (e: any) {
      toast(e.message, "error");
    }
  }

  async function remove(s: Service) {
    if (!confirm(`Delete "${s.title}"? This cannot be undone.`)) return;
    try {
      const res = await fetch(`/api/admin/services/${s.id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((prev) => prev.filter((p) => p.id !== s.id));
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
          <h1 className="text-xl font-semibold text-slate-900">Services</h1>
          <p className="text-sm text-slate-500">{items.length} pillars • {filtered.length} shown</p>
        </div>
        <div className="flex gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by title or slug…" className="rounded-lg border bg-white px-3 py-2 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-slate-900/10" />
          <Link href="/admin/services/new" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">+ New service</Link>
          <a href="/services" target="_blank" className="rounded-lg border bg-white px-3 py-2 text-sm font-medium hover:bg-slate-50">View live</a>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{s.title}</p>
                    <p className="max-w-[360px] truncate text-xs text-slate-500">{s.summary}</p>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">/{s.slug}</td>
                  <td className="px-4 py-3 text-xs">#{s.sortOrder}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => togglePublish(s)} className={`rounded-full border px-2.5 py-1 text-xs font-medium ${s.isPublished ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-100 text-slate-600"}`}>
                      {s.isPublished ? "Published" : "Draft"}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">{new Date(s.updatedAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <a href={`/service/${s.slug}`} target="_blank" className="rounded-lg border bg-white px-2.5 py-1 text-xs font-medium hover:bg-slate-50">View</a>
                      <Link href={`/admin/services/${s.slug}/edit`} className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800">Edit</Link>
                      <button onClick={() => remove(s)} className="rounded-lg border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-sm text-slate-500">
                    No services match filter. {items.length === 0 && "Run db:seed."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
