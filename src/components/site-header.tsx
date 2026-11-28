"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/content/siteConfig";
import { Logo } from "@/components/logo";
import { buttonClasses } from "@/components/ui";
import { CloseIcon, MailIcon, MenuIcon, PhoneIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-line bg-cream/95 shadow-[0_10px_30px_-24px_rgba(8,33,47,0.55)] backdrop-blur"
          : "border-transparent bg-cream/90 backdrop-blur",
      )}
    >
      <div className="hidden border-b border-line/70 bg-ink text-cream/80 lg:block">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-8 py-2 text-[11px] tracking-[0.06em]">
          <p className="uppercase tracking-[0.2em] text-cream/60">
            {siteConfig.membership}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.phone.href}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {siteConfig.phone.display}
            </a>
            <a
              href={siteConfig.emailHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <MailIcon className="h-3.5 w-3.5" />
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative inline-flex items-center rounded-full px-3 py-2 text-[13px] font-medium transition-colors",
                    isActive(item.href)
                      ? "text-ink"
                      : "text-muted hover:text-ink",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300",
                      isActive(item.href) && "scale-x-100",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={buttonClasses({ size: "md", className: "hidden sm:inline-flex" })}
          >
            Start a Conversation
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-white lg:hidden"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className="border-t border-line bg-cream lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto w-full max-w-6xl px-5 py-5 sm:px-8">
          <ul className="flex flex-col divide-y divide-line/70">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between py-3.5 font-serif text-lg",
                    isActive(item.href) ? "text-teal" : "text-ink",
                  )}
                >
                  {item.label}
                  <span aria-hidden className="text-muted">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 space-y-3">
            <Link href="/contact" className={buttonClasses({ size: "lg", className: "w-full" })}>
              Start a Conversation
            </Link>
            <div className="flex flex-col gap-2 text-sm text-muted">
              <a href={siteConfig.phone.href} className="inline-flex items-center gap-2">
                <PhoneIcon className="h-4 w-4" /> {siteConfig.phone.display}
              </a>
              <a href={siteConfig.emailHref} className="inline-flex items-center gap-2">
                <MailIcon className="h-4 w-4" /> {siteConfig.email}
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
