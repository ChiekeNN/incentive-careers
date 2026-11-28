import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { resumes } from "@/db/schema";
import { notifyTeam, sendAutoReply } from "@/lib/email";
import { verifyTurnstile } from "@/lib/turnstile";
import {
  fieldErrorsFrom,
  resumeFormSchema,
  validateResumeFile,
} from "@/lib/validation";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid submission." },
      { status: 400 },
    );
  }

  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    linkedin: String(formData.get("linkedin") ?? ""),
    areaOfInterest: String(formData.get("areaOfInterest") ?? ""),
    message: String(formData.get("message") ?? ""),
    jobSlug: String(formData.get("jobSlug") ?? ""),
    consent: String(formData.get("consent") ?? ""),
    turnstileToken: String(formData.get("turnstileToken") ?? ""),
  };

  const parsed = resumeFormSchema.safeParse(raw);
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

  const fileEntry = formData.get("resume");
  const file = fileEntry instanceof File ? fileEntry : null;
  const fileError = validateResumeFile(file);
  if (fileError || !file) {
    return NextResponse.json(
      {
        ok: false,
        message: fileError ?? "Please attach your CV.",
        errors: { resume: fileError ?? "Please attach your CV." },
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

  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    await getDb().insert(resumes).values({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone ?? null,
      linkedin: parsed.data.linkedin ?? null,
      areaOfInterest: parsed.data.areaOfInterest,
      message: parsed.data.message ?? null,
      jobSlug: parsed.data.jobSlug ?? null,
      fileName: file.name,
      fileType: file.type || "application/octet-stream",
      fileSize: buffer.byteLength,
      fileData: buffer.toString("base64"),
    });
  } catch (error) {
    console.error("[resume] insert failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not store your CV. Please try again, or email it to info@incentivecareers.com.",
      },
      { status: 500 },
    );
  }

  await Promise.allSettled([
    notifyTeam({
      subject: `New resume — ${parsed.data.name} (${parsed.data.areaOfInterest})`,
      heading: "New candidate resume",
      intro: "A candidate submitted a CV through the website.",
      rows: [
        { label: "Name", value: parsed.data.name },
        { label: "Email", value: parsed.data.email },
        { label: "Phone", value: parsed.data.phone ?? "Not provided" },
        { label: "LinkedIn", value: parsed.data.linkedin ?? "Not provided" },
        { label: "Area of interest", value: parsed.data.areaOfInterest },
        { label: "Applying for", value: parsed.data.jobSlug ?? "General registration" },
        { label: "CV", value: `${file.name} (${Math.round(buffer.byteLength / 1024)} KB)` },
      ],
      body: parsed.data.message,
    }),
    sendAutoReply({
      to: parsed.data.email,
      subject: "Your CV is with Incentive Careers",
      heading: "Thank you — a specialist will be in touch",
      intro:
        "We have received your CV and registered your interest. A specialist consultant will be in touch within one business day. Your details remain confidential and are never shared with a client without your permission.",
      rows: [
        { label: "Area of interest", value: parsed.data.areaOfInterest },
      ],
    }),
  ]);

  return NextResponse.json({
    ok: true,
    message:
      "Thank you — your CV is with our team. A specialist will be in touch within one business day.",
  });
}
