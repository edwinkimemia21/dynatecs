import { NextRequest, NextResponse } from "next/server";
import { quoteSchema, serviceSlugMap } from "@/lib/validators/quote";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/ratelimit";
import { sendLeadEmail } from "@/lib/email/send";

const MIN_SUBMIT_MS = 2000;

function getIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}

export async function POST(req: NextRequest) {
  const ip = getIp(req);

  // Same-origin check (allow same host or ALLOWED_HOST)
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  const origin = req.headers.get("origin") || "";
  const referer = req.headers.get("referer") || "";
  if (host && (origin || referer)) {
    try {
      const refHost = new URL(origin || referer).hostname.replace(/^www\./, "").replace(/:\d+$/, "");
      const strip = (h: string) => h.replace(/:\d+$/, "").replace(/^www\./, "");
      const allowed = [host, process.env.ALLOWED_HOST].filter(Boolean).map((h) => strip(String(h)));
      if (refHost && !allowed.includes(strip(refHost))) {
        return NextResponse.json({ success: false, message: "Request rejected." }, { status: 403 });
      }
    } catch {}
  }

  let body: any;
  const ct = req.headers.get("content-type") || "";
  if (ct.includes("application/json")) {
    body = await req.json().catch(() => ({}));
  } else {
    // form data or urlencoded
    const text = await req.text();
    const params = new URLSearchParams(text);
    body = Object.fromEntries(params.entries());
    // also handle FormData via req.formData if available
    try {
      const fd = await req.formData();
      for (const [k, v] of fd.entries()) body[k] = typeof v === "string" ? v : String(v);
    } catch {}
  }

  // Normalize fields (handle legacy names)
  const normalized = {
    name: body.name || body.fullName || "",
    company: body.company || "",
    email: body.email || "",
    phone: body.phone || body.phoneNumber || "",
    serviceSlug: (body.serviceSlug || body.service || "").toString().toLowerCase().trim(),
    message: body.message || body.requirements || body.msg || body.projectDetails || "",
    honeypot: body.honeypot || body.website || "",
    website: body.website || body.honeypot || "",
    formTimeMs: body.formTimeMs ? parseInt(String(body.formTimeMs), 10) : body.form_time ? parseInt(String(body.form_time), 10) : undefined,
    source: body.source || req.headers.get("referer") || req.headers.get("origin") || "",
  };

  // Honeypot silent success
  if (normalized.honeypot && String(normalized.honeypot).trim() !== "") {
    // honeypot hit
    return NextResponse.json({ success: true, message: "Thank you! Your request has been received." });
  }
  const formAge = typeof normalized.formTimeMs === "number" ? normalized.formTimeMs : NaN;
  if (Number.isFinite(formAge) && formAge > 0 && formAge < MIN_SUBMIT_MS) {
    // timing trap hit
    return NextResponse.json({ success: true, message: "Thank you! Your request has been received." });
  }

  // Rate limiting
  const rl = await checkRateLimit(`quote:${ip}`);
  if (!rl.success) {
    return NextResponse.json({ success: false, message: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });
  }

  // Validate with zod (map serviceSlug to allow empty? quote requires service)
  // First normalize service slug via map
  let rawService = normalized.serviceSlug;
  if (rawService && serviceSlugMap[rawService]) rawService = serviceSlugMap[rawService];
  // also handle direct slug match
  normalized.serviceSlug = rawService;

  const parsed = quoteSchema.safeParse({
    name: normalized.name,
    company: normalized.company,
    email: normalized.email,
    phone: normalized.phone,
    serviceSlug: normalized.serviceSlug,
    message: normalized.message,
    honeypot: normalized.honeypot,
    formTimeMs: normalized.formTimeMs,
    source: normalized.source,
    website: normalized.website,
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as string;
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json({ success: false, message: "Please correct the highlighted fields and try again.", errors }, { status: 400 });
  }

  const data = parsed.data;

  // Require service for quote (if empty, error)
  if (!data.serviceSlug) {
    return NextResponse.json({ success: false, message: "Please correct the highlighted fields.", errors: { serviceSlug: "Please select a service." } }, { status: 400 });
  }

  // Lookup serviceId if exists
  let serviceId: string | null = null;
  let serviceLabel: string | null = null;
  try {
    const svc = await prisma.service.findUnique({ where: { slug: data.serviceSlug } });
    if (svc) {
      serviceId = svc.id;
      serviceLabel = svc.title;
    } else {
      serviceLabel = data.serviceSlug;
    }
  } catch {
    serviceLabel = data.serviceSlug;
  }

  // Persist to DB (graceful fallback if DB down)
  let persisted = false;
  try {
    await prisma.quote.create({
      data: {
        name: data.name,
        company: data.company || null,
        email: data.email,
        phone: data.phone || null,
        serviceId,
        serviceRaw: serviceLabel,
        message: data.message,
        source: data.source || null,
        ip,
        userAgent: req.headers.get("user-agent") || null,
        honeypot: data.honeypot || null,
        formTimeMs: data.formTimeMs || null,
        status: "NEW",
      },
    });
    persisted = true;
  } catch (e) {
    console.error("Quote DB persist failed:", (e as Error).message);
  }

  // Send email (always attempt)
  const emailResult = await sendLeadEmail({
    name: data.name,
    company: data.company || null,
    email: data.email,
    phone: data.phone || null,
    serviceLabel,
    message: data.message,
    type: "quote",
  });

  // Update emailSent flag if persisted and email ok
  if (persisted && emailResult.ok) {
    try {
      // we could update but we already created; optional
    } catch {}
  }

  if (!emailResult.ok && !persisted) {
    return NextResponse.json({ success: false, message: "Messaging is temporarily unavailable. Please email us directly at info@dynatecltd.com." }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    message: "Thank you! Your quote request has been sent. Our team will get back to you within 24 hours.",
  });
}
