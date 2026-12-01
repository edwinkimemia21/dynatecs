"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "../AdminToast";

type User = { id?: string; name?: string | null; email: string; role: string };

export function UserForm({ initial }: { initial?: User }) {
  const router = useRouter();
  const isEdit = !!initial?.id;
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: initial?.name || "", email: initial?.email || "", role: initial?.role || "EDITOR", password: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.email) { toast("Email required", "error"); return; }
    if (!isEdit && !form.password) { toast("Password required for new user", "error"); return; }
    if (form.password && form.password.length < 8) { toast("Password must be ≥8 chars", "error"); return; }
    setSaving(true);
    try {
      const url = isEdit ? `/api/admin/users/${initial!.id}` : "/api/admin/users";
      const method = isEdit ? "PATCH" : "POST";
      const payload: any = { name: form.name, email: form.email, role: form.role };
      if (form.password) payload.password = form.password;
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      toast(isEdit ? "User updated" : "User created");
      router.push("/admin/users");
      router.refresh();
    } catch (err: any) { toast(err.message, "error"); } finally { setSaving(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-semibold text-slate-900">{isEdit ? `Edit — ${initial?.email}` : "Invite user"}</h1><p className="text-sm text-slate-500">RBAC: ADMIN (all), EDITOR (content + leads), VIEWER (read-only)</p></div>
        <div className="flex gap-2"><Link href="/admin/users" className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancel</Link><button type="submit" disabled={saving} className="rounded-lg bg-slate-900 px-6 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">{saving ? "Saving…" : isEdit ? "Save" : "Create"}</button></div>
      </div>
      <div className="rounded-xl border bg-white p-6 space-y-4">
        <div><label className="block text-xs font-semibold text-slate-700">Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" placeholder="Full name" /></div>
        <div><label className="block text-xs font-semibold text-slate-700">Email *</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" required /></div>
        <div><label className="block text-xs font-semibold text-slate-700">Role</label><select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm"><option value="ADMIN">ADMIN — full access</option><option value="EDITOR">EDITOR — content + leads</option><option value="VIEWER">VIEWER — read only</option></select></div>
        <div><label className="block text-xs font-semibold text-slate-700">{isEdit ? "New password (leave blank to keep)" : "Password *"}</label><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" placeholder="≥ 8 characters" /></div>
      </div>
    </form>
  );
}
