import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { contactMessages } from "@/db/schema";
import { notifyTeam, sendAutoReply } from "@/lib/email";
import { verifyTurnstile } from "@/lib/turnstile";
import { contactFormSchema, fieldErrorsFrom } from "@/lib/validation";

export const runtime = "nodejs";

async function readPayload(request: Request): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return (await request.json()) as Record<string, unknown>;
  }
  const formData = await request.formData();
  return Object.fromEntries(formData.entries());
}

export async function POST(request: Request) {
  const payload = await readPayload(request);
  const parsed = contactFormSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors: fieldErrorsFrom(parsed.error),
      },
      { status: 422 },
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const turnstile = await verifyTurnstile(parsed.data.turnstileToken, ip);
  if (!turnstile.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: turnstile.error ?? "Spam verification failed.",
        errors: { turnstile: turnstile.error ?? "Verification failed" },
      },
      { status: 400 },
    );
  }

  const { name, email, phone, role, message } = parsed.data;

  try {
    await getDb().insert(contactMessages).values({
      name,
      email,
      phone: phone ?? null,
      role,
      message,
    });
  } catch (error) {
    console.error("[contact] insert failed", error);
    return NextResponse.json(
      {
        ok: false,
        message: "We could not save your message. Please try again or call us.",
      },
      { status: 500 },
    );
  }

  await Promise.allSettled([
    notifyTeam({
      subject: `New website enquiry — ${name} (${role})`,
      heading: "New website enquiry",
      intro: "A new message was submitted through the Incentive Careers contact form.",
      rows: [
        { label: "Name", value: name },
        { label: "Email", value: email },
        { label: "Phone", value: phone ?? "Not provided" },
        { label: "I am a", value: role },
      ],
      body: message,
    }),
    sendAutoReply({
      to: email,
      subject: "We received your message — Incentive Careers",
      heading: "Thank you for getting in touch",
      intro:
        "Your message has reached our team. A specialist consultant will reply within one business day.",
      rows: [
        { label: "Enquiry", value: role === "employer" ? "Hiring life sciences talent" : "Exploring a career move" },
      ],
    }),
  ]);

  return NextResponse.json({
    ok: true,
    message:
      "Thank you — your message is with our team. A specialist will reply within one business day.",
  });
}
