import { createServerFn } from "@tanstack/react-start";

export interface ConsultationPayload {
  name: string;
  phone: string;
  email: string;
  city: string;
  spaceType: string;
  preferredStyle: string;
  timeline: string;
  notes: string;
}

const DEFAULT_RECIPIENT = "praveengorla150@gmail.com";
const DEFAULT_SENDER = "zyradigitalsofficial@gmail.com";
const BRAND_NAME = "Hue & Pie";

export interface SmtpErrorDetail {
  message: string;
  code: string | null;
  command: string | null;
  response: string | null;
}

export interface SmtpDiagnostics {
  host: string;
  port: number;
  secure: boolean;
  authUser: string;
  authPass: string;
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  startedAt: string;
  durationMs: number;
  verified: boolean;
  messageId: string | null;
  response: string | null;
  accepted: string[];
  rejected: string[];
  envelopeFrom: string | null;
  envelopeTo: string[];
  error: SmtpErrorDetail | null;
}

export interface ConsultationResult {
  ok: boolean;
  diagnostics: SmtpDiagnostics;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function maskSecret(value: string): string {
  if (!value) return "(not set)";
  const len = value.replace(/\s+/g, "").length;
  return `${"*".repeat(8)} (length ${len})`;
}

function errorDetail(error: unknown): SmtpErrorDetail {
  const e = error as {
    message?: string;
    code?: string;
    command?: string;
    response?: string;
  } | null;
  return {
    message: e?.message ?? String(error),
    code: e?.code ?? null,
    command: e?.command ?? null,
    response: e?.response ?? null,
  };
}

function buildTextEmail(data: ConsultationPayload): string {
  return [
    `New consultation request from the ${BRAND_NAME} website`,
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `City / Project Location: ${data.city}`,
    `Space / Service Type: ${data.spaceType}`,
    `Preferred Aesthetic Direction: ${data.preferredStyle}`,
    `Project Possession / Timeline: ${data.timeline}`,
    "",
    "About the space & key requirements:",
    data.notes ? data.notes : "(not provided)",
  ].join("\n");
}

function buildHtmlEmail(data: ConsultationPayload): string {
  const rows: Array<[string, string]> = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["City / Project Location", data.city],
    ["Space / Service Type", data.spaceType],
    ["Preferred Aesthetic Direction", data.preferredStyle],
    ["Project Possession / Timeline", data.timeline],
  ];

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 16px;border-bottom:1px solid #E3D9C6;font-size:13px;color:#6B5F6B;white-space:nowrap;vertical-align:top;">${escapeHtml(
            label,
          )}</td>
          <td style="padding:10px 16px;border-bottom:1px solid #E3D9C6;font-size:14px;color:#2B2230;font-weight:600;">${escapeHtml(
            value || "-",
          )}</td>
        </tr>`,
    )
    .join("");

  const notesHtml = data.notes
    ? escapeHtml(data.notes).replace(/\n/g, "<br />")
    : '<span style="color:#6B5F6B;">(not provided)</span>';

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#F3ECDD;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFDE8;border:1px solid #E3D9C6;border-radius:18px;overflow:hidden;">
      <tr>
        <td style="background:#664465;padding:22px 24px;">
          <div style="font-family:Georgia,'Times New Roman',serif;font-size:22px;color:#FFFDE8;letter-spacing:0.5px;">${BRAND_NAME}</div>
          <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#C9A97A;margin-top:4px;">New Consultation Request</div>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;">
          <p style="margin:0 0 16px;font-size:14px;color:#2B2230;">A new consultation request was submitted on the website. Reply directly to this email to respond to the client.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #E3D9C6;border-radius:12px;overflow:hidden;">
            ${rowsHtml}
          </table>
          <div style="margin-top:20px;">
            <div style="font-size:13px;color:#6B5F6B;margin-bottom:6px;">About the space &amp; key requirements</div>
            <div style="font-size:14px;line-height:1.6;color:#2B2230;background:#F3ECDD;border-radius:12px;padding:14px 16px;">${notesHtml}</div>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px;background:#EFE6EE;font-size:12px;color:#6B5F6B;">
          Sent automatically from the ${BRAND_NAME} website contact form.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export const sendConsultationRequest = createServerFn({ method: "POST" })
  .inputValidator((data: ConsultationPayload) => data)
  .handler(async ({ data }): Promise<ConsultationResult> => {
    const host = process.env["SMTP_HOST"] ?? "smtp.gmail.com";
    const port = Number(process.env["SMTP_PORT"] ?? 465);
    const secure = process.env["SMTP_SECURE"]
      ? process.env["SMTP_SECURE"] !== "false"
      : port === 465;
    const user = process.env["SMTP_USER"] ?? DEFAULT_SENDER;
    const rawPass = process.env["SMTP_PASS"] ?? "";
    // Gmail app passwords are shown with spaces but must be used without them.
    const pass = host.includes("gmail") ? rawPass.replace(/\s+/g, "") : rawPass;
    const to = process.env["CONTACT_TO_EMAIL"] ?? DEFAULT_RECIPIENT;
    const fromName = process.env["CONTACT_FROM_NAME"] ?? `${BRAND_NAME} Website`;
    const debug = process.env["SMTP_DEBUG"] === "true";

    const from = `"${fromName}" <${user}>`;
    const replyTo = `"${data.name}" <${data.email}>`;
    const subject = `New Consultation Request - ${data.name} (${data.city || "Location not specified"})`;
    const startedAt = Date.now();

    const diagnostics: SmtpDiagnostics = {
      host,
      port,
      secure,
      authUser: user,
      authPass: maskSecret(pass),
      from,
      to,
      replyTo,
      subject,
      startedAt: new Date(startedAt).toISOString(),
      durationMs: 0,
      verified: false,
      messageId: null,
      response: null,
      accepted: [],
      rejected: [],
      envelopeFrom: null,
      envelopeTo: [],
      error: null,
    };

    console.log("\n=========== SMTP DELIVERY: START ===========");
    console.log("[SMTP] config:", {
      host,
      port,
      secure,
      authUser: user,
      authPass: diagnostics.authPass,
      to,
      from,
      subject,
      rawProtocolDebug: debug,
    });
    console.log("[SMTP] form payload:", data);

    if (!pass) {
      const detail = errorDetail(
        new Error(
          "Email is not configured. Set the SMTP_PASS environment variable (and SMTP_USER / SMTP_HOST / SMTP_PORT if not using Gmail).",
        ),
      );
      diagnostics.error = detail;
      console.error("[SMTP] aborting - SMTP_PASS is not set");
      console.log("=========== SMTP DELIVERY: FAILED ===========\n");
      return { ok: false, diagnostics };
    }

    try {
      const nodemailer = await import("nodemailer");

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
        connectionTimeout: 15000,
        greetingTimeout: 15000,
        socketTimeout: 20000,
        // `logger: true` prints connection/auth/message events to this terminal.
        // `debug: true` additionally dumps the raw SMTP protocol (includes auth
        // tokens) and is therefore only enabled via SMTP_DEBUG=true.
        logger: true,
        debug,
      });

      console.log("[SMTP] verifying connection and credentials...");
      await transporter.verify();
      diagnostics.verified = true;
      console.log("[SMTP] verify OK - server accepted the credentials");

      console.log("[SMTP] sending message...");
      const info = await transporter.sendMail({
        from,
        to,
        replyTo,
        subject,
        text: buildTextEmail(data),
        html: buildHtmlEmail(data),
      });

      diagnostics.durationMs = Date.now() - startedAt;
      diagnostics.messageId = info.messageId ? String(info.messageId) : null;
      diagnostics.response = info.response ? String(info.response) : null;
      diagnostics.accepted = (info.accepted ?? []).map(String);
      diagnostics.rejected = (info.rejected ?? []).map(String);
      diagnostics.envelopeFrom = info.envelope?.from ? String(info.envelope.from) : null;
      diagnostics.envelopeTo = (info.envelope?.to ?? []).map(String);

      console.log("[SMTP] DELIVERED successfully:");
      console.log(JSON.stringify(diagnostics, null, 2));
      console.log("=========== SMTP DELIVERY: SUCCESS ===========\n");

      transporter.close();
      return { ok: true, diagnostics };
    } catch (error) {
      diagnostics.durationMs = Date.now() - startedAt;
      diagnostics.error = errorDetail(error);

      console.error("[SMTP] DELIVERY FAILED:");
      console.error(JSON.stringify(diagnostics, null, 2));
      console.error("[SMTP] raw error:", error);
      console.log("=========== SMTP DELIVERY: FAILED ===========\n");

      return { ok: false, diagnostics };
    }
  });
