import Image from "next/image";
import { Reveal } from "@/components/motion";
import { Container, Eyebrow, Pill, Section, SectionHeading } from "@/components/ui";
import { CTASection, Hero } from "@/components/sections";
import { FaqAccordion } from "@/components/faq-accordion";
import { processCta, processFaqs, processHero, processSteps } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Our Process — Consultative Life Sciences Search",
  description:
    "Our proven 4-step life sciences search methodology: deep brief, story and sourcing, screened shortlist and drive to completion.",
  path: "/our-process",
});

export default function OurProcessPage() {
  return (
    <>
      <Hero
        eyebrow={processHero.eyebrow}
        heading={processHero.heading}
        subheading={processHero.subheading}
        primary={{ label: "Talk to our team", href: "/contact" }}
        secondary={{ label: "See open roles", href: "/jobs" }}
        image={processHero.image}
        trustNote="Proven 4-step search methodology"
      />

      <Section tone="white">
        <Container>
          <SectionHeading
            eyebrow="The Methodology"
            heading="Four Stages. Defined Outputs."
            intro="A consultative conversation with the hiring manager sits at the centre of every search. We are trying to understand more than the job — the team, the pressures, the science and the trade-offs you are willing to make."
          />

          <div className="mt-12 space-y-12 lg:space-y-16">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={0.05}>
                <article
                  className={cn(
                    "grid gap-8 border-t border-line pt-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start",
                    index % 2 === 1 && "lg:grid-cols-[1.15fr_0.85fr]",
                  )}
                >
                  <div className={cn(index % 2 === 1 && "lg:order-2")}>
                    <div className="flex items-center gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-cream font-serif text-lg text-teal">
                        {step.number}
                      </span>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                        Stage {index + 1} of {processSteps.length}
                      </p>
                    </div>
                    <h2 className="mt-5 text-[clamp(1.6rem,2.8vw,2.2rem)] leading-tight text-ink">
                      {step.title}
                    </h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "rounded-2xl border border-line bg-cream p-6",
                      index % 2 === 1 && "lg:order-1",
                    )}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                      What you receive
                    </p>
                    <ul className="mt-4 space-y-3">
                      {(step.bullets ?? []).map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                          <span
                            aria-hidden
                            className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-soft text-[10px] font-bold text-teal"
                          >
                            ✓
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="sand">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Questions"
                heading="Fees, Timelines and Confidentiality"
                intro="The practical questions clients ask before engaging. Answers below are placeholders pending your review and sign-off."
              />
              <div className="mt-6 flex flex-wrap gap-2">
                <Pill className="border-accent/40 bg-accent-soft/50 text-[#7c3d1d]">
                  Placeholder answers — for review
                </Pill>
              </div>
              <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-white">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={
                      "https://images.pexels.com/photos/8442034/pexels-photo-8442034.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800"
                    }
                    alt="Laboratory equipment used in life sciences research"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <FaqAccordion items={processFaqs} />
          </div>
        </Container>
      </Section>

      <CTASection content={processCta} />
    </>
  );
}
