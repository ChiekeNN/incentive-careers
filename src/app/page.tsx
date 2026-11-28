import Image from "next/image";
import { Marquee } from "@/components/motion";
import { Reveal } from "@/components/motion";
import { ButtonLink, Container, Eyebrow, Pill, Section, SectionHeading } from "@/components/ui";
import {
  CTASection,
  CheckList,
  FeatureCard,
  Hero,
  ProcessSteps,
  SpecialismCard,
  TestimonialCard,
  TrustBadge,
} from "@/components/sections";
import {
  homeCta,
  homeFeatures,
  homeHero,
  homeProcess,
  homeStats,
  homeTestimonials,
  homeTrustBadge,
  homeWhoWeAre,
  marqueeItems,
  specialisms,
} from "@/content/home";
import { siteConfig } from "@/content/siteConfig";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Incentive Careers — Specialist Life Sciences Recruitment",
  description:
    "Incentive Careers connects exceptional talent to science. Specialist recruitment across pharma, biotech, medical devices and consultancy, with offices in San Francisco.",
  path: "/",
  keywords: [
    "life sciences recruitment",
    "pharma recruitment San Francisco",
    "biotech recruitment",
    "medical device recruitment",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow={homeHero.eyebrow}
        heading={homeHero.heading}
        subheading={homeHero.subheading}
        primary={homeHero.primary}
        secondary={homeHero.secondary}
        image={homeHero.image}
        stats={homeStats}
        scrollCue={homeHero.scrollCue}
        trustNote={homeHero.trustNote}
      />

      <Marquee items={marqueeItems} id="Life sciences sectors we recruit for" />

      <Section tone="cream" id="who-we-are">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <Reveal>
              <Eyebrow>{homeWhoWeAre.eyebrow}</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] text-ink">
                {homeWhoWeAre.heading}
              </h2>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted">
                {homeWhoWeAre.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-7 rounded-2xl border border-line bg-white p-5">
                <div className="flex items-baseline gap-3">
                  <p className="font-serif text-3xl text-teal">{homeWhoWeAre.badge.value}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    {homeWhoWeAre.badge.label}
                  </p>
                </div>
                <CheckList items={homeWhoWeAre.checklist} className="mt-5" />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="relative">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.75rem] border border-line bg-sand shadow-soft sm:aspect-[4/4]">
                <Image
                  src={homeWhoWeAre.image.src}
                  alt={homeWhoWeAre.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em] text-muted">
                <span>{homeWhoWeAre.imageCaption}</span>
                <span aria-hidden className="h-px flex-1 bg-line" />
                <span>{siteConfig.address.city}</span>
              </div>
              <div className="absolute -left-2 top-6 hidden rounded-2xl border border-line bg-white px-4 py-3 shadow-card sm:block">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Member
                </p>
                <p className="mt-1 max-w-[9rem] font-serif text-sm leading-snug text-ink">
                  Sanford Rose Associates®
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHeading
            eyebrow="Our Specialisms"
            heading="The Sectors We Know Inside Out"
            intro="Six disciplines, each covered by consultants who recruit within them every week — not a keyword list, but a working map of who does what, and who is worth talking to."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {specialisms.map((specialism, index) => (
              <Reveal key={specialism.title} delay={(index % 3) * 0.07}>
                <SpecialismCard specialism={specialism} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="sand">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <Reveal>
              <SectionHeading
                eyebrow="Why Incentive"
                heading="Specialists, Not Generalists"
                intro="Recruitment in the life sciences rewards technical fluency. Our consultants are hired for sector knowledge, then measured on the quality of their shortlists — not the volume of CVs sent."
              />
              <div className="mt-7">
                <TrustBadge label={homeTrustBadge.label} items={homeTrustBadge.items} />
              </div>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2">
              {homeFeatures.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 0.06}>
                  <FeatureCard feature={feature} />
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow={homeProcess.eyebrow}
              heading={homeProcess.heading}
              intro={homeProcess.intro}
            />
            <ButtonLink href="/our-process" variant="outline" size="md" className="shrink-0">
              Full methodology
            </ButtonLink>
          </div>
          <div className="mt-10">
            <ProcessSteps steps={homeProcess.steps} />
          </div>
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <SectionHeading
            eyebrow="Client & Candidate Feedback"
            heading="What Our Clients Say"
            intro="Placeholder testimonials for review — paraphrased summaries of client and candidate feedback."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {homeTestimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.07}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted">
            <Pill className="mr-2 border-accent/30 text-accent">Placeholder</Pill>
            Testimonial copy will be replaced with verified client quotes before launch.
          </p>
        </Container>
      </Section>

      <CTASection content={homeCta} />
    </>
  );
}
