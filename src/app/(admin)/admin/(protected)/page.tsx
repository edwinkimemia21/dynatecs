import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  let stats = { quotes: 0, contacts: 0, posts: 0, services: 0, projects: 0, products: 0, industries: 0, users: 0 };
  let recentQuotes: any[] = [];
  let recentContacts: any[] = [];
  let recentLeads: any[] = [];
  let last7Counts: number[] = [0, 0, 0, 0, 0, 0, 0];
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);
    const [quotes, contacts, posts, services, projects, products, industries, users, rQuotes, rContacts, rLeads, lastQuotes, lastContacts] = await Promise.all([
      prisma.quote.count(),
      prisma.contactMessage.count(),
      prisma.blogPost.count(),
      prisma.service.count(),
      prisma.project.count(),
      prisma.ppeProduct.count(),
      prisma.industry.count(),
      prisma.user.count(),
      prisma.quote.findMany({ orderBy: { createdAt: "desc" }, take: 5, include: { service: true } }),
      prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
      prisma.contactMessage.findMany({ where: { source: { contains: "lead-magnet" } }, orderBy: { createdAt: "desc" }, take: 5 }),
      prisma.quote.findMany({ where: { createdAt: { gte: sevenDaysAgo } }, select: { createdAt: true } }),
      prisma.contactMessage.findMany({ where: { createdAt: { gte: sevenDaysAgo } }, select: { createdAt: true } }),
    ]);
    stats = { quotes, contacts, posts, services, projects, products, industries, users };
    recentQuotes = rQuotes;
    recentContacts = rContacts;
    recentLeads = rLeads;
    // Build last 7 days counts (Mon-Sun aligned to today)
    const counts = new Array(7).fill(0);
    const todayIdx = new Date().getDay(); // 0 Sun .. 6 Sat
    // Map Sun=6, Mon=0 etc to match dayLabels Mon-Sun
    const all = [...lastQuotes, ...lastContacts];
    for (const item of all) {
      const d = new Date(item.createdAt);
      const diff = Math.floor((Date.now() - d.getTime()) / (1000 * 60 * 60 * 24));
      if (diff >= 0 && diff < 7) {
        // diff 0 = today, 6 = 6 days ago
        // We want array index 0 = 6 days ago (Mon-ish), 6 = today
        counts[6 - diff] = (counts[6 - diff] || 0) + 1;
      }
    }
    last7Counts = counts;
  } catch {}

  const today = new Date().toLocaleDateString("en-KE", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  const statCards = [
    { label: "Quotes", value: stats.quotes, sub: `${stats.quotes} total`, href: "/admin/quotes" },
    { label: "Contacts", value: stats.contacts, sub: "last 7d", href: "/admin/contacts" },
    { label: "Blog Posts", value: stats.posts, sub: "published", href: "/admin/blog" },
    { label: "Services", value: stats.services, sub: "pillars", href: "/admin/services" },
    { label: "PPE Products", value: stats.products, sub: "catalog", href: "/admin/ppe" },
    { label: "Projects", value: stats.projects, sub: "case studies", href: "/admin/projects" },
  ];

  return (
    <div className="space-y-5 max-w-6xl">
      {/* Header - flat, functional */}
      <div className="rounded-xl border bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-slate-500">{today}</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-500">Operational overview — quotes, contacts, catalog and publishing.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/admin/quotes" className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Triage quotes</Link>
            <Link href="/" target="_blank" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">View site</Link>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 divide-x rounded-lg border bg-slate-50">
          <div className="px-4 py-3 text-center"><p className="text-xl font-semibold text-slate-900">{stats.quotes + stats.contacts}</p><p className="text-xs text-slate-500">Total leads</p></div>
          <div className="px-4 py-3 text-center"><p className="text-xl font-semibold text-slate-900">{stats.projects}</p><p className="text-xs text-slate-500">Projects</p></div>
          <div className="px-4 py-3 text-center"><p className="text-xl font-semibold text-slate-900">{stats.users}</p><p className="text-xs text-slate-500">Team</p></div>
        </div>
      </div>

      {/* Stats - dense grid, no colors, functional */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {statCards.map((c) => (
          <Link key={c.label} href={c.href} className="rounded-xl border bg-white p-4 hover:bg-slate-50 transition">
            <p className="text-xs font-semibold tracking-wider uppercase text-slate-500">{c.label}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{c.value}</p>
            <p className="text-xs text-slate-500">{c.sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Chart - real data */}
        <div className="lg:col-span-2 rounded-xl border bg-white p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">Leads — last 7 days</h3>
            <span className="rounded-full border bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">Quotes + Contacts</span>
          </div>
          {(() => {
            const max = Math.max(1, ...last7Counts);
            return (
              <>
                <div className="mt-6 flex items-end gap-2 h-28">
                  {last7Counts.map((c, i) => {
                    const d = new Date();
                    d.setDate(d.getDate() - (6 - i));
                    const label = d.toLocaleDateString("en-KE", { weekday: "short" });
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <span className="text-xs font-medium text-slate-700">{c > 0 ? c : ""}</span>
                        <div className="w-full rounded bg-slate-900" style={{ height: `${Math.max(4, (c / max) * 96)}px`, opacity: c === 0 ? 0.15 : 1 }} />
                        <span className="text-xs text-slate-500">{label}</span>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  {last7Counts.every((v) => v === 0) ? "No leads in the last 7 days." : `Total ${stats.quotes + stats.contacts} leads • ${last7Counts.reduce((a, b) => a + b, 0)} in last 7 days.`}
                </p>
              </>
            );
          })()}
        </div>

        {/* Quick Actions - list, no gradients */}
        <div className="rounded-xl border bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">Quick actions</h3>
          <div className="mt-4 divide-y rounded-lg border">
            <Link href="/admin/blog" className="flex items-center justify-between px-3 py-3 hover:bg-slate-50">
              <span className="text-sm font-medium text-slate-900">New blog post</span><span className="text-xs text-slate-500">→</span>
            </Link>
            <Link href="/admin/services" className="flex items-center justify-between px-3 py-3 hover:bg-slate-50">
              <span className="text-sm font-medium text-slate-900">Edit services</span><span className="text-xs text-slate-500">→</span>
            </Link>
            <Link href="/admin/quotes" className="flex items-center justify-between px-3 py-3 hover:bg-slate-50">
              <span className="text-sm font-medium text-slate-900">Triage quotes</span><span className="text-xs bg-slate-900 text-white rounded-full px-2 py-0.5">{stats.quotes}</span>
            </Link>
            <Link href="/api/leads" target="_blank" className="flex items-center justify-between px-3 py-3 hover:bg-slate-50">
              <span className="text-sm font-medium text-slate-900">Export leads</span><span className="text-xs text-slate-500">CSV</span>
            </Link>
          </div>

        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border bg-white">
          <div className="flex items-center justify-between border-b px-5 py-3">
            <h3 className="text-sm font-semibold text-slate-900">Recent quotes</h3>
            <Link href="/admin/quotes" className="text-xs font-medium text-slate-600 hover:text-slate-900">View all</Link>
          </div>
          <div className="divide-y">
            {recentQuotes.length === 0 ? <p className="px-5 py-8 text-sm text-slate-500">No quotes yet.</p> : recentQuotes.map((q: any) => (
              <div key={q.id} className="flex items-center gap-3 px-5 py-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">{q.name.slice(0,2).toUpperCase()}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">{q.name} — {q.service?.title || q.serviceRaw || "General"}</p>
                  <p className="truncate text-xs text-slate-500">{q.email} • {new Date(q.createdAt).toLocaleDateString()}</p>
                </div>
                <span className="shrink-0 rounded-full border bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700">{q.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border bg-white">
          <div className="flex items-center justify-between border-b px-5 py-3">
            <h3 className="text-sm font-semibold text-slate-900">Recent contacts</h3>
            <Link href="/admin/contacts" className="text-xs font-medium text-slate-600 hover:text-slate-900">View all</Link>
          </div>
          <div className="divide-y">
            {recentContacts.length === 0 ? <p className="px-5 py-8 text-sm text-slate-500">No contacts yet.</p> : recentContacts.slice(0,4).map((c: any) => (
              <div key={c.id} className="flex items-center gap-3 px-5 py-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-white text-xs">✉</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">{c.name}</p>
                  <p className="truncate text-xs text-slate-500">{c.message.slice(0,70)}…</p>
                </div>
                <span className="shrink-0 text-xs text-slate-500">{new Date(c.createdAt).toLocaleDateString()}</span>
              </div>
            ))}
            {recentLeads.length > 0 && (
              <div className="bg-amber-50/50 px-5 py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">Magnet leads</p>
                <div className="mt-2 space-y-1">
                  {recentLeads.slice(0,3).map((l: any) => (
                    <div key={l.id} className="flex items-center justify-between text-xs"><span className="font-medium text-slate-900">{l.email}</span><span className="text-slate-500">{new Date(l.createdAt).toLocaleDateString()}</span></div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
