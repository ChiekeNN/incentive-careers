import Link from "next/link";
import { desc, sql } from "drizzle-orm";
import { getDb } from "@/db";
import {
  contactMessages,
  jobs,
  resumes,
  subscribers,
  vacancies,
} from "@/db/schema";
import { buttonClasses } from "@/components/ui";
import { formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [
    jobCount,
    publishedCount,
    messageCount,
    resumeCount,
    vacancyCount,
    subscriberCount,
    recentMessages,
    recentResumes,
  ] = await Promise.all([
    getDb().select({ count: sql<number>`count(*)::int` }).from(jobs),
    getDb()
      .select({ count: sql<number>`count(*)::int` })
      .from(jobs)
      .where(sql`${jobs.published} = true`),
    getDb().select({ count: sql<number>`count(*)::int` }).from(contactMessages),
    getDb().select({ count: sql<number>`count(*)::int` }).from(resumes),
    getDb().select({ count: sql<number>`count(*)::int` }).from(vacancies),
    getDb().select({ count: sql<number>`count(*)::int` }).from(subscribers),
    getDb().select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(4),
    getDb().select().from(resumes).orderBy(desc(resumes.createdAt)).limit(4),
  ]);

  const cards = [
    { label: "Live jobs", value: publishedCount[0]?.count ?? 0, href: "/admin/jobs" },
    { label: "All jobs", value: jobCount[0]?.count ?? 0, href: "/admin/jobs" },
    { label: "Enquiries", value: messageCount[0]?.count ?? 0, href: "/admin/inbox#messages" },
    { label: "Resumes", value: resumeCount[0]?.count ?? 0, href: "/admin/inbox#resumes" },
    { label: "Vacancies", value: vacancyCount[0]?.count ?? 0, href: "/admin/inbox#vacancies" },
    { label: "Subscribers", value: subscriberCount[0]?.count ?? 0, href: "/admin/inbox#subscribers" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">
            Everything submitted through the website, in one place.
          </p>
        </div>
        <Link href="/admin/jobs/new" className={buttonClasses({ size: "md" })}>
          + New job
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border border-line bg-white p-5 transition-colors hover:border-teal/40"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
              {card.label}
            </p>
            <p className="mt-2 font-serif text-3xl text-ink">{card.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg">Latest enquiries</h2>
            <Link href="/admin/inbox#messages" className="text-xs text-teal underline underline-offset-4">
              View all
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {recentMessages.length === 0 ? (
              <li className="py-4 text-sm text-muted">No enquiries yet.</li>
            ) : (
              recentMessages.map((message) => (
                <li key={message.id} className="py-3">
                  <p className="text-sm font-medium text-ink">
                    {message.name}{" "}
                    <span className="text-xs font-normal text-muted">({message.role})</span>
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {message.email} · {formatDateTime(message.createdAt)}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                    {message.message}
                  </p>
                </li>
              ))
            )}
          </ul>
        </section>

        <section className="rounded-2xl border border-line bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg">Latest resumes</h2>
            <Link href="/admin/inbox#resumes" className="text-xs text-teal underline underline-offset-4">
              View all
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {recentResumes.length === 0 ? (
              <li className="py-4 text-sm text-muted">No resumes yet.</li>
            ) : (
              recentResumes.map((resume) => (
                <li key={resume.id} className="py-3">
                  <p className="text-sm font-medium text-ink">{resume.name}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {resume.areaOfInterest} · {formatDateTime(resume.createdAt)}
                  </p>
                  <a
                    href={`/api/admin/resumes/${resume.id}`}
                    className="mt-1 inline-flex text-xs font-medium text-teal underline underline-offset-4"
                  >
                    Download {resume.fileName}
                  </a>
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}
