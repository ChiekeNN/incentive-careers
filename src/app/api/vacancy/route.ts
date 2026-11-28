import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { vacancies } from "@/db/schema";
import { notifyTeam, sendAutoReply } from "@/lib/email";
import { verifyTurnstile } from "@/lib/turnstile";
import { fieldErrorsFrom, vacancyFormSchema } from "@/lib/validation";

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
  const parsed = vacancyFormSchema.safeParse(payload);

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

  const data = parsed.data;

  try {
    await getDb().insert(vacancies).values({
      company: data.company,
      contactName: data.contactName,
      email: data.email,
      phone: data.phone ?? null,
      jobTitle: data.jobTitle,
      sector: data.sector,
      location: data.location,
      employmentType: data.employmentType,
      details: data.details,
    });
  } catch (error) {
    console.error("[vacancy] insert failed", error);
    return NextResponse.json(
      {
        ok: false,
        message: "We could not save the vacancy. Please try again or call our team.",
      },
      { status: 500 },
    );
  }

  await Promise.allSettled([
    notifyTeam({
      subject: `New vacancy — ${data.jobTitle} at ${data.company}`,
      heading: "New vacancy brief",
      intro: "An employer submitted a vacancy through the website.",
      rows: [
        { label: "Company", value: data.company },
        { label: "Contact", value: `${data.contactName} (${data.email})` },
        { label: "Phone", value: data.phone ?? "Not provided" },
        { label: "Role", value: data.jobTitle },
        { label: "Sector", value: data.sector },
        { label: "Location", value: data.location },
        { label: "Type", value: data.employmentType },
      ],
      body: data.details,
    }),
    sendAutoReply({
      to: data.email,
      subject: "Vacancy received — Incentive Careers",
      heading: "Thank you — we have your vacancy",
      intro:
        "A specialist consultant will review the requirement and reply within one business day to arrange the brief.",
      rows: [
        { label: "Role", value: data.jobTitle },
        { label: "Company", value: data.company },
      ],
    }),
  ]);

  return NextResponse.json({
    ok: true,
    message:
      "Thank you — your vacancy is with our team. A specialist consultant will reply within one business day.",
  });
}
