"use client";

import { useId, useState } from "react";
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
import { CheckIcon } from "@/components/icons";
import { siteConfig } from "@/content/siteConfig";
import { cn } from "@/lib/utils";

export function ContactForm({
  defaultRole = "employer",
  className,
}: {
  defaultRole?: "employer" | "candidate";
  className?: string;
}) {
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
    setMessage(undefined);

    const response = await postForm("/api/contact", data);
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
      <div className={cn("rounded-2xl border border-teal/25 bg-white p-8", className)}>
        <span className="grid h-12 w-12 place-items-center rounded-full bg-teal-soft text-teal">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-2xl">Message Received</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {message ??
            "Thank you for getting in touch. A member of our team will reply within one business day."}
        </p>
        <dl className="mt-6 space-y-2 border-t border-line pt-5 text-sm text-muted">
          <div className="flex flex-wrap gap-x-2">
            <dt className="font-medium text-ink">Prefer to talk?</dt>
            <dd>
              <a href={siteConfig.phone.href} className="text-teal underline underline-offset-4">
                {siteConfig.phone.display}
              </a>
            </dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={buttonClasses({ variant: "outline", size: "md", className: "mt-6" })}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={cn("rounded-2xl border border-line bg-white p-6 sm:p-8", className)}>
      <div className="space-y-5">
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
            placeholder="jane@company.com"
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
          <SelectField
            label="I am a"
            id={fieldId("role")}
            name="role"
            required
            defaultValue={defaultRole}
            error={errors.role}
          >
            <option value="employer">Employer — I want to hire</option>
            <option value="candidate">Candidate — I am exploring roles</option>
          </SelectField>
        </div>

        <TextAreaField
          label="How can we help?"
          id={fieldId("message")}
          name="message"
          required
          rows={6}
          placeholder="Tell us about the role, the team and the timeline — or the next step you are looking for."
          error={errors.message}
        />

        <CheckboxField
          id={fieldId("response")}
          label={`I understand ${siteConfig.name} will reply to my enquiry within one business day.`}
          error={errors.response}
        />

        <TurnstileField onVerify={setToken} />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "submitting"}
            className={buttonClasses({ size: "lg", className: "w-full sm:w-auto" })}
          >
            {status === "submitting" ? "Sending…" : "Send Message"}
          </button>
          <p className="text-xs leading-relaxed text-muted">
            {siteConfig.responsePromise} No spam, no lists you did not ask for.
          </p>
        </div>
      </div>
    </form>
  );
}
