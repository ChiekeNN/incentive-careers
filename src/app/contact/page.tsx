import Link from "next/link";
import { Container, Eyebrow, Pill, Section, SectionHeading, buttonClasses } from "@/components/ui";
import { ContactForm } from "@/components/forms/contact-form";
import { MemberNote } from "@/components/sections";
import { FaqAccordion } from "@/components/faq-accordion";
import { ArrowRightIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { contactFaqs, contactHero, contactTeaser } from "@/content/pages";
import { siteConfig } from "@/content/siteConfig";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact — Life Sciences Recruitment San Francisco",
  description:
    "Contact Incentive Careers in San Francisco. Call (415) 287-1902, email info@incentivecareers.com or send a message — we reply within one business day.",
  path: "/contact",
});

const mapEmbed =
  "https://www.openstreetmap.org/export/embed.html?bbox=-122.4090%2C37.7810%2C-122.3950%2C37.7910&layer=mapnik&marker=37.7861%2C-122.4014";

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-cream py-14 sm:py-18">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-[26rem] w-[26rem] rounded-full bg-teal-soft/50 blur-3xl"
        />
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <Eyebrow>{contactHero.eyebrow}</Eyebrow>
              <h1 className="mt-6 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.03] text-ink">
                {contactHero.heading}
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
                {contactHero.subheading}
              </p>

              <div className="mt-8 rounded-2xl border border-line bg-white p-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                  {contactHero.detailHeading}
                </h2>
                <ul className="mt-4 space-y-4 text-sm">
                  <li>
                    <a
                      href={siteConfig.phone.href}
                      className="group flex items-start gap-3 text-ink transition-colors hover:text-teal"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal-soft text-teal">
                        <PhoneIcon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-[11px] uppercase tracking-[0.14em] text-muted">
                          Phone
                        </span>
                        <span className="mt-0.5 block font-serif text-lg">
                          {siteConfig.phone.display}
                        </span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.emailHref}
                      className="group flex items-start gap-3 text-ink transition-colors hover:text-teal"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal-soft text-teal">
                        <MailIcon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-[11px] uppercase tracking-[0.14em] text-muted">
                          Email
                        </span>
                        <span className="mt-0.5 block font-serif text-lg break-all">
                          {siteConfig.email}
                        </span>
                      </span>
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-ink">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal-soft text-teal">
                      <PinIcon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-muted">
                        Office
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed">
                        {siteConfig.address.full}
                      </span>
                      <span className="mt-1 block text-xs text-muted">
                        {siteConfig.officeHours}
                      </span>
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-5">
                <MemberNote />
              </div>

              <Link
                href={contactTeaser.href}
                className="group mt-5 flex items-start justify-between gap-5 rounded-2xl border border-line bg-ink p-6 text-cream transition-colors hover:bg-ink-soft"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/60">
                    {contactTeaser.eyebrow}
                  </p>
                  <p className="mt-2 font-serif text-lg leading-snug">{contactTeaser.heading}</p>
                  <p className="mt-2 text-xs leading-relaxed text-cream/70">
                    Learn how our proven 4-step search methodology delivers the right
                    candidate every time.
                  </p>
                </div>
                <ArrowRightIcon className="mt-1 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div id="contact-form" className="scroll-mt-28">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl">Send Us a Message</h2>
                <Pill className="border-teal/30 text-teal">
                  {siteConfig.responsePromise}
                </Pill>
              </div>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>

      <Section tone="white" id="office">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Our Office"
                heading="San Francisco, California"
                intro="We are based in the SoMa district, a short walk from Montgomery BART. Visits are by appointment — our consultants are often on client sites or on the phone with candidates."
              />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-cream p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Address
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.state}{" "}
                    {siteConfig.address.postalCode}
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-cream p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Direct
                  </p>
                  <p className="mt-2 space-y-1 text-sm leading-relaxed">
                    <a href={siteConfig.phone.href} className="block text-ink hover:text-teal">
                      {siteConfig.phone.display}
                    </a>
                    <a href={siteConfig.emailHref} className="block break-all text-ink hover:text-teal">
                      {siteConfig.email}
                    </a>
                  </p>
                </div>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-muted">
                Incentive Careers is a {siteConfig.membership} and part of a global network
                of specialist recruitment offices across North America, Europe, Asia and
                emerging markets.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-line bg-sand">
              <iframe
                title="Map showing Incentive Careers at 95 3rd St, San Francisco"
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0 sm:h-[380px]"
              />
              <div className="flex items-center justify-between gap-3 border-t border-line bg-white px-4 py-3">
                <p className="text-xs text-muted">{siteConfig.address.full}</p>
                <a
                  href="https://www.openstreetmap.org/?mlat=37.7861&mlon=-122.4014#map=17/37.7861/-122.4014"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-teal underline underline-offset-4"
                >
                  Open map
                </a>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="sand">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <SectionHeading
              eyebrow="Before You Write"
              heading="Quick Answers"
              intro="A couple of questions we are asked most often. For anything else, use the form above or call us directly."
            />
            <FaqAccordion items={contactFaqs} />
          </div>
          <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-serif text-lg text-ink">Looking for a role instead?</p>
              <p className="mt-1 text-sm text-muted">
                Browse live briefs or register your CV confidentially.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/jobs" className={buttonClasses({ size: "md" })}>
                View live jobs
              </Link>
              <Link
                href="/candidates#resume-form"
                className={buttonClasses({ variant: "outline", size: "md" })}
              >
                Submit a resume
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
