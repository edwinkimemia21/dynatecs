import { escapeHtml } from "@/lib/utils";

type FieldRow = [string, string];

export function buildQuoteEmailHtml(opts: {
  name: string;
  company?: string | null;
  email: string;
  phone?: string | null;
  serviceLabel?: string | null;
  message: string;
  type: "quote" | "contact";
}): { subject: string; html: string; text: string } {
  const subjectPrefix = opts.type === "quote" ? "New Quote Request" : "New Contact Message";
  const subject = `${subjectPrefix} — ${opts.name}`;

  const rows: FieldRow[] = [
    ["Name", escapeHtml(opts.name)],
    ["Company", opts.company ? escapeHtml(opts.company) : "<i>Not provided</i>"],
    ["Email", escapeHtml(opts.email)],
    ["Phone", opts.phone ? escapeHtml(opts.phone) : "<i>Not provided</i>"],
    ["Service", opts.serviceLabel ? escapeHtml(opts.serviceLabel) : "<i>General inquiry</i>"],
    ["Message", escapeHtml(opts.message).replace(/\n/g, "<br>")],
    ["Submitted", new Date().toUTCString()],
  ];

  const bodyRows = rows
    .map(([l, v]) => `<tr><td style="padding:6px 12px;font-weight:bold;background:#f1f5f9;">${l}</td><td style="padding:6px 12px;">${v}</td></tr>`)
    .join("");

  const html = `<h2 style="font-family:sans-serif;color:#0f172a;">${subjectPrefix}</h2>
<table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;border:1px solid #e2e8f0;">${bodyRows}</table>
<p style="font-family:sans-serif;font-size:12px;color:#64748b;">Reply directly to this email to respond to ${escapeHtml(opts.name)} &lt;${escapeHtml(opts.email)}&gt;</p>`;

  const text = rows.map(([l, v]) => `${l}: ${v.replace(/<[^>]+>/g, "")}`).join("\n");

  return { subject, html, text };
}
