"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "./AdminToast";

type Product = { id: string; slug: string; name: string; description: string; image?: string | null; badge?: string | null; sortOrder: number; isPublished: boolean; categoryId: string };
type Category = { id: string; slug: string; name: string; label?: string | null; description?: string | null; sortOrder: number; isPublished: boolean; products: Product[] };

export function PpeClient({ initial }: { initial: Category[] }) {
  const router = useRouter();
  const [cats, setCats] = useState<Category[]>(initial);
  const [q, setQ] = useState("");

  const filteredCats = cats.filter((c) => !q || c.name.toLowerCase().includes(q.toLowerCase()) || c.slug.includes(q.toLowerCase()));

  async function deleteCat(c: Category) {
    if (!confirm(`Delete category "${c.name}" and all ${c.products.length} products?`)) return;
    try {
      const res = await fetch(`/api/admin/ppe/categories/${c.id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setCats((prev) => prev.filter((x) => x.id !== c.id));
      toast("Deleted"); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  async function deleteProd(p: Product) {
    if (!confirm(`Delete "${p.name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/ppe/products/${p.id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setCats((prev) => prev.map((c) => c.id === p.categoryId ? { ...c, products: c.products.filter((x) => x.id !== p.id) } : c));
      toast("Deleted"); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  async function toggleCatPublish(c: Category) {
    try {
      const res = await fetch(`/api/admin/ppe/categories/${c.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isPublished: !c.isPublished }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setCats((prev) => prev.map((x) => (x.id === c.id ? { ...x, isPublished: !c.isPublished } : x)));
      toast("Updated"); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  async function toggleProdPublish(p: Product) {
    try {
      const res = await fetch(`/api/admin/ppe/products/${p.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isPublished: !p.isPublished }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setCats((prev) => prev.map((c) => c.id === p.categoryId ? { ...c, products: c.products.map((x) => x.id === p.id ? { ...x, isPublished: !p.isPublished } : x) } : c));
      toast("Updated"); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  return (
    <div className="space-y-4 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-xl font-semibold text-slate-900">PPE Catalog</h1><p className="text-sm text-slate-500">{cats.length} categories • {cats.reduce((a, c) => a + c.products.length, 0)} products</p></div>
        <div className="flex gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter categories…" className="rounded-lg border bg-white px-3 py-2 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-slate-900/10" />
          <Link href="/admin/ppe/categories/new" className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">+ Category</Link>
          <Link href="/admin/ppe/products/new" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">+ Product</Link>
          <a href="/ppe-products" target="_blank" className="rounded-lg border bg-white px-3 py-2 text-sm font-medium hover:bg-slate-50">View live</a>
        </div>
      </div>

      <div className="space-y-4">
        {filteredCats.map((cat) => (
          <div key={cat.id} className="overflow-hidden rounded-xl border bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-slate-50 px-4 py-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{cat.label || cat.slug}</p>
                <h3 className="font-semibold text-slate-900">{cat.name} <span className="text-sm font-normal text-slate-500">• {cat.products.length} products</span></h3>
                <p className="text-xs text-slate-500">{cat.description || ""}</p>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => toggleCatPublish(cat)} className={`rounded-full border px-2.5 py-1 text-xs font-medium ${cat.isPublished ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-white text-slate-600"}`}>{cat.isPublished ? "Published" : "Draft"}</button>
                <Link href={`/admin/ppe/categories/${cat.slug}/edit`} className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800">Edit</Link>
                <button onClick={() => deleteCat(cat)} className="rounded-lg border border-red-200 bg-white px-2 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50">Delete</button>
                <Link href={`/admin/ppe/products/new?categoryId=${cat.id}`} className="rounded-lg border bg-white px-3 py-1.5 text-xs font-medium hover:bg-slate-50">+ Product</Link>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-white text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr><th className="px-4 py-2">Product</th><th className="px-4 py-2">Slug</th><th className="px-4 py-2">Badge</th><th className="px-4 py-2">Published</th><th className="px-4 py-2 text-right">Actions</th></tr>
                </thead>
                <tbody className="divide-y">
                  {cat.products.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/50">
                      <td className="px-4 py-2"><p className="font-medium text-slate-900">{p.name}</p><p className="max-w-[320px] truncate text-xs text-slate-500">{p.description}</p></td>
                      <td className="px-4 py-2 font-mono text-xs">/{p.slug}</td>
                      <td className="px-4 py-2 text-xs">{p.badge || "—"}</td>
                      <td className="px-4 py-2"><button onClick={() => toggleProdPublish(p)} className={`rounded-full border px-2 py-1 text-xs font-medium ${p.isPublished ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-100 text-slate-600"}`}>{p.isPublished ? "Yes" : "No"}</button></td>
                      <td className="px-4 py-2 text-right"><div className="inline-flex gap-1"><Link href={`/admin/ppe/products/${p.slug}/edit`} className="rounded-lg bg-white border px-2.5 py-1 text-xs font-medium hover:bg-slate-50">Edit</Link><button onClick={() => deleteProd(p)} className="rounded-lg border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50">Delete</button></div></td>
                    </tr>
                  ))}
                  {cat.products.length === 0 && <tr><td colSpan={5} className="px-4 py-6 text-center text-sm text-slate-500">No products in this category. <Link href={`/admin/ppe/products/new?categoryId=${cat.id}`} className="text-brand font-medium hover:underline">Add one</Link>.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        ))}
        {filteredCats.length === 0 && <p className="py-12 text-center text-sm text-slate-500">No categories.</p>}
      </div>
    </div>
  );
}
