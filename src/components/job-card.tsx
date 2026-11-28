import Link from "next/link";
import type { Job } from "@/db/schema";
import { ArrowRightIcon, PinIcon } from "@/components/icons";
import { formatDate } from "@/lib/utils";

export function JobCard({ job }: { job: Job }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-card">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-teal-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-teal">
          {job.sector}
        </span>
        <span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
          {job.employmentType}
        </span>
      </div>
      <h3 className="mt-4 text-lg leading-snug text-ink">
        <Link href={`/jobs/${job.slug}`} className="after:absolute after:inset-0">
          {job.title}
        </Link>
      </h3>
      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted">
        <PinIcon className="h-3.5 w-3.5" />
        {job.location}
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{job.summary}</p>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <span className="text-xs text-muted">
          {job.salaryRange ? job.salaryRange : `Posted ${formatDate(job.createdAt)}`}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-teal">
          View role
          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
