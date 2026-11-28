import Link from "next/link";
import { JobForm } from "@/components/admin/job-form";
import { createJobAction } from "@/app/admin/(dash)/jobs/actions";

export const dynamic = "force-dynamic";

export default function NewJobPage() {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-line bg-white p-6">
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <Link href="/admin/jobs" className="hover:text-ink">
            Jobs
          </Link>{" "}
          / <span className="text-ink">New</span>
        </nav>
        <h1 className="mt-3 text-2xl">Create a job</h1>
        <p className="mt-1 text-sm text-muted">
          Publish straight away, or save as a draft and publish when ready.
        </p>
      </div>
      <JobForm action={createJobAction} submitLabel="Create job" />
    </div>
  );
}
