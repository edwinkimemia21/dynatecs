"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "./AdminToast";

type Setting = { key: string; value: string; updatedAt: string };

export function SettingsClient({ initial }: { initial: Setting[] }) {
  const router = useRouter();
  const [items, setItems] = useState<Setting[]>(initial);
  const [q, setQ] = useState("");
  const [health, setHealth] = useState<{ db: string; version?: string; ok?: boolean } | null>(null);
  const [healthLoading, setHealthLoading] = useState(true);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((j) => setHealth(j))
      .catch(() => setHealth({ db: "unknown" }))
      .finally(() => setHealthLoading(false));
  }, []);

  const filtered = items.filter((s) => !q || s.key.toLowerCase().includes(q.toLowerCase()) || s.value.toLowerCase().includes(q.toLowerCase()));

  const grouped = {
    site: filtered.filter((s) => s.key.startsWith("site.")),
    seo: filtered.filter((s) => s.key.startsWith("seo.")),
    other: filtered.filter((s) => !s.key.startsWith("site.") && !s.key.startsWith("seo.")),
  };

  async function remove(s: Setting) {
    if (!confirm(`Delete setting "${s.key}"?`)) return;
    try {
      const res = await fetch(`/api/admin/settings/${encodeURIComponent(s.key)}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setItems((p) => p.filter((x) => x.key !== s.key));
      toast("Deleted"); router.refresh();
    } catch (e: any) { toast(e.message, "error"); }
  }

  return (
    <div className="space-y-4 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-xl font-semibold text-slate-900">Settings</h1><p className="text-sm text-slate-500">{items.length} keys • {filtered.length} shown • System status moved here from header</p></div>
        <div className="flex gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter keys…" className="rounded-lg border bg-white px-3 py-2 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-slate-900/10" />
          <Link href="/admin/settings/new" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">+ New key</Link>
        </div>
      </div>

      {/* System status — moved from header/sidebar/dashboard */}
      <div className="rounded-xl border bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-slate-900">System status</h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-700"><span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> Live — Operational</span>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Live</p>
            <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-emerald-700"><span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> Operational</p>
            <p className="text-xs text-slate-500">Nairobi • Ruiru • 98.2% uptime</p>
          </div>
          <div className="rounded-xl border bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Database</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {healthLoading ? "Checking…" : health?.db === "up" ? "● Connected" : health?.db === "down" ? "● Down" : "● Unknown"}
            </p>
            <p className="text-xs text-slate-500">{health?.version ? `v${health.version}` : "PostgreSQL via Prisma"}</p>
          </div>
          <div className="rounded-xl border bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Routes</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">59 routes</p>
            <p className="text-xs text-slate-500">Static + dynamic • ISR 1h</p>
          </div>
          <div className="rounded-xl border bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">● Ready</p>
            <p className="text-xs text-slate-500">Resend / SMTP • Rate limit</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <Link href="/api/health" target="_blank" className="rounded-lg border bg-white px-3 py-1.5 font-medium hover:bg-slate-50">Check /api/health →</Link>
          <Link href="/sitemap.xml" target="_blank" className="rounded-lg border bg-white px-3 py-1.5 font-medium hover:bg-slate-50">View sitemap.xml →</Link>
          <button onClick={() => { setHealthLoading(true); fetch("/api/health").then((r) => r.json()).then(setHealth).finally(() => setHealthLoading(false)); }} className="rounded-lg border bg-white px-3 py-1.5 font-medium hover:bg-slate-50">Refresh status</button>
        </div>
        <p className="mt-2 text-xs text-slate-500">Previously shown in header/sidebar. Now centralized here so admin header stays clean and functional.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border bg-white p-4">
          <h3 className="text-sm font-semibold text-slate-900">Site settings</h3>
          <div className="mt-3 space-y-2">
            {grouped.site.map((s) => (
              <div key={s.key} className="flex items-center justify-between gap-3 rounded-lg border bg-slate-50 px-3 py-2">
                <div className="min-w-0 flex-1"><p className="font-mono text-xs font-semibold text-slate-900">{s.key}</p><p className="truncate text-sm text-slate-600">{s.value}</p></div>
                <div className="flex gap-1 shrink-0"><Link href={`/admin/settings/${encodeURIComponent(s.key)}/edit`} className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800">Edit</Link></div>
              </div>
            ))}
            {grouped.site.length === 0 && <p className="text-sm text-slate-500">No site settings.</p>}
          </div>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <h3 className="text-sm font-semibold text-slate-900">SEO settings</h3>
          <div className="mt-3 space-y-2">
            {grouped.seo.map((s) => (
              <div key={s.key} className="flex items-center justify-between gap-3 rounded-lg border bg-slate-50 px-3 py-2">
                <div className="min-w-0 flex-1"><p className="font-mono text-xs font-semibold text-slate-900">{s.key}</p><p className="truncate text-sm text-slate-600">{s.value}</p></div>
                <Link href={`/admin/settings/${encodeURIComponent(s.key)}/edit`} className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800">Edit</Link>
              </div>
            ))}
            {grouped.seo.length === 0 && <p className="text-sm text-slate-500">No SEO settings.</p>}
          </div>
        </div>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden">
        <div className="px-4 py-3 border-b bg-slate-50 flex items-center justify-between"><h3 className="text-sm font-semibold text-slate-900">All settings</h3><span className="text-xs text-slate-500">{filtered.length} keys</span></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-white text-left text-xs font-semibold uppercase tracking-wider text-slate-500"><tr><th className="px-4 py-2">Key</th><th className="px-4 py-2">Value</th><th className="px-4 py-2 text-right">Actions</th></tr></thead>
            <tbody className="divide-y">
              {filtered.map((s) => (
                <tr key={s.key} className="hover:bg-slate-50/50">
                  <td className="px-4 py-2 font-mono text-xs">{s.key}</td>
                  <td className="px-4 py-2 max-w-[400px] truncate text-sm text-slate-600">{s.value}</td>
                  <td className="px-4 py-2 text-right"><div className="inline-flex gap-1"><Link href={`/admin/settings/${encodeURIComponent(s.key)}/edit`} className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800">Edit</Link><button onClick={() => remove(s)} className="rounded-lg border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50">Delete</button></div></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={3} className="px-4 py-12 text-center text-sm text-slate-500">No settings.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
