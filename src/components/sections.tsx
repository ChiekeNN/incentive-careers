import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal, StatCounter } from "@/components/motion";
import { ButtonLink, Container, Eyebrow, Pill, SectionHeading } from "@/components/ui";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  FeatureIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  StarIcon,
} from "@/components/icons";
import { siteConfig } from "@/content/siteConfig";
import type {
  CtaContent,
  Feature,
  HighlightCard,
  ImageRef,
  ProcessStep,
  Specialism,
  Stat,
  Testimonial,
} from "@/content/types";
import { cn } from "@/lib/utils";

/* ---------------------------------- Hero ----------------------------------- */

export function Hero({
  eyebrow,
  heading,
  subheading,
  primary,
  secondary,
  image,
  stats,
  scrollCue,
  trustNote,
  note,
}: {
  eyebrow: string;
  heading: string;
  subheading: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  image?: ImageRef;
  stats?: Stat[];
  scrollCue?: string;
  trustNote?: string;
  note?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-teal-soft/60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-52 -left-32 h-[28rem] w-[28rem] rounded-full bg-accent-soft/70 blur-3xl"
      />
      <Container className="relative py-14 sm:py-18 lg:py-24">
        <div className={cn("grid items-center gap-12", image ? "lg:grid-cols-[1.05fr_0.95fr]" : "")}>
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-6 text-[clamp(2.5rem,5.4vw,4.35rem)] leading-[1.02] text-ink">
              {heading}
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              {subheading}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={primary.href} size="lg" withArrow>
                {primary.label}
              </ButtonLink>
              {secondary ? (
                <ButtonLink href={secondary.href} variant="outline" size="lg">
                  {secondary.label}
                </ButtonLink>
              ) : null}
            </div>
            {trustNote ? (
              <p className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/70 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-teal" />
                {trustNote}
              </p>
            ) : null}
            {note ? (
              <p className="mt-4 rounded-xl border border-dashed border-accent/40 bg-accent-soft/40 px-4 py-3 text-xs text-[#7c3d1d]">
                {note}
              </p>
            ) : null}
          </Reveal>

          {image ? (
            <Reveal delay={0.12} className="relative">
              <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.75rem] border border-line bg-sand shadow-soft sm:aspect-[4/3]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/5 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-ink/70 px-4 py-3 backdrop-blur">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-cream/80">
                    San Francisco · United States
                  </p>
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                </div>
              </div>
              <div className="absolute -left-3 -top-4 hidden rounded-2xl border border-line bg-white px-5 py-4 shadow-card sm:block">
                <p className="font-serif text-2xl text-ink">12+</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Years in life sciences
                </p>
              </div>
            </Reveal>
          ) : null}
        </div>

        {stats && stats.length > 0 ? (
          <div className="mt-14 grid grid-cols-2 gap-8 border-t border-line pt-9 sm:grid-cols-4 sm:gap-6">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.07}>
                <StatCounter value={stat.value} suffix={stat.suffix} label={stat.label} tone="dark" />
              </Reveal>
            ))}
          </div>
        ) : null}

        {scrollCue ? (
          <a
            href="#who-we-are"
            className="mt-9 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line">
              <ArrowDownIcon className="h-4 w-4" />
            </span>
            {scrollCue}
          </a>
        ) : null}
      </Container>
    </section>
  );
}

/* ------------------------------ Specialisms -------------------------------- */

export function SpecialismCard({ specialism }: { specialism: Specialism }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-300 hover:shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden bg-sand">
        <Image
          src={specialism.image}
          alt={specialism.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-ink/75 font-serif text-xs text-cream backdrop-blur">
          {specialism.index}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl text-ink">{specialism.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {specialism.description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {specialism.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line bg-cream px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/* -------------------------------- Feature ---------------------------------- */

export function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-colors duration-300 hover:border-teal/40">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-teal-soft text-teal">
        <FeatureIcon name={feature.icon} className="h-5 w-5" />
      </span>
      <h3 className="mt-5 text-lg text-ink">{feature.title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">{feature.description}</p>
    </div>
  );
}

/* ------------------------------ Process steps ------------------------------ */

export function ProcessSteps({
  steps,
  tone = "light",
}: {
  steps: ProcessStep[];
  tone?: "light" | "dark";
}) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <Reveal as="li" key={step.number} delay={index * 0.08}>
          <div
            className={cn(
              "relative flex h-full flex-col rounded-2xl border p-6",
              tone === "dark"
                ? "border-cream/15 bg-white/5"
                : "border-line bg-white",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "absolute -top-3 left-6 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]",
                tone === "dark" ? "bg-accent text-white" : "bg-ink text-cream",
              )}
            >
              Step {step.number}
            </span>
            <h3
              className={cn(
                "mt-4 text-lg",
                tone === "dark" ? "text-cream" : "text-ink",
              )}
            >
              {step.title}
            </h3>
            <p
              className={cn(
                "mt-2.5 text-sm leading-relaxed",
                tone === "dark" ? "text-cream/70" : "text-muted",
              )}
            >
              {step.description}
            </p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/* ------------------------------- Testimonial ------------------------------- */

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 sm:p-7">
      <div className="flex items-center gap-1 text-accent" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <StarIcon key={index} className="h-3.5 w-3.5" />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 font-serif text-[17px] leading-relaxed text-ink">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
        <span
          aria-hidden
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal-soft font-serif text-sm text-teal"
        >
          {testimonial.name
            .split(" ")
            .map((part) => part[0])
            .slice(0, 2)
            .join("")}
        </span>
        <div>
          <p className="text-sm font-medium text-ink">{testimonial.name}</p>
          <p className="text-xs text-muted">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

/* -------------------------------- Highlight -------------------------------- */

export function HighlightCardItem({ card }: { card: HighlightCard }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
        {card.label}
      </p>
      <p className="mt-2 font-serif text-2xl text-ink">{card.value}</p>
      <p className="mt-2 text-xs leading-relaxed text-muted">{card.description}</p>
    </div>
  );
}

/* --------------------------------- Badge ----------------------------------- */

export function TrustBadge({
  label,
  items,
}: {
  label: string;
  items: readonly string[];
}) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
        {label}
      </p>
      <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft">
        {items.map((item, index) => (
          <li key={item} className="inline-flex items-center gap-3">
            {index > 0 ? (
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent/70" />
            ) : null}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------- CTA ------------------------------------ */

export function CTASection({
  content,
  withContactDetails = true,
  id,
}: {
  content: CtaContent;
  withContactDetails?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className="relative overflow-hidden bg-ink py-16 text-cream sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 h-[26rem] w-[26rem] rounded-full bg-teal/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
      />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <Eyebrow tone="cream">{content.eyebrow}</Eyebrow>
            <h2 className="mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.08] text-cream">
              {content.heading}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/70 sm:text-base">
              {content.body}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={content.primary.href} variant="light" size="lg" withArrow>
                {content.primary.label}
              </ButtonLink>
              {content.secondary ? (
                <ButtonLink href={content.secondary.href} variant="ghostLight" size="lg">
                  {content.secondary.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>

          {withContactDetails ? (
            <ul className="space-y-3 border-t border-cream/15 pt-6 text-sm lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <li>
                <a
                  href={siteConfig.phone.href}
                  className="flex items-center gap-3 text-cream/85 transition-colors hover:text-white"
                >
                  <PhoneIcon className="h-4 w-4 text-accent" />
                  {siteConfig.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="flex items-center gap-3 text-cream/85 transition-colors hover:text-white"
                >
                  <MailIcon className="h-4 w-4 text-accent" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-cream/85">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{siteConfig.address.full}</span>
              </li>
            </ul>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------- Misc ----------------------------------- */

export function SectionIntroRow({
  eyebrow,
  heading,
  intro,
  action,
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <SectionHeading eyebrow={eyebrow} heading={heading} intro={intro} />
      {action ? (
        <ButtonLink href={action.href} variant="outline" size="md" className="shrink-0">
          {action.label}
          <ArrowRightIcon className="h-4 w-4" />
        </ButtonLink>
      ) : null}
    </div>
  );
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
          <span
            aria-hidden
            className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-soft text-[10px] font-bold text-teal"
          >
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function MemberNote({ children }: { children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-sand/70 p-6">
      <Pill className="border-teal/30 text-teal">{siteConfig.membership}</Pill>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        {children ?? siteConfig.network}
      </p>
    </div>
  );
}
