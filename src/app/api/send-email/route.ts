import { NextRequest, NextResponse } from "next/server";

/**
 * Legacy shim: POST /api/send-email and /send-email
 * Maps old {type: "quote"|"contact", ...} payload to new handlers.
 * Keeps backwards compatibility for old static HTML forms that still POST to /api/send-email
 */
export async function POST(req: NextRequest) {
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
      for (const [k, v] of fd.entries()) body[k] = String(v);
    } catch {}
  }

  const type = (body.type || body.formType || "quote").toString().toLowerCase() === "contact" ? "contact" : "quote";
  const target = type === "contact" ? "/api/contacts" : "/api/quotes";

  // Reconstruct URL for internal fetch
  const url = new URL(req.url);
  const dest = `${url.origin}${target}`;

  // Forward as JSON
  const res = await fetch(dest, {
    method: "POST",
    headers: { "Content-Type": "application/json", cookie: req.headers.get("cookie") || "" },
    body: JSON.stringify(body),
  });

  const json = await res.json().catch(() => ({ success: false, message: "Proxy error" }));
  // Preserve legacy shape: always {success, message, errors}
  return NextResponse.json(json, { status: res.status });
}

export async function GET() {
  return NextResponse.json({ success: false, message: "Method not allowed." }, { status: 405 });
}
