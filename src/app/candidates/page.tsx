import Link from "next/link";
import { Reveal } from "@/components/motion";
import { ButtonLink, Container, Eyebrow, Section, SectionHeading } from "@/components/ui";
import {
  CTASection,
  CheckList,
  FeatureCard,
  Hero,
  TestimonialCard,
} from "@/components/sections";
import { JobCard } from "@/components/job-card";
import { JobFilters } from "@/components/job-filters";
import { ResumeForm } from "@/components/forms/resume-form";
import {
  candidateBenefits,
  candidateSteps,
  candidateTestimonial,
  candidatesCta,
  candidatesHero,
} from "@/content/candidates";
import { siteConfig } from "@/content/siteConfig";
import { getJobFilterOptions, listPublishedJobs } from "@/lib/jobs";
import { pageMetadata } from "@/lib/seo";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/icons";

export const metadata = pageMetadata({
  title: "For Candidates — Life Sciences Jobs & Resume Registration",
  description:
    "Find your next role in life sciences. Browse live pharmaceutical, biotech, medical device and clinical research jobs, or submit your resume confidentially to Incentive Careers.",
  path: "/candidates",
});

export const dynamic = "force-dynamic";

type SearchParams = Promise<{
  q?: string;
  sector?: string;
  location?: string;
}>;

export default async function CandidatesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  let jobs: Awaited<ReturnType<typeof listPublishedJobs>> = [];
  let options: { sectors: string[]; locations: string[] } = { sectors: [], locations: [] };
  let dbError = false;

  try {
    [jobs, options] = await Promise.all([
      listPublishedJobs({ q: params.q, sector: params.sector, location: params.location }),
      getJobFilterOptions(),
    ]);
  } catch {
    dbError = true;
  }

  return (
    <>
      <Hero
        eyebrow={candidatesHero.eyebrow}
        heading={candidatesHero.heading}
        subheading={candidatesHero.subheading}
        primary={candidatesHero.primary}
        secondary={candidatesHero.secondary}
        image={candidatesHero.image}
        trustNote="Confidential handling · Roles never advertised · Specialist consultants"
      />

      <Section tone="white">
        <Container>
          <SectionHeading
            eyebrow="Why Register"
            heading="A Specialist in Your Corner"
            intro="Registering with Incentive Careers is not a CV upload into a database. It is a conversation with a consultant who recruits in your discipline."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {candidateBenefits.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.06}>
                <FeatureCard feature={feature} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-line bg-cream p-6">
            <div className="grid gap-6 sm:grid-cols-[0.8fr_1.2fr] sm:items-center">
              <h3 className="text-lg text-ink">What happens when you register</h3>
              <ol className="grid gap-2 sm:grid-cols-2">
                {candidateSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink text-[9px] font-semibold text-cream">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="cream" id="live-jobs">
        <Container>
          <SectionHeading
            eyebrow="Live Opportunities"
            heading="Life Sciences Roles, Updated Weekly"
            intro="Search current briefs by keyword, sector and location. Roles are listed by our team — if one fits, apply directly and your CV reaches the consultant running the search."
          />
          <div className="mt-8">
            <JobFilters
              sectors={options.sectors.length > 0 ? options.sectors : [...siteConfig.sectors]}
              locations={options.locations.length > 0 ? options.locations : [...siteConfig.locations]}
              resultCount={jobs.length}
            />
          </div>

          {dbError ? (
            <div className="mt-6 rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center">
              <p className="text-sm text-muted">
                Live roles are temporarily unavailable. Please call{" "}
                <a href={siteConfig.phone.href} className="text-teal underline underline-offset-4">
                  {siteConfig.phone.display}
                </a>{" "}
                or send us your CV below and we will match you to current briefs.
              </p>
            </div>
          ) : jobs.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job, index) => (
                <Reveal key={job.id} delay={(index % 3) * 0.06}>
                  <JobCard job={job} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center">
              <h3 className="text-xl text-ink">No roles match that search — yet</h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                New life sciences briefs arrive every week and many are never advertised.
                Send us your CV and we will contact you when something matches.
              </p>
              <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href="#resume-form" size="md">
                  Submit your resume
                </ButtonLink>
                <Link
                  href="/jobs"
                  className="text-xs font-medium uppercase tracking-[0.14em] text-teal underline underline-offset-4"
                >
                  View all jobs
                </Link>
              </div>
            </div>
          )}
        </Container>
      </Section>

      <Section tone="white" id="register">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Register With Us"
                heading="Submit Your Resume"
                intro="Send your CV and a short note about what you want next. A specialist consultant will review it and respond within one business day."
              />
              <div className="mt-8">
                <ResumeForm />
              </div>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-line bg-cream p-6">
                <Eyebrow>Speak to a consultant</Eyebrow>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Prefer a conversation first? Our team is available Monday to Friday,
                  8:00am – 6:00pm PT.
                </p>
                <ul className="mt-5 space-y-3 text-sm">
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
                  <li className="flex items-start gap-3 text-muted">
                    <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    {siteConfig.address.full}
                  </li>
                </ul>
                <ButtonLink href="/contact#contact-form" variant="outline" size="sm" className="mt-5 w-full">
                  Message Us
                </ButtonLink>
              </div>

              <div className="rounded-2xl border border-line bg-sand/70 p-6">
                <h3 className="text-base text-ink">Your details stay confidential</h3>
                <CheckList
                  className="mt-4"
                  items={[
                    "CVs are never sent to a client without your permission.",
                    "No speculative submissions or duplicate applications.",
                    "You can ask us to delete your details at any time.",
                  ]}
                />
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <SectionHeading
              eyebrow="Candidate Experience"
              heading="Supported From First Call to Offer"
              intro="Placeholder testimonial, paraphrased for review. Candidate feedback is collected at placement and published only with permission."
            />
            <TestimonialCard testimonial={{ ...candidateTestimonial, rating: 5 }} />
          </div>
        </Container>
      </Section>

      <CTASection content={candidatesCta} withContactDetails={false} />
    </>
  );
}
