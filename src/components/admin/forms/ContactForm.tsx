"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "../AdminToast";

type Contact = { id: string; name: string; email: string; phone?: string | null; message: string; status: string };

export function ContactForm({ initial }: { initial: Contact }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: initial.name, email: initial.email, phone: initial.phone || "", message: initial.message, status: initial.status });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/contacts/${initial.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      toast("Contact updated");
      router.push("/admin/contacts");
      router.refresh();
    } catch (err: any) { toast(err.message, "error"); } finally { setSaving(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-semibold text-slate-900">Edit contact — {initial.name}</h1><p className="text-sm text-slate-500">Message triage</p></div>
        <div className="flex gap-2"><Link href="/admin/contacts" className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Back</Link><button type="submit" disabled={saving} className="rounded-lg bg-slate-900 px-6 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">{saving ? "Saving…" : "Save"}</button></div>
      </div>

      <div className="rounded-xl border bg-white p-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold text-slate-700">Name *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" required /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Email *</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" required /></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-semibold text-slate-700">Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" /></div>
          <div><label className="block text-xs font-semibold text-slate-700">Status</label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm"><option value="NEW">NEW</option><option value="REPLIED">REPLIED</option><option value="ARCHIVED">ARCHIVED</option><option value="SPAM">SPAM</option></select></div>
        </div>
        <div><label className="block text-xs font-semibold text-slate-700">Message *</label><textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={6} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" required /></div>
      </div>
    </form>
  );
}
