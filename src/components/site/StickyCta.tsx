"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur-md lg:hidden">
      <div className="container flex items-center justify-between gap-3 py-3">
        <div>
          <p className="text-sm font-semibold text-steel leading-none">Free plant assessment</p>
          <p className="text-xs text-slate-500">Fixed price in 24h • 2-yr warranty</p>
        </div>
        <Link href="/quote" className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow">
          Claim free
        </Link>
      </div>
    </div>
  );
}
