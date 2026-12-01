"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/validators/contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function ContactForm() {
  const [honeypot, setHoneypot] = useState("");
  const startRef = useRef<number>(Date.now());
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "", honeypot: "" },
  });

  const onSubmit = async (data: ContactInput) => {
    const formTimeMs = Date.now() - startRef.current;
    if (honeypot) {
      toast.success("Thank you! Your message has been received.");
      reset();
      return;
    }
    const payload = { ...data, honeypot, formTimeMs, website: honeypot, source: window.location.pathname };
    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.success) {
        toast.success(json.message || "Message sent! We will be in touch soon.");
        reset();
        setHoneypot("");
        startRef.current = Date.now();
      } else if (json?.errors) {
        for (const [field, msg] of Object.entries(json.errors)) setError(field as any, { message: msg as string });
        toast.error(json.message || "Please review the highlighted fields.");
      } else {
        toast.error(json?.message || "Failed to send. Please try again.");
      }
    } catch {
      toast.error("Network error. Please check your connection.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="absolute left-[-9999px] top-[-9999px]" aria-hidden>
        <label htmlFor="c-website">Website</label>
        <input id="c-website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div>
        <Label htmlFor="contact-name">Full Name</Label>
        <Input id="contact-name" placeholder="Your Name" autoComplete="name" {...register("name")} aria-invalid={!!errors.name} className="rounded-2xl shadow-sm" />
        {errors.name && <span className="field-error-message">{errors.name.message}</span>}
      </div>

      <div>
        <Label htmlFor="contact-phone">Phone Number</Label>
        <Input id="contact-phone" type="tel" placeholder="Your Phone Number" autoComplete="tel" {...register("phone")} aria-invalid={!!errors.phone} className="rounded-2xl shadow-sm" />
        {errors.phone && <span className="field-error-message">{errors.phone.message}</span>}
      </div>

      <div>
        <Label htmlFor="contact-email">Email Address</Label>
        <Input id="contact-email" type="email" placeholder="Your Email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} className="rounded-2xl shadow-sm" />
        {errors.email && <span className="field-error-message">{errors.email.message}</span>}
      </div>

      <div>
        <Label htmlFor="contact-message">Message</Label>
        <Textarea id="contact-message" rows={5} placeholder="Your Message" {...register("message")} aria-invalid={!!errors.message} className="rounded-2xl shadow-sm resize-none" />
        {errors.message && <span className="field-error-message">{errors.message.message}</span>}
      </div>

      <Button type="submit" variant="brand" className="w-full rounded-2xl py-3 shadow-lg shadow-brand/20" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
