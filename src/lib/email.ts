import { Resend } from "resend";
import { siteConfig } from "@/content/siteConfig";

type SendEmailInput = {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
};

export type SendEmailResult = {
  delivered: boolean;
  skipped: boolean;
  error?: string;
};

const fromAddress =
  process.env.EMAIL_FROM ?? "Incentive Careers <onboarding@resend.dev>";
const teamAddress = process.env.TEAM_NOTIFICATION_EMAIL ?? siteConfig.email;
const replyAddress = process.env.EMAIL_REPLY_TO ?? siteConfig.email;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function emailLayout(options: {
  heading: string;
  intro: string;
  rows?: Array<{ label: string; value: string }>;
  body?: string;
}): string {
  const rows = (options.rows ?? [])
    .filter((row) => row.value && row.value.trim().length > 0)
    .map(
      (row) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#55666e;font-size:13px;vertical-align:top;">${escapeHtml(
          row.label,
        )}</td><td style="padding:6px 0;color:#08212f;font-size:14px;">${escapeHtml(
          row.value,
        )}</td></tr>`,
    )
    .join("");

  return `<div style="font-family:Helvetica,Arial,sans-serif;background:#f8f5ef;padding:32px;">
    <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #ddd5c6;border-radius:16px;padding:32px;">
      <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#10565c;">Incentive Careers</p>
      <h1 style="margin:0 0 16px;font-size:24px;line-height:1.25;color:#08212f;font-family:Georgia,serif;font-weight:500;">${escapeHtml(
        options.heading,
      )}</h1>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#3d4c55;">${escapeHtml(
        options.intro,
      )}</p>
      ${rows ? `<table style="width:100%;border-collapse:collapse;margin-bottom:20px;">${rows}</table>` : ""}
      ${
        options.body
          ? `<div style="border-left:3px solid #b9764a;padding-left:16px;font-size:14px;line-height:1.6;color:#3d4c55;white-space:pre-wrap;">${escapeHtml(
              options.body,
            )}</div>`
          : ""
      }
      <p style="margin:28px 0 0;font-size:12px;line-height:1.6;color:#55666e;">${escapeHtml(
        siteConfig.address.full,
      )} · ${escapeHtml(siteConfig.phone.display)} · ${escapeHtml(siteConfig.email)}</p>
    </div>
  </div>`;
}

export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.info("[email] RESEND_API_KEY not configured — email skipped", {
      to: input.to,
      subject: input.subject,
    });
    return { delivered: false, skipped: true };
  }

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from: fromAddress,
      to: input.to,
      subject: input.subject,
      html: input.html,
      replyTo: input.replyTo ?? replyAddress,
    });
    if (result.error) {
      console.error("[email] Resend error", result.error);
      return { delivered: false, skipped: false, error: result.error.message };
    }
    return { delivered: true, skipped: false };
  } catch (error) {
    console.error("[email] Unexpected failure", error);
    return {
      delivered: false,
      skipped: false,
      error: error instanceof Error ? error.message : "Unknown email error",
    };
  }
}

export async function notifyTeam(input: {
  subject: string;
  heading: string;
  intro: string;
  rows?: Array<{ label: string; value: string }>;
  body?: string;
}): Promise<SendEmailResult> {
  return sendEmail({
    to: teamAddress,
    subject: input.subject,
    html: emailLayout(input),
  });
}

export async function sendAutoReply(input: {
  to: string;
  subject: string;
  heading: string;
  intro: string;
  rows?: Array<{ label: string; value: string }>;
  body?: string;
}): Promise<SendEmailResult> {
  return sendEmail({
    to: input.to,
    subject: input.subject,
    html: emailLayout(input),
  });
}
