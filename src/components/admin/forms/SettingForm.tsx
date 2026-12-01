"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "../AdminToast";

type Setting = { key: string; value: string };

export function SettingForm({ initial }: { initial?: Setting }) {
  const router = useRouter();
  const isEdit = !!initial?.key;
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Setting>({ key: initial?.key || "", value: initial?.value || "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.key.trim()) { toast("Key required", "error"); return; }
    if (!/^[a-z0-9._-]+$/.test(form.key.trim())) { toast("Key must be a-z0-9._- only", "error"); return; }
    setSaving(true);
    try {
      const url = isEdit ? `/api/admin/settings/${encodeURIComponent(initial!.key)}` : "/api/admin/settings";
      const method = isEdit ? "PATCH" : "POST";
      const body = isEdit ? { value: form.value } : form;
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      toast(isEdit ? "Setting updated" : "Setting created");
      router.push("/admin/settings");
      router.refresh();
      await fetch("/api/admin/revalidate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path: "/" }) }).catch(() => {});
    } catch (err: any) { toast(err.message, "error"); } finally { setSaving(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-semibold text-slate-900">{isEdit ? `Edit — ${initial?.key}` : "New setting"}</h1><p className="text-sm text-slate-500">Site + SEO keys • ISR revalidated on save</p></div>
        <div className="flex gap-2"><Link href="/admin/settings" className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancel</Link><button type="submit" disabled={saving} className="rounded-lg bg-slate-900 px-6 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">{saving ? "Saving…" : isEdit ? "Save" : "Create"}</button></div>
      </div>
      <div className="rounded-xl border bg-white p-6 space-y-4">
        <div><label className="block text-xs font-semibold text-slate-700">Key * {isEdit ? "(read-only)" : "(a-z0-9._-)"}</label><input disabled={isEdit} value={form.key} onChange={(e) => setForm({ ...form, key: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-mono disabled:bg-slate-100" placeholder="site.name" required /></div>
        <div><label className="block text-xs font-semibold text-slate-700">Value *</label><textarea value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} rows={6} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" required /></div>
      </div>
    </form>
  );
}
