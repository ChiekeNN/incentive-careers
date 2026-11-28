import { Container, Pill, Section } from "@/components/ui";
import { CTASection, Hero } from "@/components/sections";
import { ApplyTabs } from "@/components/apply-tabs";
import { CheckList } from "@/components/sections";
import { applyCta, applyHero } from "@/content/pages";
import { siteConfig } from "@/content/siteConfig";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Apply Here — Brief a Vacancy or Submit a Resume",
  description:
    "One place to start with Incentive Careers. Employers can brief a life sciences vacancy, candidates can submit a resume confidentially.",
  path: "/apply-here",
});

export default function ApplyHerePage() {
  return (
    <>
      <Hero
        eyebrow={applyHero.eyebrow}
        heading={applyHero.heading}
        subheading={applyHero.subheading}
        primary={{ label: "I'm an employer", href: "#apply-tabs" }}
        secondary={{ label: "I'm a candidate", href: "#apply-tabs" }}
        note={applyHero.note}
      />

      <Section tone="cream" id="apply-tabs">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
            <ApplyTabs />

            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-line bg-white p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  What happens next
                </p>
                <CheckList
                  className="mt-4"
                  items={[
                    "Your submission is stored securely and reviewed by a consultant.",
                    "We reply within one business day.",
                    "Employers: we agree scope, fees and timeline in writing.",
                    "Candidates: nothing is shared with a client without permission.",
                  ]}
                />
              </div>
              <div className="rounded-2xl border border-line bg-sand/70 p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Contact
                </p>
                <p className="mt-3 font-serif text-xl text-ink">{siteConfig.phone.display}</p>
                <p className="mt-1 break-all text-sm text-muted">{siteConfig.email}</p>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {siteConfig.address.full}
                </p>
                <div className="mt-4">
                  <Pill className="border-teal/30 text-teal">{siteConfig.membership}</Pill>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <CTASection content={applyCta} />
    </>
  );
}
