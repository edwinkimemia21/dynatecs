"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const topLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/ppe-products", label: "PPE Shop" },
];

export function TopBar() {
  return (
    <div className="w-full border-b border-slate-800 bg-slate-900 text-slate-300">
      <div className="container flex h-9 items-center justify-between text-xs">
        {/* Left: contact */}
        <div className="flex items-center gap-5">
          <a href="tel:+254143293534" className="inline-flex items-center gap-1.5 font-medium text-white hover:text-brand transition-colors">
            <Phone className="h-3.5 w-3.5" aria-hidden />
            +254 143 293 534
          </a>
          <span className="hidden h-3 w-px bg-slate-700 xl:block" aria-hidden />
          <a href="mailto:info@dynatecltd.com" className="hidden items-center gap-1.5 hover:text-white xl:inline-flex">
            <Mail className="h-3.5 w-3.5" />
            info@dynatecltd.com
          </a>
          <span className="hidden h-3 w-px bg-slate-700 xl:block" aria-hidden />
          <span className="hidden items-center gap-1.5 xl:inline-flex">
            <MapPin className="h-3.5 w-3.5" />
            Spur Mall, Ruiru — Thika Road
          </span>
        </div>

        {/* Right: utility nav + hours */}
        <div className="flex items-center gap-5">
          <span className="text-[11px] font-medium text-slate-400 md:hidden">24/7 breakdown support</span>
          <span className="hidden items-center gap-1.5 text-slate-400 md:inline-flex">
            <Clock className="h-3.5 w-3.5" />
            Mon–Sat 8:00–18:00 EAT
          </span>
          <span className="hidden h-3 w-px bg-slate-700 md:block" aria-hidden />
          <nav className="hidden items-center gap-4 md:flex" aria-label="Utility">
            {topLinks.map((l) => (
              <Link key={l.href} href={l.href} className="font-medium hover:text-white transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>
          <span className="hidden h-3 w-px bg-slate-700 md:block" aria-hidden />
          <div className="hidden items-center gap-1.5 md:flex">
            <span className="text-slate-400">Need help?</span>
            <a href="https://wa.me/254143293534?text=Hello%20Dynatec%2C%20I%20need%20help." target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-400 hover:text-emerald-300">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
