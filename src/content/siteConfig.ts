export type NavItem = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "Incentive Careers",
  tagline: "LIFE SCIENCES RECRUITMENT",
  monogram: "IC",
  description:
    "Incentive Careers is a specialist life sciences recruitment firm connecting exceptional talent with world-leading organisations in pharma, biotech, medical devices and consultancy.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://www.incentivecareers.com",
  phone: {
    display: "(415) 287-1902",
    href: "tel:+14152871902",
  },
  email: "info@incentivecareers.com",
  emailHref: "mailto:info@incentivecareers.com",
  address: {
    line1: "95 3rd St, 2nd Floor",
    line2: "",
    city: "San Francisco",
    state: "CA",
    postalCode: "94103",
    country: "United States",
    full: "95 3rd St 2nd Floor, San Francisco, CA 94103",
  },
  officeHours: "Monday to Friday, 8:00am – 6:00pm PT",
  linkedin: "https://www.linkedin.com/company/incentive-careers",
  membership: "Member of Sanford Rose Associates®",
  network:
    "Part of a global network of specialist recruitment offices across North America, Europe, Asia and emerging markets.",
  responsePromise: "We reply within one business day.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Clients", href: "/clients" },
    { label: "Candidates", href: "/candidates" },
    { label: "Our Process", href: "/our-process" },
    { label: "Services", href: "/services" },
    { label: "Apply Here", href: "/apply-here" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  sectors: [
    "Pharmaceutical",
    "Biotechnology",
    "Medical Devices",
    "Life Sciences Consultancy",
    "Regulatory Affairs",
    "Clinical Research",
  ],
  locations: [
    "San Francisco, CA",
    "Remote, United States",
    "Boston, MA",
    "San Diego, CA",
    "New Jersey",
  ],
  employmentTypes: ["Full-time", "Contract", "Interim", "Part-time"],
} as const;

export const quickLinks = [
  { label: "Find a Candidate", href: "/candidates" },
  { label: "Submit Your Resume", href: "/candidates#resume-form" },
  { label: "Message Us", href: "/contact#contact-form" },
  { label: "Our Process", href: "/our-process" },
];
