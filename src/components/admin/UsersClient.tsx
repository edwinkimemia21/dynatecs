"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "./AdminToast";

type User = { id: string; name?: string | null; email: string; role: string; createdAt: string; emailVerified?: string | null };

export function UsersClient({ initial }: { initial: User[] }) {
  const router = useRouter();
  const [items, setItems] = useState<User[]>(initial);
  const [q, setQ] = useState("");

  const filtered = items.filter((u) => !q || u.email.toLowerCase().includes(q.toLowerCase()) || (u.name || "").toLowerCase().includes(q.toLowerCase()));

  async function remove(u: User) {
    if (!confirm(`Delete user "${u.email}"?`)) return;
    try {
      const res = await fetch(`/api/admin/users/${u.id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((p) => p.filter((x) => x.id !== u.id));
      toast("Deleted"); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  return (
    <div className="space-y-4 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-xl font-semibold text-slate-900">Team</h1><p className="text-sm text-slate-500">{items.length} users • RBAC: ADMIN, EDITOR, VIEWER</p></div>
        <div className="flex gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search email or name…" className="rounded-lg border bg-white px-3 py-2 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-slate-900/10" />
          <Link href="/admin/users/new" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">+ Invite user</Link>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr><th className="px-4 py-3">Member</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Joined</th><th className="px-4 py-3 text-right">Actions</th></tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">{(u.name || u.email).slice(0,2).toUpperCase()}</div><p className="font-medium text-slate-900">{u.name || "—"}</p></div></td>
                  <td className="px-4 py-3 font-mono text-xs">{u.email}</td>
                  <td className="px-4 py-3"><span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${u.role === "ADMIN" ? "bg-slate-900 text-white border-slate-900" : u.role === "EDITOR" ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-slate-100 text-slate-600"}`}>{u.role}</span></td>
                  <td className="px-4 py-3 text-xs text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right"><div className="inline-flex gap-1"><Link href={`/admin/users/${u.id}/edit`} className="rounded-lg bg-slate-900 px-3 py-1 text-xs font-medium text-white hover:bg-slate-800">Edit</Link><button onClick={() => remove(u)} className="rounded-lg border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50">Delete</button></div></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={5} className="px-4 py-12 text-center text-sm text-slate-500">No users.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
