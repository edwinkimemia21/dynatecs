"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "./AdminToast";

type Contact = { id: string; name: string; email: string; phone?: string | null; message: string; status: string; createdAt: string; source?: string | null };

export function ContactsClient({ initial }: { initial: Contact[] }) {
  const router = useRouter();
  const [items, setItems] = useState<Contact[]>(initial);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = items.filter((x) => {
    if (q && !(`${x.name} ${x.email} ${x.message}`.toLowerCase().includes(q.toLowerCase()))) return false;
    if (status !== "all" && x.status !== status) return false;
    return true;
  });

  async function remove(x: Contact) {
    if (!confirm(`Delete message from "${x.name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/contacts/${x.id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((p) => p.filter((y) => y.id !== x.id));
      toast("Deleted"); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  async function quickStatus(x: Contact, newStatus: string) {
    try {
      const res = await fetch(`/api/admin/contacts/${x.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: newStatus }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((p) => p.map((y) => (y.id === x.id ? { ...y, status: newStatus } : y)));
      toast(`Status → ${newStatus}`); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  return (
    <div className="space-y-4 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-xl font-semibold text-slate-900">Contacts</h1><p className="text-sm text-slate-500">{items.length} messages • {filtered.length} shown</p></div>
        <a href="/contact" target="_blank" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">View form</a>
      </div>

      <div className="flex flex-wrap gap-2 rounded-xl border bg-white p-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, message…" className="flex-1 min-w-[200px] rounded-lg border bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:bg-white" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border bg-white px-3 py-2 text-sm">
          <option value="all">All</option><option value="NEW">NEW</option><option value="REPLIED">REPLIED</option><option value="ARCHIVED">ARCHIVED</option><option value="SPAM">SPAM</option>
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((c) => (
          <div key={c.id} className="rounded-xl border bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">{c.name.slice(0,2).toUpperCase()}</div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{c.name} <span className="font-normal text-slate-500">• {c.email}</span></p>
                  <p className="text-xs text-slate-500">{new Date(c.createdAt).toLocaleString()} {c.phone ? `• ${c.phone}` : ""} {c.source ? `• ${c.source.slice(0,30)}` : ""}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <select value={c.status} onChange={(e) => quickStatus(c, e.target.value)} className="rounded-full border bg-white px-2.5 py-1 text-xs font-semibold">
                  <option value="NEW">NEW</option><option value="REPLIED">REPLIED</option><option value="ARCHIVED">ARCHIVED</option><option value="SPAM">SPAM</option>
                </select>
                <a href={`mailto:${c.email}?subject=Re: ${c.name} — Dynatec`} className="rounded-lg border bg-white px-3 py-1.5 text-xs font-medium hover:bg-slate-50">Reply</a>
                <Link href={`/admin/contacts/${c.id}/edit`} className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800">Edit</Link>
                <button onClick={() => remove(c)} className="rounded-lg border border-red-200 bg-white px-2 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50">Delete</button>
              </div>
            </div>
            <p className="mt-3 rounded-lg border bg-slate-50 px-3 py-2 text-sm leading-relaxed text-slate-700">{c.message}</p>
          </div>
        ))}
        {filtered.length === 0 && <div className="rounded-xl border bg-white p-12 text-center text-sm text-slate-500">No contacts.</div>}
      </div>
    </div>
  );
}
