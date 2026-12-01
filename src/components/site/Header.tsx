"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Phone, ShoppingCart, Search } from "lucide-react";
import { useCart } from "./CartContext";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/ppe-products", label: "PPE Products" },
  { href: "/blog", label: "Blog" },
];

const servicesMenu = [
  { href: "/service/mechanical-engineering", label: "Mechanical Engineering", desc: "Plant & fabrication" },
  { href: "/service/electrical-engineering", label: "Electrical Engineering", desc: "Power & automation" },
  { href: "/service/industrial-maintenance", label: "Industrial Maintenance", desc: "Preventive & predictive" },
  { href: "/service/cctv-installation", label: "CCTV & Security", desc: "Surveillance & access" },
  { href: "/service/safety-solutions", label: "PPE & Safety", desc: "Helmets, gloves, boots…" },
  { href: "/service/project-management", label: "Project Management", desc: "Planning to handover" },
];

const industriesMenu = [
  { href: "/industries/manufacturing", label: "Manufacturing" },
  { href: "/industries/construction", label: "Construction" },
  { href: "/industries/energy-utilities", label: "Energy & Utilities" },
  { href: "/industries/mining", label: "Mining" },
  { href: "/industries/logistics-warehousing", label: "Logistics & Warehousing" },
  { href: "/industries/healthcare-commercial", label: "Healthcare & Commercial" },
  { href: "/industries/oil-gas", label: "Oil & Gas" },
  { href: "/industries/government", label: "Government" },
];

const projectsMenu = [
  { href: "/projects/manufacturing-plant-upgrade", label: "Manufacturing Plant Upgrade", desc: "Thika • 14% → 3% downtime" },
  { href: "/projects/power-system-installation", label: "Power System Installation", desc: "Athi River • Zero outage" },
  { href: "/projects/industrial-maintenance-mining", label: "Mining Maintenance", desc: "Kwale • 98.1% availability" },
  { href: "/projects/electrical-infrastructure", label: "Electrical Infrastructure", desc: "Ruiru • KEBS pass" },
  { href: "/projects/safety-ppe-rollout", label: "Safety & PPE Rollout", desc: "Nairobi • 180 staff" },
  { href: "/projects/cctv-surveillance-project", label: "CCTV Surveillance", desc: "Nairobi • -90% theft" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobServices, setMobServices] = useState(false);
  const [mobIndustries, setMobIndustries] = useState(false);
  const [mobProjects, setMobProjects] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount } = useCart();
  const [q, setQ] = useState("");
  const [results, setResults] = useState<{ type: string; title: string; href: string; excerpt?: string }[]>([]);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!q || q.length < 2) {
      setResults([]);
      setShowResults(false);
      return;
    }
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        const json = await res.json();
        if (json.success) {
          setResults(json.data.slice(0, 6));
          setShowResults(true);
        }
      } catch {}
    }, 300);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setShowResults(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // lock body scroll when mobile menu open + handle Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setShowResults(false);
      }
    };
    document.addEventListener("keydown", onKey);
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur-md transition-shadow ${scrolled ? "shadow-md" : "border-slate-200"}`}
    >
      <div className="container flex h-16 items-center justify-between gap-4 lg:h-[4.75rem]">
        <Link href="/" className="flex-shrink-0">
          <Image src="/assets/images/logo.png" alt="Dynatec Industrial Solutions" width={160} height={48} className="h-10 w-auto lg:h-12" priority />
        </Link>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Primary">
          {/* Services dropdown */}
          <div className="group relative">
            <Link
              href="/services"
              aria-current={isActive("/services") || isActive("/service") ? "page" : undefined}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-brand ${isActive("/services") || isActive("/service") ? "text-brand" : "text-steel"}`}
            >
              Services <span className="text-xs opacity-60 group-hover:opacity-100">▾</span>
            </Link>
            <div className="invisible absolute left-0 top-full z-50 mt-3 w-[560px] -translate-x-8 rounded-2xl border bg-white p-5 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-3">
                {servicesMenu.map((s) => (
                  <Link key={s.href} href={s.href} className="rounded-xl border bg-slate-50 p-3 hover:border-brand/20 hover:bg-white">
                    <p className="text-sm font-semibold text-steel">{s.label}</p>
                    <p className="text-xs text-slate-500">{s.desc}</p>
                  </Link>
                ))}
              </div>
              <Link href="/services" className="mt-3 inline-flex text-xs font-semibold text-brand hover:underline">View all services →</Link>
            </div>
          </div>

          {/* Industries dropdown */}
          <div className="group relative">
            <Link
              href="/industries"
              aria-current={isActive("/industries") ? "page" : undefined}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-brand ${isActive("/industries") ? "text-brand" : "text-steel"}`}
            >
              Industries <span className="text-xs opacity-60 group-hover:opacity-100">▾</span>
            </Link>
            <div className="invisible absolute left-1/2 top-full z-50 mt-3 w-72 -translate-x-1/2 rounded-2xl border bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
              <div className="grid gap-1">
                {industriesMenu.map((i) => (
                  <Link key={i.href} href={i.href} className="rounded-xl px-3 py-2 text-sm font-medium text-steel hover:bg-slate-50">
                    {i.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Projects dropdown */}
          <div className="group relative">
            <Link
              href="/projects"
              aria-current={isActive("/projects") ? "page" : undefined}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-brand ${isActive("/projects") ? "text-brand" : "text-steel"}`}
            >
              Projects <span className="text-xs opacity-60 group-hover:opacity-100">▾</span>
            </Link>
            <div className="invisible absolute left-1/2 top-full z-50 mt-3 w-[420px] -translate-x-1/2 rounded-2xl border bg-white p-3 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
              <div className="grid gap-1">
                {projectsMenu.map((p) => (
                  <Link key={p.href} href={p.href} className="rounded-xl border bg-slate-50 p-3 hover:bg-white hover:border-brand/20">
                    <p className="text-sm font-semibold text-steel">{p.label}</p>
                    <p className="text-xs text-slate-500">{p.desc}</p>
                  </Link>
                ))}
              </div>
              <Link href="/projects" className="mt-2 inline-flex text-xs font-semibold text-brand hover:underline">View all projects →</Link>
            </div>
          </div>

          {navLinks
            .filter((l) => !["/services", "/industries", "/projects"].includes(l.href))
            .map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`text-sm font-medium transition-colors hover:text-brand ${isActive(l.href) ? "text-brand" : "text-steel"}`}
              >
                {l.label}
              </Link>
            ))}

          <div ref={searchRef} className="relative hidden xl:flex">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onFocus={() => q.length >= 2 && setShowResults(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    if (pathname.startsWith("/ppe-products")) {
                      router.push(`/ppe-products?q=${encodeURIComponent(q)}`);
                      setShowResults(false);
                    } else if (q) {
                      router.push(`/ppe-products?q=${encodeURIComponent(q)}`);
                      setShowResults(false);
                    }
                  }
                }}
                placeholder="Search helmets, boots…"
                className="w-56 rounded-full border bg-slate-50 py-2 pl-9 pr-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
            </div>
            {showResults && results.length > 0 && (
              <div className="absolute left-0 top-full z-50 mt-2 max-h-80 w-80 overflow-hidden rounded-2xl border bg-white shadow-xl">
                <div className="max-h-80 overflow-y-auto">
                  {results.map((r) => (
                    <Link
                      key={r.href + r.title}
                      href={r.href}
                      onClick={() => setShowResults(false)}
                      className="flex gap-3 border-b p-3 last:border-0 hover:bg-slate-50"
                    >
                      <span className="mt-0.5 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold capitalize text-slate-600">{r.type}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-steel">{r.title}</span>
                        {r.excerpt && <span className="block truncate text-xs text-slate-500">{r.excerpt.slice(0, 60)}</span>}
                      </span>
                    </Link>
                  ))}
                </div>
                <Link href={`/ppe-products?q=${encodeURIComponent(q)}`} onClick={() => setShowResults(false)} className="block border-t bg-slate-50 px-3 py-2 text-center text-xs font-medium text-brand hover:bg-slate-100">View all results →</Link>
              </div>
            )}
          </div>

          <Link href="/cart" className="relative inline-flex items-center gap-1.5 rounded-xl border bg-white px-3 py-2 text-sm font-semibold text-steel hover:bg-slate-50">
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden xl:inline">Cart</span>
            {cartCount > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold text-white">{cartCount}</span>}
          </Link>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/20 transition-all duration-200 hover:brightness-110"
          >
            Get Your Quote
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/cart" className="relative rounded-xl border bg-white p-2">
            <ShoppingCart className="h-5 w-5 text-steel" />
            {cartCount > 0 && <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold text-white">{cartCount}</span>}
          </Link>
          <button
            className="p-2 text-steel hover:text-brand"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <>
          {/* Backdrop - covers page below header (not header itself) */}
          <div
            className="absolute left-0 right-0 top-full z-40 h-[calc(100dvh-4rem)] bg-slate-900/20 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          {/* Floating panel - overlays content instead of pushing it down */}
          <div className="absolute left-0 right-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white shadow-xl lg:hidden">
            <nav className="container flex flex-col gap-3 py-4" aria-label="Mobile">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && q) {
                    router.push(`/ppe-products?q=${encodeURIComponent(q)}`);
                    setOpen(false);
                  }
                }}
                placeholder="Search helmets, boots, gloves…"
                className="w-full rounded-xl border bg-slate-50 py-3 pl-9 pr-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
            </div>

            {/* Mobile Services */}
            <div className="rounded-xl border">
              <button onClick={() => setMobServices((v) => !v)} className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-semibold text-steel">
                Services <span className="text-xs">{mobServices ? "−" : "+"}</span>
              </button>
              {mobServices && (
                <div className="grid gap-1 border-t bg-slate-50 p-2">
                  {servicesMenu.map((s) => (
                    <Link key={s.href} href={s.href} onClick={() => setOpen(false)} className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-steel">
                      {s.label}
                    </Link>
                  ))}
                  <Link href="/services" onClick={() => setOpen(false)} className="px-3 py-1 text-xs font-semibold text-brand">View all →</Link>
                </div>
              )}
            </div>

            {/* Mobile Industries */}
            <div className="rounded-xl border">
              <button onClick={() => setMobIndustries((v) => !v)} className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-semibold text-steel">
                Industries <span className="text-xs">{mobIndustries ? "−" : "+"}</span>
              </button>
              {mobIndustries && (
                <div className="grid gap-1 border-t bg-slate-50 p-2">
                  {industriesMenu.map((i) => (
                    <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-steel">
                      {i.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Projects */}
            <div className="rounded-xl border">
              <button onClick={() => setMobProjects((v) => !v)} className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-semibold text-steel">
                Projects <span className="text-xs">{mobProjects ? "−" : "+"}</span>
              </button>
              {mobProjects && (
                <div className="grid gap-1 border-t bg-slate-50 p-2">
                  {projectsMenu.map((p) => (
                    <Link key={p.href} href={p.href} onClick={() => setOpen(false)} className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-steel">
                      {p.label}
                    </Link>
                  ))}
                  <Link href="/projects" onClick={() => setOpen(false)} className="px-3 py-1 text-xs font-semibold text-brand">View all →</Link>
                </div>
              )}
            </div>

            {navLinks
              .filter((l) => !["/services", "/industries", "/projects"].includes(l.href))
              .map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`text-sm font-medium transition-colors hover:text-brand ${isActive(l.href) ? "text-brand" : "text-steel"}`}
                >
                  {l.label}
                </Link>
              ))}
            <a href="tel:+254143293534" className="inline-flex items-center gap-1.5 text-sm font-medium text-steel hover:text-brand">
              <Phone className="h-4 w-4" /> +254 143 293 534
            </a>
            <Link
              href="/quote"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand/20 hover:brightness-110"
            >
              Get Your Quote
            </Link>
          </nav>
        </div>
        </>
      )}
    </header>
  );
}
