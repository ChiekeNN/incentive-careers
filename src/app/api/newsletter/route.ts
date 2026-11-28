import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { subscribers } from "@/db/schema";
import { verifyTurnstile } from "@/lib/turnstile";
import { fieldErrorsFrom, newsletterSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  const contentType = request.headers.get("content-type") ?? "";
  try {
    payload = contentType.includes("application/json")
      ? ((await request.json()) as Record<string, unknown>)
      : Object.fromEntries((await request.formData()).entries());
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid submission." }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please enter a valid email address.",
        errors: fieldErrorsFrom(parsed.error),
      },
      { status: 422 },
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const turnstile = await verifyTurnstile(parsed.data.turnstileToken, ip);
  if (!turnstile.ok) {
    return NextResponse.json(
      { ok: false, message: turnstile.error ?? "Spam verification failed." },
      { status: 400 },
    );
  }

  try {
    await getDb()
      .insert(subscribers)
      .values({
        email: parsed.data.email.toLowerCase(),
        source: parsed.data.source ?? "footer",
      })
      .onConflictDoNothing();
  } catch (error) {
    console.error("[newsletter] insert failed", error);
    return NextResponse.json(
      { ok: false, message: "We could not add you to the list. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thank you — life sciences hiring insights are on the way.",
  });
}
