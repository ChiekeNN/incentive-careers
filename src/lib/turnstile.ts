const VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export type TurnstileResult = {
  ok: boolean;
  skipped: boolean;
  error?: string;
};

export function turnstileEnabled(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
}

export async function verifyTurnstile(
  token: string | undefined,
  remoteIp?: string,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Local development / preview without Cloudflare credentials.
    return { ok: true, skipped: true };
  }
  if (!token) {
    return { ok: false, skipped: false, error: "Spam verification is required" };
  }

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (remoteIp) body.set("remoteip", remoteIp);

    const response = await fetch(VERIFY_URL, {
      method: "POST",
      body,
      headers: { "content-type": "application/x-www-form-urlencoded" },
    });
    const data = (await response.json()) as { success?: boolean };
    if (!data.success) {
      return {
        ok: false,
        skipped: false,
        error: "Spam verification failed. Please try again.",
      };
    }
    return { ok: true, skipped: false };
  } catch (error) {
    console.error("[turnstile] verification error", error);
    return {
      ok: false,
      skipped: false,
      error: "We could not verify your submission. Please try again.",
    };
  }
}
