"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckboxField,
  FormAlert,
  SelectField,
  TextAreaField,
  TextField,
  TurnstileField,
} from "@/components/forms/fields";
import { postForm, type SubmitStatus } from "@/components/forms/submit";
import { buttonClasses } from "@/components/ui";
import { CheckIcon, CloseIcon, UploadIcon } from "@/components/icons";
import { candidateAreasOfInterest } from "@/content/candidates";
import { siteConfig } from "@/content/siteConfig";
import { cn } from "@/lib/utils";
import {
  ACCEPTED_RESUME_EXTENSIONS,
  MAX_RESUME_BYTES,
} from "@/lib/validation";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ResumeForm({
  jobSlug,
  jobTitle,
  className,
}: {
  jobSlug?: string;
  jobTitle?: string;
  className?: string;
}) {
  const uid = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState<string | undefined>();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [token, setToken] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | undefined>();
  const [dragging, setDragging] = useState(false);

  const fieldId = (name: string) => `${uid}-${name}`;

  function validateFile(candidate: File | null): boolean {
    if (!candidate) {
      setFileError("Please attach your CV (PDF, DOC or DOCX)");
      return false;
    }
    const lower = candidate.name.toLowerCase();
    const extensionOk = ACCEPTED_RESUME_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!extensionOk) {
      setFileError("CV must be a PDF, DOC or DOCX file");
      return false;
    }
    if (candidate.size > MAX_RESUME_BYTES) {
      setFileError("Your CV must be 5MB or smaller");
      return false;
    }
    setFileError(undefined);
    return true;
  }

  function handleFiles(files: FileList | null) {
    const candidate = files?.[0] ?? null;
    if (candidate && validateFile(candidate)) setFile(candidate);
    else if (!candidate) setFile(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validateFile(file)) return;

    const data = new FormData(form);
    data.set("turnstileToken", token);
    if (file) data.set("resume", file);
    if (jobSlug) data.set("jobSlug", jobSlug);
    data.set("consent", form.querySelector<HTMLInputElement>('input[type="checkbox"][name$="consent"]')?.checked ? "true" : "");

    setStatus("submitting");
    setErrors({});
    setMessage(undefined);

    const response = await postForm("/api/resume", data);
    if (response.ok) {
      setStatus("success");
      setMessage(response.message);
      setFile(null);
      setToken("");
      return;
    }
    setStatus("error");
    setMessage(response.message);
    setErrors(response.errors ?? {});
  }

  if (status === "success") {
    return (
      <div
        id="resume-form"
        className={cn(
          "rounded-2xl border border-teal/25 bg-white p-8 shadow-card",
          className,
        )}
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-teal-soft text-teal">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-2xl">Thank you — your CV is with our team</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {message ??
            "A specialist will be in touch within one business day. If your experience matches a live brief, we will contact you directly and confidentially."}
        </p>
        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted">
            Questions in the meantime? Call{" "}
            <a href={siteConfig.phone.href} className="text-teal underline underline-offset-4">
              {siteConfig.phone.display}
            </a>
          </p>
          <Link href="/candidates#live-jobs" className={buttonClasses({ variant: "outline", size: "sm" })}>
            Browse live jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      id="resume-form"
      onSubmit={handleSubmit}
      noValidate
      className={cn("rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8", className)}
    >
      <div className="space-y-5">
        {jobTitle ? (
          <div className="rounded-xl border border-teal/20 bg-teal-soft/40 px-4 py-3 text-sm text-ink">
            <span className="font-medium">Applying for:</span> {jobTitle}
          </div>
        ) : null}

        {status === "error" && message ? <FormAlert>{message}</FormAlert> : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Full name"
            id={fieldId("name")}
            name="name"
            required
            autoComplete="name"
            placeholder="Jane Doe"
            error={errors.name}
          />
          <TextField
            label="Email"
            id={fieldId("email")}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@email.com"
            error={errors.email}
          />
          <TextField
            label="Phone"
            id={fieldId("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(415) 000-0000"
            error={errors.phone}
          />
          <TextField
            label="LinkedIn URL"
            id={fieldId("linkedin")}
            name="linkedin"
            type="url"
            placeholder="https://linkedin.com/in/…"
            error={errors.linkedin}
          />
          <SelectField
            label="Area of interest"
            id={fieldId("areaOfInterest")}
            name="areaOfInterest"
            required
            defaultValue=""
            error={errors.areaOfInterest}
            className="sm:col-span-2"
          >
            <option value="" disabled>
              Select your specialism
            </option>
            {candidateAreasOfInterest.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </SelectField>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
            Your CV
            <span aria-hidden className="ml-1 text-accent">
              *
            </span>
          </span>
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              handleFiles(event.dataTransfer.files);
            }}
            className={cn(
              "rounded-xl border border-dashed px-5 py-6 text-center transition-colors",
              dragging ? "border-teal bg-teal-soft/40" : "border-line bg-cream/60",
              fileError ? "border-accent/70 bg-accent-soft/30" : "",
            )}
          >
            <input
              ref={inputRef}
              id={fieldId("resume")}
              name="resume"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="sr-only"
              aria-describedby={`${fieldId("resume")}-hint`}
              aria-invalid={fileError ? true : undefined}
              onChange={(event) => handleFiles(event.target.files)}
            />
            {file ? (
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-ink">
                <CheckIcon className="h-4 w-4 text-teal" />
                <span className="font-medium">{file.name}</span>
                <span className="text-muted">({formatBytes(file.size)})</span>
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    if (inputRef.current) inputRef.current.value = "";
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-xs text-muted hover:border-ink hover:text-ink"
                >
                  <CloseIcon className="h-3 w-3" /> Remove
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <UploadIcon className="h-6 w-6 text-teal" />
                <p className="text-sm text-ink">
                  Drag and drop your CV, or{" "}
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="font-medium text-teal underline underline-offset-4"
                  >
                    browse files
                  </button>
                </p>
                <p id={`${fieldId("resume")}-hint`} className="text-xs text-muted">
                  PDF, DOC or DOCX · maximum 5MB
                </p>
              </div>
            )}
          </div>
          {fileError ? (
            <p className="text-xs font-medium text-[#9a4a24]">{fileError}</p>
          ) : null}
        </div>

        <TextAreaField
          label="Anything else we should know?"
          id={fieldId("message")}
          name="message"
          rows={4}
          placeholder="Current role, notice period, location preferences or the kind of move you are looking for."
          error={errors.message}
        />

        <CheckboxField
          id={`${uid}-consent`}
          label={
            <>
              I consent to {siteConfig.name} storing my details and CV for recruitment
              purposes, in line with the{" "}
              <Link href="/contact" className="text-teal underline underline-offset-4">
                privacy statement
              </Link>
              . My details will not be shared with a client without my permission.
            </>
          }
          error={errors.consent}
        />

        <TurnstileField onVerify={setToken} />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "submitting"}
            className={buttonClasses({ size: "lg", className: "w-full sm:w-auto" })}
          >
            {status === "submitting" ? "Uploading…" : "Submit Resume"}
          </button>
          <p className="text-xs leading-relaxed text-muted">
            Confidential by default. We reply within one business day.
          </p>
        </div>
      </div>
    </form>
  );
}
