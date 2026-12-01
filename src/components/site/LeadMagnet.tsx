"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function LeadMagnet({ title = "Free OSHA Compliance Checklist (PDF)", desc = "Download our 2-page checklist used by 180+ Kenyan plants to pass OSHA with zero observations." }: { title?: string; desc?: string }) {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async () => {
    if (!email || !email.includes("@")) {
      toast.error("Enter a valid work email.");
      return;
    }
    setSending(true);
    try {
      // Reuse contact API as lead capture (or create /api/leads)
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Lead Magnet", email, message: `Request ${title} for ${email}`, source: "lead-magnet" }),
      });
      const json = await res.json().catch(() => null);
      if (json?.success) {
        toast.success("Check your email — checklist sent! (also check spam)");
        // Trigger download
        const a = document.createElement("a");
        a.href = "/assets/docs/osha-checklist.pdf";
        a.download = "Dynatec-OSHA-Checklist.pdf";
        a.click();
        setEmail("");
      } else {
        toast.error("Failed — email info@dynatecltd.com for the PDF.");
      }
    } catch {
      toast.error("Network error — email info@dynatecltd.com");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="rounded-3xl border-2 border-brand/20 bg-brand/5 p-6">
      <h3 className="font-heading text-xl text-steel">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{desc}</p>
      <div className="mt-4 flex gap-2">
        <input
          type="email"
          placeholder="Work email *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
        />
        <Button variant="brand" onClick={submit} disabled={sending}>
          {sending ? "Sending…" : "Get PDF"}
        </Button>
      </div>
      <p className="mt-2 text-xs text-slate-500">We email the PDF + 1 follow-up with spares pricing. Unsubscribe anytime. No spam.</p>
    </div>
  );
}
