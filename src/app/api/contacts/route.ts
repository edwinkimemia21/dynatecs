import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators/contact";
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

  let body: any;
  const ct = req.headers.get("content-type") || "";
  if (ct.includes("application/json")) {
    body = await req.json().catch(() => ({}));
  } else {
    const text = await req.text();
    const params = new URLSearchParams(text);
    body = Object.fromEntries(params.entries());
    try {
      const fd = await req.formData();
      for (const [k, v] of fd.entries()) body[k] = typeof v === "string" ? v : String(v);
    } catch {}
  }

  const normalized = {
    name: body.name || "",
    email: body.email || "",
    phone: body.phone || "",
    message: body.message || body.msg || body.requirements || "",
    honeypot: body.honeypot || body.website || "",
    website: body.website || "",
    formTimeMs: body.formTimeMs ? parseInt(String(body.formTimeMs), 10) : body.form_time ? parseInt(String(body.form_time), 10) : undefined,
    source: body.source || req.headers.get("referer") || "",
  };

  if (normalized.honeypot && String(normalized.honeypot).trim() !== "") {
    return NextResponse.json({ success: true, message: "Thank you! Your message has been received." });
  }
  const age = typeof normalized.formTimeMs === "number" ? normalized.formTimeMs : NaN;
  if (Number.isFinite(age) && age > 0 && age < MIN_SUBMIT_MS) {
    return NextResponse.json({ success: true, message: "Thank you! Your message has been received." });
  }

  const rl = await checkRateLimit(`contact:${ip}`);
  if (!rl.success) {
    return NextResponse.json({ success: false, message: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });
  }

  const parsed = contactSchema.safeParse(normalized);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as string;
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json({ success: false, message: "Please correct the highlighted fields and try again.", errors }, { status: 400 });
  }

  const data = parsed.data;

  let persisted = false;
  try {
    await prisma.contactMessage.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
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
    console.error("Contact DB persist failed:", (e as Error).message);
  }

  const emailResult = await sendLeadEmail({
    name: data.name,
    email: data.email,
    phone: data.phone || null,
    serviceLabel: null,
    message: data.message,
    type: "contact",
  });

  if (!emailResult.ok && !persisted) {
    return NextResponse.json({ success: false, message: "Messaging is temporarily unavailable. Please email us directly." }, { status: 500 });
  }

  return NextResponse.json({ success: true, message: "Thank you! Your message has been sent. We will be in touch soon." });
}
