export type SubmitStatus = "idle" | "submitting" | "success" | "error";

export type ApiResponse = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
};

export async function postForm(
  endpoint: string,
  body: FormData | Record<string, unknown>,
): Promise<ApiResponse> {
  try {
    const isFormData = body instanceof FormData;
    const response = await fetch(endpoint, {
      method: "POST",
      body: isFormData ? body : JSON.stringify(body),
      headers: isFormData ? undefined : { "content-type": "application/json" },
    });
    const data = (await response.json().catch(() => ({}))) as ApiResponse;
    if (!response.ok) {
      return {
        ok: false,
        message: data.message ?? "Something went wrong. Please try again.",
        errors: data.errors,
      };
    }
    return { ok: true, message: data.message, errors: data.errors };
  } catch {
    return {
      ok: false,
      message:
        "We could not reach the server. Please check your connection and try again.",
    };
  }
}
