import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@/components/icons";

type ButtonVariant = "primary" | "accent" | "outline" | "light" | "ghostLight";
type ButtonSize = "sm" | "md" | "lg";

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "border border-ink bg-ink text-cream hover:border-teal hover:bg-teal",
  accent:
    "border border-accent bg-accent text-white hover:border-[#a4643b] hover:bg-[#a4643b]",
  outline:
    "border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-white",
  light: "border border-white/30 bg-cream text-ink hover:bg-white",
  ghostLight:
    "border border-cream/40 bg-transparent text-cream hover:bg-white/10",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-sm",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.01em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    buttonVariants[variant],
    buttonSizes[size],
    className,
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  withArrow = false,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  withArrow?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
  const classes = buttonClasses({ variant, size, className });

  if (isExternal) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
        {withArrow ? <ArrowRightIcon className="h-4 w-4" /> : null}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
      {withArrow ? <ArrowRightIcon className="h-4 w-4" /> : null}
    </Link>
  );
}

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "teal",
  className,
}: {
  children: ReactNode;
  tone?: "teal" | "cream" | "accent";
  className?: string;
}) {
  const toneClass =
    tone === "cream" ? "text-cream/75" : tone === "accent" ? "text-accent" : "text-teal";

  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em]",
        toneClass,
        className,
      )}
    >
      <span aria-hidden className="h-px w-7 bg-current opacity-60" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  heading,
  intro,
  align = "left",
  tone = "dark",
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  heading: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Eyebrow
          tone={tone === "light" ? "cream" : "teal"}
          className={align === "center" ? "justify-center" : undefined}
        >
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Tag
        className={cn(
          "mt-5 text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1]",
          tone === "light" ? "text-cream" : "text-ink",
        )}
      >
        {heading}
      </Tag>
      {intro ? (
        <div
          className={cn(
            "mt-5 space-y-4 text-[15px] leading-relaxed sm:text-base",
            tone === "light" ? "text-cream/75" : "text-muted",
          )}
        >
          {intro}
        </div>
      ) : null}
    </div>
  );
}

export function Pill({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em]",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Section({
  children,
  className,
  id,
  tone = "cream",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "cream" | "white" | "sand" | "ink";
}) {
  const tones = {
    cream: "bg-cream text-ink",
    white: "bg-white text-ink",
    sand: "bg-sand text-ink",
    ink: "bg-ink text-cream",
  } as const;

  return (
    <section
      id={id}
      className={cn("py-16 sm:py-20 lg:py-24", tones[tone], className)}
    >
      {children}
    </section>
  );
}
