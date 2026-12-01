"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "../AdminToast";
import { RichTextEditor } from "../RichTextEditor";
import { ImageUpload } from "../ImageUpload";

type Category = { id?: string; slug: string; name: string; label?: string | null; description?: string | null; sortOrder: number; isPublished: boolean };
type Product = { id?: string; slug: string; name: string; description: string; image?: string | null; badge?: string | null; sortOrder: number; isPublished: boolean; categoryId: string };

export function PpeCategoryForm({ initial }: { initial?: Category }) {
  const router = useRouter();
  const isEdit = !!initial?.id;
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Category>({
    slug: initial?.slug || "",
    name: initial?.name || "",
    label: initial?.label || "",
    description: initial?.description || "",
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
      const url = isEdit ? `/api/admin/ppe/categories/${initial!.id}` : "/api/admin/ppe/categories";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, slug }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      toast(isEdit ? "Category updated" : "Category created");
      router.push("/admin/ppe");
      router.refresh();
    } catch (err: any) { toast(err.message, "error"); } finally { setSaving(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-semibold text-slate-900">{isEdit ? `Edit category — ${initial?.name}` : "New PPE category"}</h1><p className="text-sm text-slate-500">Grouped on /ppe-products</p></div>
        <div className="flex gap-2"><Link href="/admin/ppe" className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancel</Link><button type="submit" disabled={saving} className="rounded-lg bg-slate-900 px-6 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">{saving ? "Saving…" : isEdit ? "Save" : "Create"}</button></div>
      </div>
      <div className="rounded-xl border bg-white p-6 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold text-slate-700">Name *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" required /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Slug *</label><input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-mono" /></div>
        </div>
        <div><label className="block text-xs font-semibold text-slate-700">Label</label><input value={form.label || ""} onChange={(e) => setForm({ ...form, label: e.target.value || "" })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" placeholder="e.g., HEAD PROTECTION" /></div>
        <div>
          <label className="block text-xs font-semibold text-slate-700">Description — Rich text</label>
          <RichTextEditor value={form.description || ""} onChange={(html) => setForm({ ...form, description: html })} placeholder="Category description for shop header…" minHeight={200} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold text-slate-700">Order</label><input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Published</label><select value={String(form.isPublished)} onChange={(e) => setForm({ ...form, isPublished: e.target.value === "true" })} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm"><option value="true">Published</option><option value="false">Draft</option></select></div>
        </div>
      </div>
    </form>
  );
}

export function PpeProductForm({ initial, categories }: { initial?: Product; categories: { id: string; name: string }[] }) {
  const router = useRouter();
  const isEdit = !!initial?.id;
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Product>({
    slug: initial?.slug || "",
    name: initial?.name || "",
    description: initial?.description || "",
    image: initial?.image || "",
    badge: initial?.badge || "",
    sortOrder: initial?.sortOrder ?? 0,
    isPublished: initial?.isPublished ?? true,
    categoryId: initial?.categoryId || (categories[0]?.id || ""),
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    let slug = form.slug.trim();
    if (!slug && form.name) slug = form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!form.name || !slug || !form.categoryId) { toast("Name, slug and category required", "error"); return; }
    if (!form.description || form.description.replace(/<[^>]*>/g, "").trim().length < 10) { toast("Description needs at least 10 chars", "error"); return; }
    setSaving(true);
    try {
      const url = isEdit ? `/api/admin/ppe/products/${initial!.id}` : "/api/admin/ppe/products";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, slug }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      toast(isEdit ? "Product updated" : "Product created");
      router.push("/admin/ppe");
      router.refresh();
    } catch (err: any) { toast(err.message, "error"); } finally { setSaving(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-semibold text-slate-900">{isEdit ? `Edit product — ${initial?.name}` : "New PPE product"}</h1><p className="text-sm text-slate-500">Appears in shop • WhatsApp ordering • Rich text description</p></div>
        <div className="flex gap-2"><Link href="/admin/ppe" className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancel</Link><button type="submit" disabled={saving} className="rounded-lg bg-slate-900 px-6 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">{saving ? "Saving…" : isEdit ? "Save" : "Create product"}</button></div>
      </div>

      <div className="rounded-xl border bg-white p-6 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold text-slate-700">Name *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" placeholder="Full-Brim Hard Hat" required /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Slug *</label><input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-mono" /></div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Description * — Rich text</label>
          <p className="text-xs text-slate-500 mb-2">This is shown on product cards and quick view. Use formatting, lists and links.</p>
          <RichTextEditor value={form.description} onChange={(html) => setForm({ ...form, description: html })} placeholder="Describe the product, certs (EN 397, KEBS), features, fit…" minHeight={260} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div><ImageUpload value={form.image || ""} onChange={(url) => setForm({ ...form, image: url })} label="Product image" /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Badge</label><input value={form.badge || ""} onChange={(e) => setForm({ ...form, badge: e.target.value || "" })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" placeholder="EN 397 certified, Bestseller…" /></div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Category *</label>
            <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm">
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div><label className="block text-xs font-semibold text-slate-700">Order</label><input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Published</label><select value={String(form.isPublished)} onChange={(e) => setForm({ ...form, isPublished: e.target.value === "true" })} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm"><option value="true">Published</option><option value="false">Draft</option></select></div>
        </div>
      </div>
    </form>
  );
}
