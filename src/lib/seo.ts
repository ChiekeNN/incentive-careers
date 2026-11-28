import type { Metadata } from "next";
import { siteConfig } from "@/content/siteConfig";

const defaultOgImage =
  "https://images.pexels.com/photos/8442101/pexels-photo-8442101.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=630";

export function pageMetadata({
  title,
  description,
  path,
  image,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: `${title}`,
      description,
      images: [{ url: image ?? defaultOgImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image ?? defaultOgImage],
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phone.display,
  slogan: "Connecting Exceptional Talent to Science",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.line1,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.postalCode,
    addressCountry: "US",
  },
  areaServed: "United States",
  knowsAbout: [...siteConfig.sectors],
  sameAs: [siteConfig.linkedin],
  memberOf: {
    "@type": "Organization",
    name: "Sanford Rose Associates®",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: siteConfig.phone.display,
    email: siteConfig.email,
    contactType: "sales",
    areaServed: "US",
    availableLanguage: ["English"],
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  publisher: {
    "@type": "Organization",
    name: siteConfig.name,
  },
};

export function jobPostingJsonLd(job: {
  title: string;
  slug: string;
  location: string;
  employmentType: string;
  description: string;
  summary: string;
  createdAt: Date | string;
  salaryRange: string | null;
}) {
  const datePosted =
    typeof job.createdAt === "string" ? job.createdAt : job.createdAt.toISOString();

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `<p>${job.summary}</p><p>${job.description}</p>`,
    datePosted,
    employmentType: job.employmentType.toUpperCase().replace("-", "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressRegion: "CA",
        addressCountry: "US",
      },
    },
    jobLocationType: job.location.toLowerCase().includes("remote")
      ? "TELECOMMUTE"
      : undefined,
    applicantLocationRequirements: { "@type": "Country", name: "United States" },
    url: `${siteConfig.url}/jobs/${job.slug}`,
  };
}
