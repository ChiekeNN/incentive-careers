import { Marquee, Reveal } from "@/components/motion";
import { Container, Pill, Section, SectionHeading } from "@/components/ui";
import {
  CTASection,
  FeatureCard,
  Hero,
  HighlightCardItem,
  ProcessSteps,
  TestimonialCard,
} from "@/components/sections";
import {
  clientsCta,
  clientsHero,
  clientsProcess,
  clientsSpecialisms,
  clientsTestimonials,
  clientsWhyStay,
  contactsBand,
  partnerQuestions,
} from "@/content/pages";
import { marqueeItems } from "@/content/home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "For Clients — Life Sciences Hiring Partners",
  description:
    "Partner with Incentive Careers to hire pharmaceutical, biotech, medical device and consultancy talent. Retained, contingent and project team hiring across the United States.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <>
      <Hero
        eyebrow={clientsHero.eyebrow}
        heading={clientsHero.heading}
        subheading={clientsHero.subheading}
        primary={clientsHero.primary}
        secondary={clientsHero.secondary}
        image={clientsHero.image}
      />

      <section className="border-y border-line bg-white py-10">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {clientsHero.highlights.map((card, index) => (
              <Reveal key={card.label} delay={index * 0.06}>
                <HighlightCardItem card={card} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Marquee items={marqueeItems} id="Sectors we recruit for" />

      <Section tone="cream">
        <Container>
          <SectionHeading
            eyebrow="Sector Coverage"
            heading="Three Practices, One Standard"
            intro="Our client work concentrates where our network is deepest. Every search is run by a consultant who has recruited in that discipline before."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {clientsSpecialisms.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6">
                  <span className="font-serif text-sm text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-xl text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                  <ul className="mt-5 space-y-2 border-t border-line pt-4">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-xs text-ink-soft">
                        <span aria-hidden className="h-1 w-1 rounded-full bg-teal" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHeading
            eyebrow={partnerQuestions.eyebrow}
            heading={partnerQuestions.heading}
            intro={partnerQuestions.intro}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {partnerQuestions.questions.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.06}>
                <div className="h-full rounded-2xl border border-line bg-cream p-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-2xl text-accent">{item.number}</span>
                    <h3 className="text-lg leading-snug text-ink">{item.question}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <section className="bg-ink py-16 text-cream sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <Reveal>
              <p className="font-serif text-[clamp(3.2rem,7vw,5rem)] leading-none text-accent">
                {contactsBand.label}
              </p>
              <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] leading-tight text-cream">
                {contactsBand.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-sm leading-relaxed text-cream/75 sm:text-base">
                {contactsBand.body}
              </p>
              <ul className="mt-6 space-y-3 border-t border-cream/15 pt-6">
                {contactsBand.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-cream/80">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section tone="cream">
        <Container>
          <SectionHeading
            eyebrow="Client Retention"
            heading="Why Clients Stay"
            intro="The reasons clients return are practical rather than poetic: credible shortlists, predictable commercials and a consultant who answers the phone."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {clientsWhyStay.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.06}>
                <FeatureCard feature={feature} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHeading
            eyebrow="How a Search Works"
            heading="Four Steps From Brief to Placement"
            intro="Each stage has a defined output, so you always know what to expect next."
          />
          <div className="mt-10">
            <ProcessSteps steps={clientsProcess} />
          </div>
        </Container>
      </Section>

      <Section tone="sand">
        <Container>
          <SectionHeading
            eyebrow="Client Feedback"
            heading="What Hiring Teams Tell Us"
            intro="Placeholder testimonial copy, paraphrased for review before launch."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {clientsTestimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.07}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted">
            <Pill className="mr-2 border-accent/30 text-accent">Placeholder</Pill>
            Quotes to be verified with named clients before publication.
          </p>
        </Container>
      </Section>

      <CTASection content={clientsCta} />
    </>
  );
}
