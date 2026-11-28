import Link from "next/link";
import { siteConfig } from "@/content/siteConfig";
import { cn } from "@/lib/utils";

export function Logo({
  tone = "dark",
  className,
  withTagline = true,
}: {
  tone?: "dark" | "light";
  className?: string;
  withTagline?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn("group flex items-center gap-3", className)}
    >
      <span
        aria-hidden
        className={cn(
          "grid h-11 w-11 shrink-0 place-items-center rounded-full border font-serif text-lg tracking-tight transition-colors",
          tone === "light"
            ? "border-cream/40 bg-cream text-ink group-hover:bg-white"
            : "border-ink bg-ink text-cream group-hover:bg-teal group-hover:border-teal",
        )}
      >
        {siteConfig.monogram}
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[19px] tracking-tight",
            tone === "light" ? "text-cream" : "text-ink",
          )}
        >
          {siteConfig.name}
        </span>
        {withTagline ? (
          <span
            className={cn(
              "mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.26em]",
              tone === "light" ? "text-cream/60" : "text-muted",
            )}
          >
            {siteConfig.tagline}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
