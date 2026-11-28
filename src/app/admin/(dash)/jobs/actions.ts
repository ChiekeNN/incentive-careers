"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { jobs } from "@/db/schema";
import { requireStaff } from "@/lib/auth";
import type { JobFormState } from "@/lib/job-form-types";
import { fieldErrorsFrom, jobFormSchema } from "@/lib/validation";
import { linesToArray, slugify } from "@/lib/utils";

function parseJobForm(formData: FormData) {
  return jobFormSchema.safeParse({
    title: String(formData.get("title") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    location: String(formData.get("location") ?? ""),
    sector: String(formData.get("sector") ?? ""),
    employmentType: String(formData.get("employmentType") ?? ""),
    salaryRange: String(formData.get("salaryRange") ?? ""),
    summary: String(formData.get("summary") ?? ""),
    description: String(formData.get("description") ?? ""),
    responsibilities: String(formData.get("responsibilities") ?? ""),
    requirements: String(formData.get("requirements") ?? ""),
    published: formData.get("published") === "on",
  });
}

function refreshJobSurfaces() {
  ["/", "/jobs", "/candidates", "/sitemap.xml", "/admin/jobs", "/admin/dashboard"].forEach(
    (path) => revalidatePath(path),
  );
}

export async function createJobAction(
  _previous: JobFormState,
  formData: FormData,
): Promise<JobFormState> {
  await requireStaff();
  const parsed = parseJobForm(formData);
  if (!parsed.success) {
    return {
      errors: fieldErrorsFrom(parsed.error),
      message: "Please check the highlighted fields.",
    };
  }

  const slug = slugify(parsed.data.slug ?? parsed.data.title);
  if (!slug) {
    return { errors: { slug: "Enter a slug using letters and numbers" }, message: "Invalid slug." };
  }

  const existing = await getDb().select({ id: jobs.id }).from(jobs).where(eq(jobs.slug, slug)).limit(1);
  if (existing.length > 0) {
    return { errors: { slug: "That slug is already in use" }, message: "Choose another slug." };
  }

  try {
    await getDb().insert(jobs).values({
      slug,
      title: parsed.data.title,
      location: parsed.data.location,
      sector: parsed.data.sector,
      employmentType: parsed.data.employmentType,
      salaryRange: parsed.data.salaryRange ?? null,
      summary: parsed.data.summary,
      description: parsed.data.description,
      responsibilities: linesToArray(parsed.data.responsibilities),
      requirements: linesToArray(parsed.data.requirements),
      published: parsed.data.published ?? false,
    });
  } catch (error) {
    console.error("[admin] create job failed", error);
    return { errors: {}, message: "Could not save the job. Please try again." };
  }

  refreshJobSurfaces();
  redirect("/admin/jobs?created=1");
}

export async function updateJobAction(
  _previous: JobFormState,
  formData: FormData,
): Promise<JobFormState> {
  await requireStaff();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { errors: {}, message: "Invalid job id." };
  }

  const parsed = parseJobForm(formData);
  if (!parsed.success) {
    return {
      errors: fieldErrorsFrom(parsed.error),
      message: "Please check the highlighted fields.",
    };
  }

  const slug = slugify(parsed.data.slug ?? parsed.data.title);
  if (!slug) {
    return { errors: { slug: "Enter a slug using letters and numbers" }, message: "Invalid slug." };
  }

  const conflict = await getDb()
    .select({ id: jobs.id })
    .from(jobs)
    .where(and(eq(jobs.slug, slug), ne(jobs.id, id)))
    .limit(1);
  if (conflict.length > 0) {
    return { errors: { slug: "That slug is already in use" }, message: "Choose another slug." };
  }

  try {
    await getDb()
      .update(jobs)
      .set({
        slug,
        title: parsed.data.title,
        location: parsed.data.location,
        sector: parsed.data.sector,
        employmentType: parsed.data.employmentType,
        salaryRange: parsed.data.salaryRange ?? null,
        summary: parsed.data.summary,
        description: parsed.data.description,
        responsibilities: linesToArray(parsed.data.responsibilities),
        requirements: linesToArray(parsed.data.requirements),
        published: parsed.data.published ?? false,
        updatedAt: new Date(),
      })
      .where(eq(jobs.id, id));
  } catch (error) {
    console.error("[admin] update job failed", error);
    return { errors: {}, message: "Could not update the job. Please try again." };
  }

  refreshJobSurfaces();
  redirect("/admin/jobs?updated=1");
}

export async function togglePublishAction(formData: FormData): Promise<void> {
  await requireStaff();
  const id = Number(formData.get("id"));
  const nextPublished = formData.get("published") === "true";
  if (!Number.isInteger(id) || id <= 0) redirect("/admin/jobs");

  await getDb()
    .update(jobs)
    .set({ published: !nextPublished, updatedAt: new Date() })
    .where(eq(jobs.id, id));

  refreshJobSurfaces();
  redirect("/admin/jobs?updated=1");
}

export async function deleteJobAction(formData: FormData): Promise<void> {
  await requireStaff();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) redirect("/admin/jobs");

  await getDb().delete(jobs).where(eq(jobs.id, id));
  refreshJobSurfaces();
  redirect("/admin/jobs?deleted=1");
}
