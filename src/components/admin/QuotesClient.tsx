"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "./AdminToast";

type Quote = { id: string; name: string; company?: string | null; email: string; phone?: string | null; message: string; serviceRaw?: string | null; service?: { title: string } | null; status: string; createdAt: string };

export function QuotesClient({ initial }: { initial: Quote[] }) {
  const router = useRouter();
  const [items, setItems] = useState<Quote[]>(initial);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = items.filter((x) => {
    if (q && !(`${x.name} ${x.email} ${x.company || ""} ${x.message}`.toLowerCase().includes(q.toLowerCase()))) return false;
    if (status !== "all" && x.status !== status) return false;
    return true;
  });

  async function remove(x: Quote) {
    if (!confirm(`Delete quote from "${x.name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/quotes/${x.id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((prev) => prev.filter((p) => p.id !== x.id));
      toast("Deleted"); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  async function quickStatus(x: Quote, newStatus: string) {
    try {
      const res = await fetch(`/api/admin/quotes/${x.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: newStatus }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((prev) => prev.map((p) => (p.id === x.id ? { ...p, status: newStatus } : p)));
      toast(`Status → ${newStatus}`);
      router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  return (
    <div className="space-y-4 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-xl font-semibold text-slate-900">Quotes</h1><p className="text-sm text-slate-500">{items.length} total • {filtered.length} shown</p></div>
        <div className="flex gap-2">
          <a href="/quote" target="_blank" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">View live</a>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 rounded-xl border bg-white p-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, company…" className="flex-1 min-w-[200px] rounded-lg border bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:bg-white" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border bg-white px-3 py-2 text-sm">
          <option value="all">All statuses</option><option value="NEW">NEW</option><option value="CONTACTED">CONTACTED</option><option value="QUOTED">QUOTED</option><option value="WON">WON</option><option value="LOST">LOST</option><option value="SPAM">SPAM</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr><th className="px-4 py-3">Lead</th><th className="px-4 py-3">Contact</th><th className="px-4 py-3">Service</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th><th className="px-4 py-3 text-right">Actions</th></tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((x) => (
                <tr key={x.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3"><div className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">{x.name.slice(0,2).toUpperCase()}</div><div><p className="font-medium text-slate-900">{x.name}</p><p className="text-xs text-slate-500">{x.company || "—"}</p></div></div></td>
                  <td className="px-4 py-3"><p className="font-medium text-slate-900">{x.email}</p><p className="text-xs text-slate-500">{x.phone || "—"}</p></td>
                  <td className="px-4 py-3"><span className="rounded-full border bg-slate-50 px-2 py-1 text-xs font-medium">{x.service?.title || x.serviceRaw || "General"}</span></td>
                  <td className="px-4 py-3">
                    <select value={x.status} onChange={(e) => quickStatus(x, e.target.value)} className="rounded-full border bg-white px-2 py-1 text-xs font-semibold">
                      <option value="NEW">NEW</option><option value="CONTACTED">CONTACTED</option><option value="QUOTED">QUOTED</option><option value="WON">WON</option><option value="LOST">LOST</option><option value="SPAM">SPAM</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">{new Date(x.createdAt).toLocaleDateString()}<br />{new Date(x.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                  <td className="px-4 py-3 text-right"><div className="inline-flex gap-1"><a href={`mailto:${x.email}?subject=Re: ${x.service?.title || "Quote"} — Dynatec`} className="rounded-lg border bg-white px-2.5 py-1 text-xs font-medium hover:bg-slate-50">Reply</a><Link href={`/admin/quotes/${x.id}/edit`} className="rounded-lg bg-slate-900 px-3 py-1 text-xs font-medium text-white hover:bg-slate-800">Edit</Link><button onClick={() => remove(x)} className="rounded-lg border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50">Delete</button></div></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={6} className="px-4 py-12 text-center text-sm text-slate-500">No quotes.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="border-t bg-slate-50 px-4 py-3 text-xs text-slate-500">Showing {filtered.length} of {items.length}</div>
      </div>
    </div>
  );
}
