import { Reveal } from "@/components/motion";
import { Container, Eyebrow, Pill, Section, SectionHeading } from "@/components/ui";
import { CTASection, Hero } from "@/components/sections";
import { servicesCta, servicesHero, serviceCards, engagementSection } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services — Retained, Contingent & Project Team Hiring",
  description:
    "Flexible life sciences recruitment models: retained search, contingent search and project team hiring. Transparent fees agreed before the search begins.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Hero
        eyebrow={servicesHero.eyebrow}
        heading={servicesHero.heading}
        subheading={servicesHero.subheading}
        primary={{ label: "Request a proposal", href: "/contact" }}
        secondary={{ label: "How we work", href: "/our-process" }}
        note={servicesHero.note}
      />

      <Section tone="white">
        <Container>
          <SectionHeading
            eyebrow="Engagement Models"
            heading="Choose the Model That Fits the Brief"
            intro="Each model uses the same screening discipline and the same consultant ownership. What changes is how the work is structured and how it is billed."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {serviceCards.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.07}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-cream p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm text-accent">{service.index}</span>
                    <Pill className="border-line text-muted">Placeholder</Pill>
                  </div>
                  <h2 className="mt-4 text-xl text-ink">{service.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{service.summary}</p>
                  <p className="mt-5 rounded-xl bg-white px-4 py-3 text-xs leading-relaxed text-ink-soft">
                    <span className="font-semibold uppercase tracking-[0.12em] text-muted">
                      Best for:
                    </span>{" "}
                    {service.bestFor}
                  </p>
                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-4">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
                        <span
                          aria-hidden
                          className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-teal-soft text-[9px] font-bold text-teal"
                        >
                          ✓
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 rounded-xl border border-dashed border-accent/40 bg-accent-soft/30 px-4 py-3 text-xs text-[#7c3d1d]">
            All service descriptions, engagement terms and feature lists on this page are
            placeholders pending client approval.
          </p>
        </Container>
      </Section>

      <Section tone="sand">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <Reveal>
              <SectionHeading
                eyebrow={engagementSection.eyebrow}
                heading={engagementSection.heading}
                intro="No long procurement cycle, no ambiguous scope. Three conversations take you from a requirement to a live search."
              />
            </Reveal>
            <ol className="space-y-4">
              {engagementSection.steps.map((step, index) => (
                <Reveal as="li" key={step.number} delay={index * 0.07}>
                  <div className="flex gap-5 rounded-2xl border border-line bg-white p-6">
                    <span className="font-serif text-2xl text-accent">{step.number}</span>
                    <div>
                      <h3 className="text-lg text-ink">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="rounded-2xl border border-line bg-cream p-6 sm:p-8">
            <Eyebrow>What is always included</Eyebrow>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Written search plan",
                  body: "Agreed scope, shortlist expectations, milestones and fee before anything starts.",
                },
                {
                  title: "Consultant ownership",
                  body: "One named consultant runs the search end to end, including candidate screening.",
                },
                {
                  title: "Screened candidates",
                  body: "Technical and behavioural screening with written rationale for every shortlist.",
                },
                {
                  title: "Post-placement support",
                  body: "Offer management, onboarding check-ins and a guarantee period agreed in writing.",
                },
              ].map((item) => (
                <div key={item.title}>
                  <h3 className="text-base text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <CTASection content={servicesCta} />
    </>
  );
}
