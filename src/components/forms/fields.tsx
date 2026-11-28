"use client";

import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { fieldErrorClasses as errorClasses, inputClasses } from "@/lib/styles";

export function FieldShell({
  label,
  htmlFor,
  required,
  error,
  hint,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
        {label}
        {required ? (
          <span aria-hidden className="ml-1 text-accent">
            *
          </span>
        ) : (
          <span className="ml-1 font-normal normal-case tracking-normal text-muted/70">
            (optional)
          </span>
        )}
      </label>
      {children}
      {hint && !error ? <p className="text-xs text-muted">{hint}</p> : null}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-xs font-medium text-[#9a4a24]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type CommonProps = {
  label: string;
  id: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
};

export function TextField({
  label,
  id,
  error,
  hint,
  required,
  className,
  ...props
}: CommonProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell label={label} htmlFor={id} required={required} error={error} hint={hint} className={className}>
      <input
        id={id}
        name={props.name ?? id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(inputClasses, error && errorClasses)}
        {...props}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  id,
  error,
  hint,
  required,
  className,
  rows = 5,
  ...props
}: CommonProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell label={label} htmlFor={id} required={required} error={error} hint={hint} className={className}>
      <textarea
        id={id}
        name={props.name ?? id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(inputClasses, "resize-y", error && errorClasses)}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  id,
  error,
  hint,
  required,
  className,
  children,
  ...props
}: CommonProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FieldShell label={label} htmlFor={id} required={required} error={error} hint={hint} className={className}>
      <select
        id={id}
        name={props.name ?? id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(inputClasses, "appearance-none bg-[right_1rem_center] pr-10", error && errorClasses)}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}

export function CheckboxField({
  id,
  label,
  error,
  required,
  name,
  defaultChecked,
}: {
  id: string;
  label: ReactNode;
  error?: string;
  required?: boolean;
  name?: string;
  defaultChecked?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id={id}
          name={name ?? id}
          defaultChecked={defaultChecked}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 h-4.5 w-4.5 shrink-0 rounded border-line text-teal accent-[#10565c]"
        />
        <label htmlFor={id} className="text-[13px] leading-relaxed text-muted">
          {label}
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-xs font-medium text-[#9a4a24]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function FormAlert({
  tone = "error",
  children,
}: {
  tone?: "error" | "success" | "info";
  children: ReactNode;
}) {
  const tones = {
    error: "border-accent/40 bg-accent-soft/60 text-[#7c3d1d]",
    success: "border-teal/30 bg-teal-soft/60 text-[#0d4348]",
    info: "border-line bg-white text-muted",
  } as const;

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("rounded-xl border px-4 py-3 text-sm", tones[tone])}
    >
      {children}
    </div>
  );
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
        },
      ) => string;
    };
  }
}

export function TurnstileField({
  onVerify,
}: {
  onVerify: (token: string) => void;
}) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const containerRef = useRef<HTMLDivElement>(null);
  const callbackRef = useRef(onVerify);

  useEffect(() => {
    callbackRef.current = onVerify;
  }, [onVerify]);

  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;

    const render = () => {
      if (cancelled || !containerRef.current || !window.turnstile) return;
      if (containerRef.current.childElementCount > 0) return;
      window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: "light",
        callback: (token) => callbackRef.current(token),
        "expired-callback": () => callbackRef.current(""),
      });
    };

    const existing = document.querySelector<HTMLScriptElement>("script[data-ic-turnstile]");
    if (window.turnstile) {
      render();
    } else if (existing) {
      existing.addEventListener("load", render);
    } else {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset.icTurnstile = "true";
      script.addEventListener("load", render);
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
      existing?.removeEventListener("load", render);
    };
  }, [siteKey]);

  if (!siteKey) {
    return (
      <p className="rounded-xl border border-dashed border-line bg-white/60 px-4 py-3 text-xs text-muted">
        Spam protection is enabled in production via Cloudflare Turnstile.
      </p>
    );
  }

  return (
    <div>
      <div ref={containerRef} />
      <p className="mt-2 text-[11px] text-muted">
        Protected by Cloudflare Turnstile. Privacy-friendly spam verification.
      </p>
    </div>
  );
}

export { inputClasses };
