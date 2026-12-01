"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quoteSchema, type QuoteInput } from "@/lib/validators/quote";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function QuoteForm({ compact = false, serviceOptions = [] as string[] }) {
  const [honeypot, setHoneypot] = useState("");
  const startRef = useRef<number>(Date.now());
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { name: "", company: "", email: "", phone: "", serviceSlug: "", message: "", honeypot: "" },
  });

  const onSubmit = async (data: QuoteInput) => {
    const formTimeMs = Date.now() - startRef.current;
    // client-side honeypot check
    if (honeypot) {
      toast.success("Thank you! Your request has been received.");
      reset();
      return;
    }

    const payload = {
      ...data,
      honeypot,
      formTimeMs,
      website: honeypot,
      source: typeof window !== "undefined" ? window.location.pathname : undefined,
    };

    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.success) {
        toast.success(json.message || "Quote request sent! We will get back within 24 hours.");
        reset();
        setHoneypot("");
        startRef.current = Date.now();
      } else if (json?.errors) {
        for (const [field, msg] of Object.entries(json.errors)) {
          setError(field as any, { message: msg as string });
        }
        toast.error(json.message || "Please review the highlighted fields.");
      } else {
        toast.error(json?.message || "Failed to send. Please try again or email info@dynatecltd.com");
      }
    } catch {
      toast.error("Network error. Please check your connection and try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-slate-50 rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200" noValidate>
      {/* honeypot */}
      <div className="absolute left-[-9999px] top-[-9999px]" aria-hidden>
        <label htmlFor="quote-website">Website</label>
        <input id="quote-website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="q-name">Full Name *</Label>
          <Input id="q-name" placeholder="John Doe" autoComplete="name" {...register("name")} aria-invalid={!!errors.name} />
          {errors.name && <span className="field-error-message">{errors.name.message}</span>}
        </div>
        <div>
          <Label htmlFor="q-company">Company</Label>
          <Input id="q-company" placeholder="Your company name" autoComplete="organization" {...register("company")} />
        </div>
        <div>
          <Label htmlFor="q-email">Email *</Label>
          <Input id="q-email" type="email" placeholder="john@company.com" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} />
          {errors.email && <span className="field-error-message">{errors.email.message}</span>}
        </div>
        <div>
          <Label htmlFor="q-phone">Phone Number *</Label>
          <Input id="q-phone" type="tel" placeholder="+254 7XX XXX XXX" autoComplete="tel" inputMode="tel" {...register("phone")} aria-invalid={!!errors.phone} />
          {errors.phone && <span className="field-error-message">{errors.phone.message}</span>}
        </div>
      </div>

      <div className="mt-5">
        <Label htmlFor="q-service">Service Interested In *</Label>
        <select
          id="q-service"
          {...register("serviceSlug")}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
          aria-invalid={!!errors.serviceSlug}
        >
          <option value="">Select a service...</option>
          <option value="mechanical-engineering">Mechanical Engineering</option>
          <option value="electrical-engineering">Electrical Engineering</option>
          <option value="industrial-maintenance">Industrial Maintenance</option>
          <option value="project-management">Project Management</option>
          <option value="cctv-installation">CCTV & Security Solutions</option>
          <option value="safety-solutions">Safety & PPE Solutions</option>
        </select>
        {errors.serviceSlug && <span className="field-error-message">{errors.serviceSlug.message}</span>}
      </div>

      {!compact && (
        <div className="mt-5">
          <Label htmlFor="q-message">Project Details *</Label>
          <Textarea id="q-message" rows={4} placeholder="Tell us about your project requirements..." {...register("message")} aria-invalid={!!errors.message} />
          {errors.message && <span className="field-error-message">{errors.message.message}</span>}
        </div>
      )}
      {compact && (
        <div className="mt-5">
          <Label htmlFor="q-message-mini">Project Details</Label>
          <Textarea id="q-message-mini" rows={3} placeholder="Tell us about your project..." {...register("message")} />
          {errors.message && <span className="field-error-message">{errors.message.message}</span>}
        </div>
      )}

      <Button type="submit" variant="brand" className="mt-5 w-full py-3.5 rounded-xl" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send Quote Request"}
      </Button>
    </form>
  );
}
