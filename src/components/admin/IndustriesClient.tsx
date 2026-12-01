"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "./AdminToast";

type Industry = { id: string; slug: string; name: string; description?: string | null; image?: string | null; sortOrder: number; isPublished: boolean; updatedAt: string };

export function IndustriesClient({ initial }: { initial: Industry[] }) {
  const router = useRouter();
  const [items, setItems] = useState<Industry[]>(initial);
  const [q, setQ] = useState("");

  const filtered = items.filter((i) => !q || i.name.toLowerCase().includes(q.toLowerCase()) || i.slug.includes(q.toLowerCase()));

  async function togglePublish(i: Industry) {
    try {
      const res = await fetch(`/api/admin/industries/${i.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isPublished: !i.isPublished }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((p) => p.map((x) => (x.id === i.id ? { ...x, isPublished: !i.isPublished } : x)));
      toast("Updated"); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  async function remove(i: Industry) {
    if (!confirm(`Delete "${i.name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/industries/${i.id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((p) => p.filter((x) => x.id !== i.id));
      toast("Deleted"); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  return (
    <div className="space-y-4 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-xl font-semibold text-slate-900">Industries</h1><p className="text-sm text-slate-500">{items.length} sectors</p></div>
        <div className="flex gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter…" className="rounded-lg border bg-white px-3 py-2 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-slate-900/10" />
          <Link href="/admin/industries/new" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">+ New industry</Link>
          <a href="/industries" target="_blank" className="rounded-lg border bg-white px-3 py-2 text-sm font-medium hover:bg-slate-50">View live</a>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr><th className="px-4 py-3">Industry</th><th className="px-4 py-3">Slug</th><th className="px-4 py-3">Order</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((i) => (
                <tr key={i.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3"><p className="font-medium text-slate-900">{i.name}</p><p className="max-w-[360px] truncate text-xs text-slate-500">{i.description || "—"}</p></td>
                  <td className="px-4 py-3 font-mono text-xs">/{i.slug}</td>
                  <td className="px-4 py-3 text-xs">#{i.sortOrder}</td>
                  <td className="px-4 py-3"><button onClick={() => togglePublish(i)} className={`rounded-full border px-2.5 py-1 text-xs font-medium ${i.isPublished ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-100 text-slate-600"}`}>{i.isPublished ? "Published" : "Draft"}</button></td>
                  <td className="px-4 py-3 text-right"><div className="inline-flex gap-1"><Link href={`/admin/industries/${i.slug}/edit`} className="rounded-lg bg-slate-900 px-3 py-1 text-xs font-medium text-white hover:bg-slate-800">Edit</Link><button onClick={() => remove(i)} className="rounded-lg border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50">Delete</button></div></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={5} className="px-4 py-12 text-center text-sm text-slate-500">No results.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
