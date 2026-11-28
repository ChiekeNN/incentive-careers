import Link from "next/link";
import { Reveal } from "@/components/motion";
import { ButtonLink, Container, Eyebrow, Section } from "@/components/ui";
import { JobCard } from "@/components/job-card";
import { JobFilters } from "@/components/job-filters";
import { getJobFilterOptions, listPublishedJobs } from "@/lib/jobs";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/siteConfig";

export const metadata = pageMetadata({
  title: "Live Life Sciences Jobs",
  description:
    "Browse live pharmaceutical, biotechnology, medical device, regulatory and clinical research roles recruited by Incentive Careers.",
  path: "/jobs",
});

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string; sector?: string; location?: string }>;

export default async function JobsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  let jobs: Awaited<ReturnType<typeof listPublishedJobs>> = [];
  let options: { sectors: string[]; locations: string[] } = { sectors: [], locations: [] };

  try {
    [jobs, options] = await Promise.all([
      listPublishedJobs({ q: params.q, sector: params.sector, location: params.location }),
      getJobFilterOptions(),
    ]);
  } catch {
    jobs = [];
  }

  return (
    <Section tone="cream">
      <Container>
        <Eyebrow>Live Opportunities</Eyebrow>
        <h1 className="mt-5 text-[clamp(2.2rem,4.6vw,3.4rem)] leading-[1.05]">
          Life Sciences Jobs
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
          Every role below is a live brief handled by our team. Apply directly and your CV
          reaches the consultant running the search.
        </p>

        <div className="mt-8">
          <JobFilters
            sectors={options.sectors.length > 0 ? options.sectors : [...siteConfig.sectors]}
            locations={options.locations.length > 0 ? options.locations : [...siteConfig.locations]}
            resultCount={jobs.length}
          />
        </div>

        {jobs.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job, index) => (
              <Reveal key={job.id} delay={(index % 3) * 0.06}>
                <JobCard job={job} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center">
            <h2 className="text-xl">No live roles right now</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              Register your CV and we will contact you when a brief matches your background.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/candidates#resume-form" size="md">
                Submit your resume
              </ButtonLink>
              <Link
                href="/candidates"
                className="text-xs font-medium uppercase tracking-[0.14em] text-teal underline underline-offset-4"
              >
                About registering
              </Link>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
