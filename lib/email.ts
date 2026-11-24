import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

type Mail = { subject: string; rows: [string, string][] };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function render({ subject, rows }: Mail) {
  const body = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;border-bottom:1px solid #e3e8ef;color:#7b8898;font-size:13px;width:170px;vertical-align:top">${esc(k)}</td>` +
        `<td style="padding:10px 14px;border-bottom:1px solid #e3e8ef;color:#0b1b2e;font-size:14px;white-space:pre-wrap">${v.startsWith("<a ") ? v : esc(v)}</td></tr>`,
    )
    .join("");
  return `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto">
    <div style="background:#003058;color:#fff;padding:18px 20px;border-radius:6px 6px 0 0;border-bottom:4px solid #7ab800">
      <strong style="font-size:16px">${esc(subject)}</strong><br><span style="font-size:12px;opacity:.75">via rightwaypack.com</span>
    </div>
    <table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e3e8ef;border-top:0">${body}</table>
  </div>`;
}

const text = ({ subject, rows }: Mail) =>
  `${subject}\n\n` + rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v.replace(/<[^>]+>/g, "")}`).join("\n");

function smtpConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, MAIL_TO, MAIL_FROM_NAME } = process.env;
  const to = MAIL_TO?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !to.length) return null;
  const port = Number(SMTP_PORT || 465);
  return {
    to,
    // Most providers (incl. Gmail) only allow sending as the authenticated account.
    from: { name: MAIL_FROM_NAME || "Rightway Website", address: SMTP_USER.trim() },
    transport: {
      host: SMTP_HOST,
      port,
      secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
      // App passwords are shown as "abcd efgh ijkl mnop"; the spaces are not part of the password.
      auth: { user: SMTP_USER.trim(), pass: SMTP_PASS.replace(/\s+/g, "") },
    },
  };
}

// Reused between requests; rebuilt if the SMTP settings change (e.g. .env edited while dev server runs).
let cached: { key: string; transporter: Transporter } | undefined;

/**
 * Sends a lead notification to the Rightway inbox over SMTP.
 * Without SMTP settings in development the email is logged instead, so forms can be tested locally.
 */
export async function sendLeadMail(mail: Mail) {
  const cfg = smtpConfig();
  if (!cfg) {
    if (process.env.NODE_ENV === "production") throw new Error("SMTP is not configured (SMTP_HOST / SMTP_USER / SMTP_PASS / MAIL_TO)");
    console.info(`[lead:dev] ${text(mail)}`);
    return;
  }

  const key = JSON.stringify(cfg.transport);
  if (cached?.key !== key) cached = { key, transporter: nodemailer.createTransport(cfg.transport) };
  await cached.transporter.sendMail({
    from: cfg.from,
    to: cfg.to,
    subject: mail.subject,
    text: text(mail),
    html: render(mail),
  });
}
