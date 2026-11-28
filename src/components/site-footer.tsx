import Link from "next/link";
import { Logo } from "@/components/logo";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { quickLinks, siteConfig } from "@/content/siteConfig";
import { LinkedInIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/65">
              Life sciences recruitment specialists connecting exceptional talent with
              world-leading organisations in pharma, biotech, medical devices, and
              consultancy.
            </p>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-cream/25 px-3.5 py-2 text-xs font-medium transition-colors hover:border-cream hover:bg-white/10"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/50">
              Quick Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/80 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.phone.href}
                  className="inline-flex items-center gap-2 text-cream/80 transition-colors hover:text-white"
                >
                  <PhoneIcon className="h-4 w-4 text-cream/50" />
                  {siteConfig.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="inline-flex items-center gap-2 text-cream/80 transition-colors hover:text-white"
                >
                  <MailIcon className="h-4 w-4 text-cream/50" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/50">
              Explore
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.nav
                .filter((item) => item.href !== "/")
                .map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-cream/80 transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/50">
              Stay Connected
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-cream/65">
              Life sciences hiring insights delivered to your inbox.
            </p>
            <div className="mt-4">
              <NewsletterForm tone="dark" source="footer" />
            </div>
            <address className="mt-6 flex items-start gap-2 text-sm not-italic leading-relaxed text-cream/65">
              <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-cream/50" />
              <span>{siteConfig.address.full}</span>
            </address>
            <p className="mt-3 text-xs text-cream/45">{siteConfig.officeHours}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/15 pt-6 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
            {siteConfig.membership}
          </p>
          <Link href="/admin" className="transition-colors hover:text-cream">
            Staff login
          </Link>
        </div>
      </div>
    </footer>
  );
}
