import Link from "next/link";
import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { jobs } from "@/db/schema";
import { buttonClasses } from "@/components/ui";
import { deleteJobAction, togglePublishAction } from "@/app/admin/(dash)/jobs/actions";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminJobsPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; updated?: string; deleted?: string }>;
}) {
  const params = await searchParams;
  const rows = await getDb().select().from(jobs).orderBy(desc(jobs.createdAt));

  const banner = params.created
    ? "Job created successfully."
    : params.updated
      ? "Job updated successfully."
      : params.deleted
        ? "Job deleted."
        : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl">Jobs</h1>
          <p className="mt-1 text-sm text-muted">
            {rows.length} {rows.length === 1 ? "role" : "roles"} in the database.
          </p>
        </div>
        <Link href="/admin/jobs/new" className={buttonClasses({ size: "md" })}>
          + New job
        </Link>
      </div>

      {banner ? (
        <p
          role="status"
          className="rounded-xl border border-teal/30 bg-teal-soft/50 px-4 py-3 text-sm text-[#0d4348]"
        >
          {banner}
        </p>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <caption className="sr-only">Jobs in the database</caption>
            <thead className="bg-cream text-[10px] uppercase tracking-[0.14em] text-muted">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Role</th>
                <th scope="col" className="px-5 py-3 font-semibold">Sector</th>
                <th scope="col" className="px-5 py-3 font-semibold">Location</th>
                <th scope="col" className="px-5 py-3 font-semibold">Status</th>
                <th scope="col" className="px-5 py-3 font-semibold">Updated</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-sm text-muted">
                    No jobs yet. Create one to get started.
                  </td>
                </tr>
              ) : (
                rows.map((job) => (
                  <tr key={job.id} className="align-top">
                    <td className="px-5 py-4">
                      <p className="font-medium text-ink">{job.title}</p>
                      <p className="mt-0.5 text-xs text-muted">/jobs/{job.slug}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-muted">{job.sector}</td>
                    <td className="px-5 py-4 text-xs text-muted">{job.location}</td>
                    <td className="px-5 py-4">
                      <span
                        className={
                          job.published
                            ? "rounded-full bg-teal-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-teal"
                            : "rounded-full bg-sand px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted"
                        }
                      >
                        {job.published ? "Live" : "Draft"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-muted">{formatDate(job.updatedAt)}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <Link
                          href={`/jobs/${job.slug}`}
                          className="rounded-full border border-line px-3 py-1.5 text-[11px] text-muted transition-colors hover:border-ink hover:text-ink"
                        >
                          View
                        </Link>
                        <Link
                          href={`/admin/jobs/${job.id}/edit`}
                          className="rounded-full border border-line px-3 py-1.5 text-[11px] text-ink transition-colors hover:border-ink hover:bg-cream"
                        >
                          Edit
                        </Link>
                        <form action={togglePublishAction}>
                          <input type="hidden" name="id" value={job.id} />
                          <input type="hidden" name="published" value={String(job.published)} />
                          <button
                            type="submit"
                            className="rounded-full border border-line px-3 py-1.5 text-[11px] text-ink transition-colors hover:border-teal hover:text-teal"
                          >
                            {job.published ? "Unpublish" : "Publish"}
                          </button>
                        </form>
                        <form action={deleteJobAction}>
                          <input type="hidden" name="id" value={job.id} />
                          <button
                            type="submit"
                            className="rounded-full border border-accent/40 px-3 py-1.5 text-[11px] text-[#9a4a24] transition-colors hover:bg-accent-soft/40"
                          >
                            Delete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
