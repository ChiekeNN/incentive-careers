"use client";

import { useActionState } from "react";
import {
  CheckboxField,
  FormAlert,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/forms/fields";
import { buttonClasses } from "@/components/ui";
import type { JobFormDefaults, JobFormState } from "@/lib/job-form-types";
import { siteConfig } from "@/content/siteConfig";

export function JobForm({
  action,
  defaults,
  submitLabel,
}: {
  action: (state: JobFormState, formData: FormData) => Promise<JobFormState>;
  defaults?: JobFormDefaults;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, { errors: {} });

  return (
    <form action={formAction} noValidate className="space-y-5 rounded-2xl border border-line bg-white p-6 sm:p-8">
      {defaults?.id ? <input type="hidden" name="id" value={defaults.id} /> : null}

      {state.message ? <FormAlert>{state.message}</FormAlert> : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Job title"
          id="job-title"
          name="title"
          required
          defaultValue={defaults?.title ?? ""}
          error={state.errors.title}
          placeholder="e.g. Director, Regulatory Affairs"
          className="sm:col-span-2"
        />
        <TextField
          label="Slug"
          id="job-slug"
          name="slug"
          defaultValue={defaults?.slug ?? ""}
          error={state.errors.slug}
          hint="Leave blank to generate from the title."
          placeholder="director-regulatory-affairs"
        />
        <TextField
          label="Salary range"
          id="job-salary"
          name="salaryRange"
          defaultValue={defaults?.salaryRange ?? ""}
          error={state.errors.salaryRange}
          placeholder="$150,000 – $175,000"
        />
        <TextField
          label="Location"
          id="job-location"
          name="location"
          required
          defaultValue={defaults?.location ?? ""}
          error={state.errors.location}
          placeholder="San Francisco, CA"
        />
        <SelectField
          label="Sector"
          id="job-sector"
          name="sector"
          required
          defaultValue={defaults?.sector ?? ""}
          error={state.errors.sector}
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
          id="job-type"
          name="employmentType"
          required
          defaultValue={defaults?.employmentType ?? "Full-time"}
          error={state.errors.employmentType}
        >
          {siteConfig.employmentTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </SelectField>
      </div>

      <TextAreaField
        label="Summary"
        id="job-summary"
        name="summary"
        required
        rows={3}
        defaultValue={defaults?.summary ?? ""}
        error={state.errors.summary}
        hint="One or two sentences shown on job cards and in search results."
      />

      <TextAreaField
        label="Description"
        id="job-description"
        name="description"
        required
        rows={10}
        defaultValue={defaults?.description ?? ""}
        error={state.errors.description}
        hint="Separate paragraphs with a blank line."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextAreaField
          label="Responsibilities"
          id="job-responsibilities"
          name="responsibilities"
          rows={7}
          defaultValue={(defaults?.responsibilities ?? []).join("\n")}
          error={state.errors.responsibilities}
          hint="One per line."
        />
        <TextAreaField
          label="Requirements"
          id="job-requirements"
          name="requirements"
          rows={7}
          defaultValue={(defaults?.requirements ?? []).join("\n")}
          error={state.errors.requirements}
          hint="One per line."
        />
      </div>

      <CheckboxField
        id="job-published"
        name="published"
        defaultChecked={defaults?.published ?? true}
        label="Published — visible on the website and in the sitemap"
        error={state.errors.published}
      />

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <button type="submit" disabled={pending} className={buttonClasses({ size: "lg" })}>
          {pending ? "Saving…" : submitLabel}
        </button>
        <a
          href="/admin/jobs"
          className="text-xs font-medium text-muted underline underline-offset-4 hover:text-ink"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}
