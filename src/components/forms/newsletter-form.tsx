"use client";

import { useId, useState } from "react";
import { postForm, type SubmitStatus } from "@/components/forms/submit";
import { ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function NewsletterForm({
  tone = "dark",
  source = "footer",
}: {
  tone?: "dark" | "light";
  source?: string;
}) {
  const id = useId();
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState<string | undefined>();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("submitting");
    const response = await postForm("/api/newsletter", {
      email: data.get("email"),
      source,
    });
    if (response.ok) {
      setStatus("success");
      setMessage(response.message);
      form.reset();
      return;
    }
    setStatus("error");
    setMessage(response.message);
  }

  if (status === "success") {
    return (
      <p
        role="status"
        className={cn(
          "rounded-xl border px-4 py-3 text-sm",
          tone === "dark"
            ? "border-cream/25 bg-white/5 text-cream"
            : "border-teal/25 bg-teal-soft/50 text-ink",
        )}
      >
        {message ?? "Thank you — you are subscribed to life sciences hiring insights."}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div
        className={cn(
          "flex items-center gap-2 rounded-full border px-2 py-1.5 transition-colors focus-within:border-accent",
          tone === "dark" ? "border-cream/25 bg-white/5" : "border-line bg-white",
        )}
      >
        <label htmlFor={`${id}-newsletter`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-newsletter`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className={cn(
            "min-w-0 flex-1 bg-transparent px-3 py-1.5 text-sm outline-none",
            tone === "dark"
              ? "text-cream placeholder:text-cream/40"
              : "text-ink placeholder:text-muted/60",
          )}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-[#a4643b] disabled:opacity-60"
          aria-label="Subscribe to the newsletter"
        >
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
      {status === "error" && message ? (
        <p role="alert" className="text-xs text-accent">
          {message}
        </p>
      ) : null}
    </form>
  );
}
