import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import {
  contactMessages,
  resumes,
  subscribers,
  vacancies,
} from "@/db/schema";
import { formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

const sectionLinks = [
  { href: "#messages", label: "Contact messages" },
  { href: "#resumes", label: "Resumes" },
  { href: "#vacancies", label: "Vacancies" },
  { href: "#subscribers", label: "Newsletter" },
];

export default async function AdminInboxPage() {
  const [messages, resumeRows, vacancyRows, subscriberRows] = await Promise.all([
    getDb().select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(100),
    getDb()
      .select({
        id: resumes.id,
        name: resumes.name,
        email: resumes.email,
        phone: resumes.phone,
        areaOfInterest: resumes.areaOfInterest,
        jobSlug: resumes.jobSlug,
        fileName: resumes.fileName,
        fileSize: resumes.fileSize,
        createdAt: resumes.createdAt,
      })
      .from(resumes)
      .orderBy(desc(resumes.createdAt))
      .limit(100),
    getDb().select().from(vacancies).orderBy(desc(vacancies.createdAt)).limit(100),
    getDb().select().from(subscribers).orderBy(desc(subscribers.createdAt)).limit(200),
  ]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-line bg-white p-6">
        <h1 className="text-2xl">Inbox</h1>
        <p className="mt-1 text-sm text-muted">
          Every submission from the website, newest first.
        </p>
        <nav aria-label="Inbox sections" className="mt-4 flex flex-wrap gap-2">
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-ink hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <section id="messages" className="scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-white">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-6 py-4">
          <h2 className="text-lg">Contact messages</h2>
          <p className="text-xs text-muted">{messages.length} shown</p>
        </header>
        {messages.length === 0 ? (
          <p className="px-6 py-8 text-sm text-muted">No enquiries yet.</p>
        ) : (
          <ul className="divide-y divide-line">
            {messages.map((message) => (
              <li key={message.id} className="px-6 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-ink">
                    {message.name}
                    <span className="ml-2 rounded-full bg-cream px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
                      {message.role}
                    </span>
                  </p>
                  <p className="text-xs text-muted">{formatDateTime(message.createdAt)}</p>
                </div>
                <p className="mt-1 text-xs text-muted">
                  <a href={`mailto:${message.email}`} className="text-teal underline underline-offset-4">
                    {message.email}
                  </a>
                  {message.phone ? ` · ${message.phone}` : ""}
                </p>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted">
                  {message.message}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="resumes" className="scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-white">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-6 py-4">
          <h2 className="text-lg">Candidate resumes</h2>
          <p className="text-xs text-muted">{resumeRows.length} shown</p>
        </header>
        {resumeRows.length === 0 ? (
          <p className="px-6 py-8 text-sm text-muted">No resumes yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <caption className="sr-only">Submitted resumes</caption>
              <thead className="bg-cream text-[10px] uppercase tracking-[0.14em] text-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">Candidate</th>
                  <th scope="col" className="px-6 py-3 font-semibold">Area</th>
                  <th scope="col" className="px-6 py-3 font-semibold">Role</th>
                  <th scope="col" className="px-6 py-3 font-semibold">CV</th>
                  <th scope="col" className="px-6 py-3 font-semibold">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {resumeRows.map((resume) => (
                  <tr key={resume.id} className="align-top">
                    <td className="px-6 py-4">
                      <p className="font-medium text-ink">{resume.name}</p>
                      <p className="mt-0.5 text-xs text-muted">
                        <a href={`mailto:${resume.email}`} className="text-teal underline underline-offset-4">
                          {resume.email}
                        </a>
                        {resume.phone ? ` · ${resume.phone}` : ""}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-xs text-muted">{resume.areaOfInterest}</td>
                    <td className="px-6 py-4 text-xs text-muted">
                      {resume.jobSlug ? (
                        <span className="rounded-full bg-teal-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-teal">
                          {resume.jobSlug}
                        </span>
                      ) : (
                        "General registration"
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs">
                      <a
                        href={`/api/admin/resumes/${resume.id}`}
                        className="font-medium text-teal underline underline-offset-4"
                      >
                        Download
                      </a>
                      <p className="mt-0.5 text-[11px] text-muted">
                        {resume.fileName} · {Math.round(resume.fileSize / 1024)} KB
                      </p>
                    </td>
                    <td className="px-6 py-4 text-xs text-muted">
                      {formatDateTime(resume.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section id="vacancies" className="scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-white">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-6 py-4">
          <h2 className="text-lg">Employer vacancies</h2>
          <p className="text-xs text-muted">{vacancyRows.length} shown</p>
        </header>
        {vacancyRows.length === 0 ? (
          <p className="px-6 py-8 text-sm text-muted">No vacancy briefs yet.</p>
        ) : (
          <ul className="divide-y divide-line">
            {vacancyRows.map((vacancy) => (
              <li key={vacancy.id} className="px-6 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-ink">
                    {vacancy.jobTitle} · {vacancy.company}
                  </p>
                  <p className="text-xs text-muted">{formatDateTime(vacancy.createdAt)}</p>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {vacancy.sector} · {vacancy.location} · {vacancy.employmentType}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {vacancy.contactName} ·{" "}
                  <a href={`mailto:${vacancy.email}`} className="text-teal underline underline-offset-4">
                    {vacancy.email}
                  </a>
                  {vacancy.phone ? ` · ${vacancy.phone}` : ""}
                </p>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted">
                  {vacancy.details}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="subscribers" className="scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-white">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-6 py-4">
          <h2 className="text-lg">Newsletter subscribers</h2>
          <p className="text-xs text-muted">{subscriberRows.length} shown</p>
        </header>
        {subscriberRows.length === 0 ? (
          <p className="px-6 py-8 text-sm text-muted">No subscribers yet.</p>
        ) : (
          <ul className="grid gap-x-6 gap-y-2 px-6 py-4 sm:grid-cols-2">
            {subscriberRows.map((subscriber) => (
              <li key={subscriber.id} className="flex items-center justify-between gap-3 text-sm">
                <a
                  href={`mailto:${subscriber.email}`}
                  className="text-ink underline underline-offset-4"
                >
                  {subscriber.email}
                </a>
                <span className="shrink-0 text-[11px] text-muted">
                  {formatDateTime(subscriber.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
