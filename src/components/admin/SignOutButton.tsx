"use client";

import { signOut } from "next-auth/react";
import { useState } from "react";

export function SignOutButton({ className }: { className?: string }) {
  const [loading, setLoading] = useState(false);
  return (
    <button
      onClick={async () => {
        setLoading(true);
        try {
          await signOut({ callbackUrl: "/admin/login" });
        } finally {
          setLoading(false);
        }
      }}
      disabled={loading}
      className={className || "text-xs font-semibold text-slate-400 hover:text-white border border-white/20 rounded-lg px-2 py-1 disabled:opacity-50"}
    >
      {loading ? "…" : "Sign out"}
    </button>
  );
}
