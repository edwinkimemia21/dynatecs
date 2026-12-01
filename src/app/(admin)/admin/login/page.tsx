"use client";

import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const dynamic = "force-dynamic";

function LoginInner() {
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/admin";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const safeCb = callbackUrl.startsWith("/") ? callbackUrl : "/admin";
      const res = await signIn("credentials", { email, password, redirect: false, callbackUrl: safeCb });
      if (res?.error) {
        setError("Invalid email or password.");
        setLoading(false);
        return;
      }
      if (res?.ok) {
        window.location.replace(safeCb);
        return;
      }
      if (res?.url) {
        window.location.href = res.url;
        return;
      }
      setError("Unexpected response. Please try again.");
      setLoading(false);
    } catch (err) {
      setError("Network error. Please check connection and try again.");
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto rounded-2xl border bg-white p-8 shadow-sm">
      <div className="flex flex-col items-center text-center">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/assets/images/logo.png" alt="Dynatec" width={36} height={36} className="rounded-lg border bg-white p-1" />
          <span className="font-heading text-lg text-steel">Dynatec</span>
        </Link>
        <p className="mt-4 text-xs font-semibold tracking-wider uppercase text-brand">Secure Access</p>
        <h1 className="mt-1 font-heading text-2xl text-steel">Sign in</h1>
        <p className="mt-1 text-sm text-slate-500">Use your admin credentials to continue.</p>
      </div>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <Label htmlFor="email">Work Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@dynatecltd.com" className="mt-1" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <button type="button" onClick={() => setShow((v) => !v)} className="text-xs font-semibold text-brand hover:underline">
                  {show ? "Hide" : "Show"}
                </button>
              </div>
              <Input id="password" type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" className="mt-1" />
            </div>

            {error && <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}

            <Button type="submit" variant="brand" className="w-full py-3 text-base" disabled={loading}>
              {loading ? "Signing in…" : "Sign In →"}
            </Button>
      </form>

      <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
        <Link href="/" className="hover:text-brand">← Back to site</Link>
        <span>RBAC • Auth.js</span>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="mx-auto w-full max-w-md rounded-xl border bg-white p-8 shadow-sm"><p className="text-sm text-slate-500">Loading…</p></div>}>
      <LoginInner />
    </Suspense>
  );
}
