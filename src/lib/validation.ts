import { z } from "zod";

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_RESUME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
export const ACCEPTED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Please keep this under ${max} characters`)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined));

const email = z
  .string()
  .trim()
  .min(1, "Email address is required")
  .max(200, "Email address is too long")
  .email("Enter a valid email address");

const name = z
  .string()
  .trim()
  .min(2, "Please enter your full name")
  .max(120, "Name is too long");

const phone = z
  .string()
  .trim()
  .max(40, "Phone number is too long")
  .optional()
  .transform((value) => (value && value.length > 0 ? value : undefined));

const turnstileToken = z.string().optional();

export const contactFormSchema = z.object({
  name,
  email,
  phone,
  role: z.enum(["employer", "candidate"], {
    message: "Tell us whether you are an employer or a candidate",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please give us a little more detail (at least 10 characters)")
    .max(4000, "Message is too long"),
  turnstileToken,
});

export const resumeFormSchema = z.object({
  name,
  email,
  phone,
  linkedin: optionalText(300),
  areaOfInterest: z.string().trim().min(1, "Select an area of interest"),
  message: optionalText(4000),
  jobSlug: optionalText(200),
  consent: z.coerce
    .boolean()
    .refine((value) => value, "Please confirm you consent to us storing your details"),
  turnstileToken,
});

export const vacancyFormSchema = z.object({
  company: z.string().trim().min(2, "Company name is required").max(200),
  contactName: name,
  email,
  phone,
  jobTitle: z.string().trim().min(2, "Job title is required").max(200),
  sector: z.string().trim().min(1, "Select a sector"),
  location: z.string().trim().min(2, "Location is required").max(200),
  employmentType: z.string().trim().min(1, "Select an employment type"),
  details: z
    .string()
    .trim()
    .min(20, "Please describe the role in at least 20 characters")
    .max(6000, "Details are too long"),
  turnstileToken,
});

export const newsletterSchema = z.object({
  email,
  source: optionalText(60),
  turnstileToken,
});

export const jobFormSchema = z.object({
  title: z.string().trim().min(3, "Title is required").max(200),
  slug: z
    .string()
    .trim()
    .max(200)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined)),
  location: z.string().trim().min(2, "Location is required").max(200),
  sector: z.string().trim().min(1, "Sector is required"),
  employmentType: z.string().trim().min(1, "Employment type is required"),
  salaryRange: optionalText(120),
  summary: z.string().trim().min(10, "Summary is required").max(600),
  description: z.string().trim().min(20, "Description is required").max(12000),
  responsibilities: z.string().optional(),
  requirements: z.string().optional(),
  published: z.coerce.boolean().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
export type ResumeFormValues = z.infer<typeof resumeFormSchema>;
export type VacancyFormValues = z.infer<typeof vacancyFormSchema>;
export type NewsletterValues = z.infer<typeof newsletterSchema>;
export type JobFormValues = z.infer<typeof jobFormSchema>;

export type FieldErrors = Record<string, string>;

export function fieldErrorsFrom(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export function validateResumeFile(file: File | null): string | undefined {
  if (!file || file.size === 0) {
    return "Please attach your CV (PDF, DOC or DOCX)";
  }
  if (file.size > MAX_RESUME_BYTES) {
    return "Your CV must be 5MB or smaller";
  }
  const lower = file.name.toLowerCase();
  const extensionOk = ACCEPTED_RESUME_EXTENSIONS.some((ext) => lower.endsWith(ext));
  const typeOk = !file.type || ACCEPTED_RESUME_TYPES.includes(file.type);
  if (!extensionOk || !typeOk) {
    return "CV must be a PDF, DOC or DOCX file";
  }
  return undefined;
}

export const formLimits = {
  name: 120,
  email: 200,
  phone: 40,
  message: 4000,
  details: 6000,
};
