import nodemailer from "nodemailer";
import { Resend } from "resend";
import { buildQuoteEmailHtml } from "./templates";

type SendOpts = {
  name: string;
  company?: string | null;
  email: string;
  phone?: string | null;
  serviceLabel?: string | null;
  message: string;
  type: "quote" | "contact";
};

function getEnv(name: string): string | undefined {
  return process.env[name] || undefined;
}

export async function sendLeadEmail(opts: SendOpts): Promise<{ ok: boolean; id?: string; error?: string }> {
  const { subject, html, text } = buildQuoteEmailHtml(opts);

  const resendKey = getEnv("RESEND_API_KEY");
  const mailFrom = getEnv("MAIL_FROM") || getEnv("SMTP_USER") || "noreply@dynatecltd.com";
  const mailTo = getEnv("MAIL_TO") || mailFrom;
  // Quotes also go to the engineering desk so nothing waits on one inbox.
  const quoteExtra = (getEnv("QUOTE_MAIL_TO") || "engineering@dynatecltd.com")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const recipients =
    opts.type === "quote" ? [...new Set([mailTo, ...quoteExtra])] : [mailTo];

  // Try Resend first if configured
  if (resendKey) {
    try {
      const resend = new Resend(resendKey);
      const result = await resend.emails.send({
        from: `Dynatec Website <${mailFrom}>`,
        to: recipients,
        replyTo: `${opts.name.replace(/"/g, "")} <${opts.email}>`,
        subject,
        html,
        text,
      });
      if (result.error) throw new Error(result.error.message || String(result.error));
      return { ok: true, id: result.data?.id };
    } catch (e) {
      console.error("Resend failed, falling back to SMTP:", (e as Error).message);
      // fall through to smtp
    }
  }

  // SMTP fallback via Nodemailer/Zoho
  const smtpUser = getEnv("SMTP_USER") || "";
  const smtpPass = getEnv("SMTP_PASS") || "";
  const smtpHost = getEnv("SMTP_HOST") || "smtp.zoho.com";
  const smtpPort = parseInt(getEnv("SMTP_PORT") || "465", 10);

  if (!smtpUser || !smtpPass) {
    return { ok: false, error: "Missing SMTP credentials and RESEND_API_KEY" };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
      connectionTimeout: 15_000,
    });

    const info = await transporter.sendMail({
      from: `"Dynatec Website" <${mailFrom}>`,
      to: recipients.join(", "),
      replyTo: `"${opts.name.replace(/"/g, "")}" <${opts.email}>`,
      subject,
      html,
      text,
    });

    return { ok: true, id: info.messageId };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}
