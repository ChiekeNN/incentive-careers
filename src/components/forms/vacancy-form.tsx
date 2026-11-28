"use client";

import { useId, useState } from "react";
import {
  FormAlert,
  SelectField,
  TextAreaField,
  TextField,
  TurnstileField,
} from "@/components/forms/fields";
import { postForm, type SubmitStatus } from "@/components/forms/submit";
import { buttonClasses } from "@/components/ui";
import { CheckIcon } from "@/components/icons";
import { siteConfig } from "@/content/siteConfig";

export function VacancyForm() {
  const uid = useId();
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState<string | undefined>();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [token, setToken] = useState("");
  const fieldId = (name: string) => `${uid}-${name}`;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("turnstileToken", token);
    setStatus("submitting");
    setErrors({});
    const response = await postForm("/api/vacancy", data);
    if (response.ok) {
      setStatus("success");
      setMessage(response.message);
      form.reset();
      setToken("");
      return;
    }
    setStatus("error");
    setMessage(response.message);
    setErrors(response.errors ?? {});
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-teal/25 bg-white p-8">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-teal-soft text-teal">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-2xl">Vacancy Received</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {message ??
            "Thank you — a specialist consultant will review the requirement and reply within one business day to arrange the brief."}
        </p>
        <a
          href={siteConfig.phone.href}
          className={buttonClasses({ variant: "outline", size: "md", className: "mt-6" })}
        >
          Call {siteConfig.phone.display}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <div className="space-y-5">
        {status === "error" && message ? <FormAlert>{message}</FormAlert> : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Company"
            id={fieldId("company")}
            name="company"
            required
            autoComplete="organization"
            placeholder="Organisation name"
            error={errors.company}
          />
          <TextField
            label="Your name"
            id={fieldId("contactName")}
            name="contactName"
            required
            autoComplete="name"
            placeholder="Hiring manager or HR contact"
            error={errors.contactName}
          />
          <TextField
            label="Email"
            id={fieldId("email")}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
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
            label="Job title"
            id={fieldId("jobTitle")}
            name="jobTitle"
            required
            placeholder="e.g. Director, Regulatory Affairs"
            error={errors.jobTitle}
          />
          <TextField
            label="Location"
            id={fieldId("location")}
            name="location"
            required
            placeholder="City, state or remote"
            error={errors.location}
          />
          <SelectField
            label="Sector"
            id={fieldId("sector")}
            name="sector"
            required
            defaultValue=""
            error={errors.sector}
          >
            <option value="" disabled>
              Select a sector
            </option>
            {siteConfig.sectors.map((sector) => (
              <option key={sector} value={sector}>
                {sector}
              </option>
            ))}
          </SelectField>
          <SelectField
            label="Employment type"
            id={fieldId("employmentType")}
            name="employmentType"
            required
            defaultValue="Full-time"
            error={errors.employmentType}
          >
            {siteConfig.employmentTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </SelectField>
        </div>

        <TextAreaField
          label="Role details"
          id={fieldId("details")}
          name="details"
          required
          rows={6}
          placeholder="Scope, must-have experience, compensation range, timeline and any confidentiality requirements."
          error={errors.details}
        />

        <TurnstileField onVerify={setToken} />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "submitting"}
            className={buttonClasses({ size: "lg", className: "w-full sm:w-auto" })}
          >
            {status === "submitting" ? "Sending…" : "Brief a Vacancy"}
          </button>
          <p className="text-xs text-muted">Response within one business day.</p>
        </div>
      </div>
    </form>
  );
}
