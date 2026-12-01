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
    <div className="fixed bottom-0 inset-x-0 z-40 border-t bg-white/95 backdrop-blur-md shadow-lg lg:hidden">
      <div className="container flex items-center justify-between gap-3 py-3">
        <div>
          <p className="text-sm font-semibold text-steel leading-none">Need a quote in 24h?</p>
          <p className="text-xs text-slate-500">Avg reply 4.2h • Free audit</p>
        </div>
        <Link href="/quote" className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow">
          Get Quote
        </Link>
      </div>
    </div>
  );
}
