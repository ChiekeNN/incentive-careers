import Link from "next/link";
import { notFound } from "next/navigation";
import { JobForm } from "@/components/admin/job-form";
import { updateJobAction } from "@/app/admin/(dash)/jobs/actions";
import { getJobById } from "@/lib/jobs";

export const dynamic = "force-dynamic";

export default async function EditJobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  const job = await getJobById(numericId);
  if (!job) notFound();

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-line bg-white p-6">
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <Link href="/admin/jobs" className="hover:text-ink">
            Jobs
          </Link>{" "}
          / <span className="text-ink">Edit</span>
        </nav>
        <h1 className="mt-3 text-2xl">Edit job</h1>
        <p className="mt-1 text-sm text-muted">{job.title}</p>
      </div>
      <JobForm
        action={updateJobAction}
        submitLabel="Save changes"
        defaults={{
          id: job.id,
          title: job.title,
          slug: job.slug,
          location: job.location,
          sector: job.sector,
          employmentType: job.employmentType,
          salaryRange: job.salaryRange,
          summary: job.summary,
          description: job.description,
          responsibilities: job.responsibilities,
          requirements: job.requirements,
          published: job.published,
        }}
      />
    </div>
  );
}
