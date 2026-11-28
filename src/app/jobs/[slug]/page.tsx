import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Eyebrow, Pill, Section } from "@/components/ui";
import { ResumeForm } from "@/components/forms/resume-form";
import { JobCard } from "@/components/job-card";
import { CTASection } from "@/components/sections";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { getJobBySlug, listPublishedJobs } from "@/lib/jobs";
import { jobPostingJsonLd, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/siteConfig";
import { formatDate } from "@/lib/utils";
import type { Job } from "@/db/schema";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const job = await getJobBySlug(slug);
    if (!job) {
      return pageMetadata({
        title: "Role not found",
        description: "This life sciences role is no longer available.",
        path: `/jobs/${slug}`,
      });
    }
    return pageMetadata({
      title: `${job.title} — ${job.location}`,
      description: job.summary,
      path: `/jobs/${job.slug}`,
    });
  } catch {
    return pageMetadata({
      title: "Life Sciences Jobs",
      description: "Browse live life sciences roles with Incentive Careers.",
      path: `/jobs/${slug}`,
    });
  }
}

export default async function JobDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let job: Job | null = null;
  let related: Awaited<ReturnType<typeof listPublishedJobs>> = [];

  try {
    job = await getJobBySlug(slug);
    if (job) {
      const all = await listPublishedJobs();
      related = all.filter((item) => item.slug !== job?.slug).slice(0, 3);
    }
  } catch {
    job = null;
  }

  if (!job || !job.published) {
    notFound();
  }

  const paragraphs = job.description.split(/\n{2,}/).filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd(job)) }}
      />

      <section className="border-b border-line bg-sand/60 py-10 sm:py-14">
        <Container>
          <nav aria-label="Breadcrumb" className="text-xs text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/jobs" className="transition-colors hover:text-ink">
                  Jobs
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">
                {job.title}
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
            <div>
              <Eyebrow>{job.sector}</Eyebrow>
              <h1 className="mt-5 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.06]">
                {job.title}
              </h1>
              <div className="mt-5 flex flex-wrap gap-2">
                <Pill className="border-line bg-white text-ink-soft">
                  <PinIcon className="h-3.5 w-3.5" />
                  {job.location}
                </Pill>
                <Pill className="border-line bg-white text-ink-soft">{job.employmentType}</Pill>
                {job.salaryRange ? (
                  <Pill className="border-line bg-white text-ink-soft">{job.salaryRange}</Pill>
                ) : null}
                <Pill className="border-line bg-white text-ink-soft">
                  Posted {formatDate(job.createdAt)}
                </Pill>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Handled by
              </p>
              <p className="mt-2 font-serif text-lg text-ink">Incentive Careers</p>
              <p className="mt-1 text-xs text-muted">{siteConfig.membership}</p>
              <a
                href="#apply"
                className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-teal"
              >
                Apply Here
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="cream">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
            <div>
              <div className="space-y-4 text-[15px] leading-relaxed text-muted">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>

              {job.responsibilities.length > 0 ? (
                <div className="mt-10 rounded-2xl border border-line bg-white p-6">
                  <h2 className="text-xl">Key responsibilities</h2>
                  <ul className="mt-4 space-y-2.5">
                    {job.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {job.requirements.length > 0 ? (
                <div className="mt-5 rounded-2xl border border-line bg-white p-6">
                  <h2 className="text-xl">What we are looking for</h2>
                  <ul className="mt-4 space-y-2.5">
                    {job.requirements.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div id="apply" className="mt-10 scroll-mt-28">
                <Eyebrow>Apply Here</Eyebrow>
                <h2 className="mt-3 text-2xl">Apply for this role</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Attach your CV and a short note. The consultant running this search will
                  review your application personally.
                </p>
                <div className="mt-6">
                  <ResumeForm jobSlug={job.slug} jobTitle={job.title} />
                </div>
              </div>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-line bg-white p-6">
                <h2 className="text-base text-ink">Talk to the consultant</h2>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <a
                      href={siteConfig.phone.href}
                      className="flex items-center gap-3 text-ink transition-colors hover:text-teal"
                    >
                      <PhoneIcon className="h-4 w-4 text-teal" />
                      {siteConfig.phone.display}
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.emailHref}
                      className="flex items-center gap-3 text-ink transition-colors hover:text-teal"
                    >
                      <MailIcon className="h-4 w-4 text-teal" />
                      {siteConfig.email}
                    </a>
                  </li>
                </ul>
                <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                  All conversations are confidential. Your CV is never shared with a client
                  without your permission.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-sand/70 p-6">
                <h2 className="text-base text-ink">Not the right role?</h2>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Register your CV for unadvertised life sciences briefs across pharma,
                  biotech, devices and consultancy.
                </p>
                <Link
                  href="/candidates#resume-form"
                  className="mt-4 inline-flex text-xs font-semibold uppercase tracking-[0.14em] text-teal underline underline-offset-4"
                >
                  Register with us
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section tone="white">
          <Container>
            <h2 className="text-2xl">Other live roles</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <JobCard key={item.id} job={item} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <CTASection
        content={{
          eyebrow: "Speak to us",
          heading: "Not sure this role is the right fit?",
          body: "Send us your CV anyway. We will tell you honestly whether your background matches, and keep you informed about briefs that do.",
          primary: { label: "Contact our team", href: "/contact" },
          secondary: { label: "Browse all jobs", href: "/jobs" },
        }}
      />
    </>
  );
}
