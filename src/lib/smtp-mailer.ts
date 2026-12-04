import nodemailer from "nodemailer";
import { HUE_PIE_CONTACT } from "./contact-config";

export interface EnquiryPayload {
  name: string;
  phone: string;
  email?: string;
  location?: string;
  serviceVertical: string;
  selectedDesigns?: string[];
  preferredVisitDetails?: string;
  requirements?: string;
  sourceWebsite?: string;
}

export interface SmtpResult {
  ok: boolean;
  messageId?: string;
  error?: string;
  code?: "SMTP_NOT_CONFIGURED" | "VALIDATION_ERROR" | "SMTP_ERROR";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getEnvValue(key: string): string | undefined {
  const procEnv = typeof process !== "undefined" ? process.env : undefined;
  const metaEnv =
    typeof import.meta !== "undefined" && (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ? (import.meta as unknown as { env: Record<string, string | undefined> }).env
      : undefined;
  return procEnv?.[key] || metaEnv?.[key];
}

export async function sendEnquiryViaSmtp(payload: EnquiryPayload): Promise<SmtpResult> {
  const name = payload.name?.trim() || "";
  const phone = payload.phone?.trim() || "";
  const email = payload.email?.trim() || "";
  const location = payload.location?.trim() || "";
  const serviceVertical = payload.serviceVertical?.trim() || "General Consultation";
  const requirements = payload.requirements?.trim() || "";
  const preferredVisitDetails = payload.preferredVisitDetails?.trim() || "";
  const selectedDesigns = Array.isArray(payload.selectedDesigns) ? payload.selectedDesigns.filter(Boolean) : [];
  const sourceWebsite = payload.sourceWebsite?.trim() || "Hue & Pie Main Portfolio Website";

  if (!name || !phone) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      error: "Name and phone number are required to submit your enquiry.",
    };
  }

  const smtpHost = getEnvValue("SMTP_HOST") || "smtp.gmail.com";
  const smtpPort = Number(getEnvValue("SMTP_PORT") || "465");
  const smtpSecureEnv = getEnvValue("SMTP_SECURE");
  const smtpSecure = smtpSecureEnv ? smtpSecureEnv === "true" : smtpPort === 465;
  const smtpUser = getEnvValue("SMTP_USER") || HUE_PIE_CONTACT.email;
  const smtpPass = getEnvValue("SMTP_PASS");
  const smtpTo = getEnvValue("SMTP_TO") || HUE_PIE_CONTACT.email;
  const smtpFrom = getEnvValue("SMTP_FROM") || `"Hue & Pie Website" <${smtpUser}>`;

  if (!smtpPass) {
    return {
      ok: false,
      code: "SMTP_NOT_CONFIGURED",
      error:
        "SMTP email credentials (SMTP_PASS) are not yet configured on the server. Please contact us directly on phone/WhatsApp or configure SMTP environment variables.",
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const selectedDesignsHtml =
      selectedDesigns.length > 0
        ? `<tr><td style="padding:10px 14px;font-weight:600;color:#664465;border-bottom:1px solid #E3D9C6;">Selected Designs</td><td style="padding:10px 14px;color:#2B2230;border-bottom:1px solid #E3D9C6;">${selectedDesigns
            .map((d) => escapeHtml(d))
            .join("<br />")}</td></tr>`
        : "";

    const adminHtml = `
      <div style="font-family:'Segoe UI',Roboto,Arial,sans-serif;max-width:640px;margin:0 auto;background:#FFFDE8;border:1px solid #E3D9C6;border-radius:16px;overflow:hidden;">
        <div style="background:#664465;color:#FFFDE8;padding:24px 28px;">
          <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C9A97A;font-weight:700;">New Website Enquiry</div>
          <h1 style="margin:6px 0 0;font-family:Georgia,serif;font-weight:400;font-size:24px;color:#FFFDE8;">Hue &amp; Pie Consultation Request</h1>
        </div>
        <div style="padding:24px 28px;">
          <table style="width:100%;border-collapse:collapse;background:#FFFFFF;border:1px solid #E3D9C6;border-radius:12px;overflow:hidden;font-size:14px;">
            <tr><td style="padding:10px 14px;font-weight:600;color:#664465;border-bottom:1px solid #E3D9C6;width:36%;">Source Website</td><td style="padding:10px 14px;color:#2B2230;border-bottom:1px solid #E3D9C6;">${escapeHtml(sourceWebsite)}</td></tr>
            <tr><td style="padding:10px 14px;font-weight:600;color:#664465;border-bottom:1px solid #E3D9C6;">Service Category</td><td style="padding:10px 14px;color:#2B2230;border-bottom:1px solid #E3D9C6;font-weight:600;">${escapeHtml(serviceVertical)}</td></tr>
            <tr><td style="padding:10px 14px;font-weight:600;color:#664465;border-bottom:1px solid #E3D9C6;">Customer Name</td><td style="padding:10px 14px;color:#2B2230;border-bottom:1px solid #E3D9C6;">${escapeHtml(name)}</td></tr>
            <tr><td style="padding:10px 14px;font-weight:600;color:#664465;border-bottom:1px solid #E3D9C6;">Phone Number</td><td style="padding:10px 14px;color:#2B2230;border-bottom:1px solid #E3D9C6;">${escapeHtml(phone)}</td></tr>
            <tr><td style="padding:10px 14px;font-weight:600;color:#664465;border-bottom:1px solid #E3D9C6;">Email</td><td style="padding:10px 14px;color:#2B2230;border-bottom:1px solid #E3D9C6;">${escapeHtml(email || "Not provided")}</td></tr>
            <tr><td style="padding:10px 14px;font-weight:600;color:#664465;border-bottom:1px solid #E3D9C6;">Project Location</td><td style="padding:10px 14px;color:#2B2230;border-bottom:1px solid #E3D9C6;">${escapeHtml(location || "Not provided")}</td></tr>
            ${selectedDesignsHtml}
            <tr><td style="padding:10px 14px;font-weight:600;color:#664465;border-bottom:1px solid #E3D9C6;">Preferred Site Visit</td><td style="padding:10px 14px;color:#2B2230;border-bottom:1px solid #E3D9C6;">${escapeHtml(preferredVisitDetails || "Flexible")}</td></tr>
            <tr><td style="padding:10px 14px;font-weight:600;color:#664465;">Requirements</td><td style="padding:10px 14px;color:#2B2230;">${escapeHtml(requirements || "No additional notes")}</td></tr>
          </table>
          <p style="margin-top:16px;font-size:12px;color:#6B5F6B;">Submitted on ${escapeHtml(submittedAt)} IST</p>
        </div>
        <div style="background:#F3ECDD;padding:14px 28px;font-size:12px;color:#6B5F6B;border-top:1px solid #E3D9C6;">
          Hue &amp; Pie &bull; ${escapeHtml(HUE_PIE_CONTACT.address)} &bull; ${escapeHtml(HUE_PIE_CONTACT.phoneDisplay)}
        </div>
      </div>
    `;

    const info = await transporter.sendMail({
      from: smtpFrom,
      to: smtpTo,
      replyTo: email || undefined,
      subject: `[Hue & Pie Enquiry] ${serviceVertical} — ${name} (${phone})`,
      html: adminHtml,
      text: [
        `New Hue & Pie Website Enquiry`,
        `Source Website: ${sourceWebsite}`,
        `Service Category: ${serviceVertical}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "Not provided"}`,
        `Location: ${location || "Not provided"}`,
        selectedDesigns.length > 0 ? `Selected Designs: ${selectedDesigns.join(", ")}` : "",
        `Preferred Site Visit: ${preferredVisitDetails || "Flexible"}`,
        `Requirements: ${requirements || "No additional notes"}`,
        `Submitted: ${submittedAt} IST`,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    // Send confirmation receipt if customer provided an email address
    if (email) {
      await transporter
        .sendMail({
          from: smtpFrom,
          to: email,
          subject: `We received your ${serviceVertical} enquiry — Hue & Pie`,
          html: `
            <div style="font-family:'Segoe UI',Roboto,Arial,sans-serif;max-width:600px;margin:0 auto;background:#FFFDE8;border:1px solid #E3D9C6;border-radius:16px;overflow:hidden;">
              <div style="background:#664465;color:#FFFDE8;padding:24px 28px;">
                <h1 style="margin:0;font-family:Georgia,serif;font-weight:400;font-size:24px;">Hue &amp; Pie</h1>
                <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C9A97A;margin-top:4px;">Interiors, Your Way.</div>
              </div>
              <div style="padding:24px 28px;color:#2B2230;font-size:14px;line-height:1.6;">
                <p>Dear ${escapeHtml(name)},</p>
                <p>Thank you for reaching out to <strong>Hue &amp; Pie</strong> regarding <strong>${escapeHtml(serviceVertical)}</strong>.</p>
                <p>Our team has received your enquiry and will connect with you on <strong>${escapeHtml(phone)}</strong> to discuss your requirements and arrange a site visit if needed.</p>
                <div style="margin:20px 0;padding:16px;background:#F3ECDD;border-radius:12px;border:1px solid #E3D9C6;">
                  <div style="font-weight:600;color:#664465;margin-bottom:6px;">Direct Studio Contact</div>
                  <div>Phone / WhatsApp: ${escapeHtml(HUE_PIE_CONTACT.phoneDisplay)}</div>
                  <div>Email: ${escapeHtml(HUE_PIE_CONTACT.email)}</div>
                  <div>Studio: ${escapeHtml(HUE_PIE_CONTACT.address)}</div>
                </div>
                <p style="margin-bottom:0;">Warm regards,<br /><strong>Hue &amp; Pie Team</strong></p>
              </div>
            </div>
          `,
        })
        .catch((err) => {
          console.warn("Customer auto-reply email failed:", err);
        });
    }

    return {
      ok: true,
      messageId: info.messageId,
    };
  } catch (error) {
    console.error("SMTP dispatch error:", error);
    return {
      ok: false,
      code: "SMTP_ERROR",
      error:
        error instanceof Error
          ? error.message
          : "Unable to send email through SMTP server right now.",
    };
  }
}
