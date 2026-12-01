"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AdminToaster } from "@/components/admin/AdminToast";
import { SignOutButton } from "@/components/admin/SignOutButton";

const nav = [
  { href: "/admin", label: "Dashboard", icon: "📊", desc: "Overview" },
  { href: "/admin/quotes", label: "Quotes", icon: "📋", desc: "Lead inbox", badge: "new" },
  { href: "/admin/contacts", label: "Contacts", icon: "💬", desc: "Messages" },
  { href: "/admin/services", label: "Services", icon: "🔧", desc: "6 pillars" },
  { href: "/admin/projects", label: "Projects", icon: "🏗️", desc: "Case studies" },
  { href: "/admin/ppe", label: "PPE Catalog", icon: "🦺", desc: "32 products" },
  { href: "/admin/blog", label: "Blog", icon: "📝", desc: "6 pillars" },
  { href: "/admin/industries", label: "Industries", icon: "🏭", desc: "8 sectors" },
  { href: "/admin/users", label: "Team", icon: "👥", desc: "Access" },
  { href: "/admin/settings", label: "Settings", icon: "⚙️", desc: "Site" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/admin/login";

  if (isLogin) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4">
        <div className="w-full">{children}</div>
        <AdminToaster />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Sidebar - desktop */}
      <aside className="hidden lg:flex w-[280px] shrink-0 flex-col bg-slate-900 text-white sticky top-0 h-screen overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <Link href="/admin" className="flex items-center gap-3">
            <Image src="/assets/images/logo.png" alt="Dynatec" width={36} height={36} className="rounded-lg bg-white p-1.5" />
            <div>
              <p className="font-heading text-lg leading-none">Dynatec</p>
              <p className="text-xs text-slate-400 leading-none">Industrial • Admin</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/10 transition"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 group-hover:bg-white group-hover:text-slate-900 transition text-sm">
                {item.icon}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold leading-none">{item.label}</p>
                <p className="text-xs text-slate-400 leading-none">{item.desc}</p>
              </div>
              {item.badge && <span className="h-2 w-2 rounded-full bg-brand animate-pulse" />}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-3">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
            <p className="text-xs font-semibold text-white">Need help?</p>
            <p className="text-xs text-slate-400 leading-relaxed">Docs + shortcut <code className="bg-white/10 px-1 rounded">⌘K</code></p>
            <Link href="/" target="_blank" className="mt-2 inline-flex text-xs font-semibold text-brand hover:text-white">View live site →</Link>
          </div>
          <div className="flex items-center gap-3">
            <Image src="/assets/images/fav.jpg" alt="Admin" width={36} height={36} className="rounded-full" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold leading-none">Admin</p>
              <p className="text-xs text-slate-400 truncate">Authenticated</p>
            </div>
            <SignOutButton />
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-200">
          <div className="flex h-14 items-center justify-between px-4 lg:px-6 gap-4">
            <div className="flex items-center gap-3">
              <Link href="/admin" className="lg:hidden flex items-center gap-2">
                <Image src="/assets/images/logo.png" alt="Dynatec" width={28} height={28} className="rounded" />
                <span className="font-heading text-steel">Admin</span>
              </Link>
              <div className="hidden lg:flex items-center gap-2 text-sm text-slate-500">
                <Link href="/admin" className="hover:text-brand">Dashboard</Link>
                <span>•</span>
                <span className="text-steel font-medium">Dynatec Platform</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 rounded-xl border bg-slate-50 px-3 py-1.5">
                <span className="text-slate-400">⌘</span>
                <input placeholder="Search quotes, projects, PPE…" className="bg-transparent text-sm placeholder:text-slate-400 focus:outline-none w-40 lg:w-56" />
                <span className="text-xs bg-white border rounded px-1.5 py-0.5">K</span>
              </div>
              <Link href="/admin/quotes" className="relative rounded-xl border bg-white p-2 hover:bg-slate-50">
                <span>🔔</span>
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-brand border-2 border-white" />
              </Link>
              <Link href="/" className="hidden sm:inline-flex rounded-xl bg-slate-900 text-white px-4 py-2 text-sm font-semibold hover:bg-slate-800">← Back to site</Link>
            </div>
          </div>
          {/* Mobile nav */}
          <div className="lg:hidden border-t bg-white px-2 py-2 flex gap-1 overflow-x-auto">
            {nav.slice(0, 6).map((n) => (
              <Link key={n.href} href={n.href} className="shrink-0 rounded-xl border bg-slate-50 px-3 py-1.5 text-xs font-semibold text-steel">
                {n.icon} {n.label}
              </Link>
            ))}
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 bg-[#f8fafc]">{children}</main>
        <AdminToaster />

        <footer className="border-t bg-white px-6 py-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Dynatec Industrial Solutions Ltd • Admin • <Link href="/sitemap.xml" target="_blank" className="text-brand hover:underline">sitemap</Link> • <Link href="/api/health" target="_blank" className="text-brand hover:underline">health</Link>
        </footer>
      </div>
    </div>
  );
}
