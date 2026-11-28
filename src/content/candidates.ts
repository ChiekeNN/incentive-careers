import type { CtaContent, Feature, ImageRef } from "./types";

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800`;

export const candidatesHero = {
  eyebrow: "For Candidates",
  heading: "Find Your Next Role in Life Sciences",
  subheading:
    "We work with pharma, biotech, medical device and consultancy organisations across the United States. Register with us and a specialist consultant will help you find the right next step — including roles that are never advertised.",
  primary: { label: "Submit Your Resume", href: "#resume-form" },
  secondary: { label: "Browse Live Jobs", href: "#live-jobs" },
  image: {
    src: px(8976432),
    alt: "Life sciences professional in a lab coat working with laboratory equipment",
  } satisfies ImageRef,
};

export const candidateBenefits: Feature[] = [
  {
    icon: "people",
    title: "Specialist Consultants",
    description:
      "You speak with someone who recruits in your discipline day to day — not a generalist reading your CV for the first time.",
  },
  {
    icon: "shield",
    title: "Confidential Handling",
    description:
      "Your details are never released to a client without your explicit permission, and never sent speculatively.",
  },
  {
    icon: "depth",
    title: "Unadvertised Roles",
    description:
      "A meaningful share of our briefs are confidential or retained, giving registered candidates first sight of the market.",
  },
  {
    icon: "speed",
    title: "Career Guidance",
    description:
      "Honest feedback, market context on compensation and practical support through interview, offer and resignation.",
  },
];

export const candidateSteps = [
  "Send us your CV and tell us what you want next.",
  "We review your experience against live and upcoming briefs.",
  "A specialist consultant arranges a confidential conversation.",
  "You are briefed, prepared and supported to offer.",
];

export const candidateAreasOfInterest = [
  "Pharmaceutical",
  "Biotechnology",
  "Medical Devices",
  "Life Sciences Consultancy",
  "Regulatory Affairs",
  "Clinical Research",
  "Quality Assurance",
  "Other",
] as const;

export const candidatesCta: CtaContent = {
  eyebrow: "Stay In Touch",
  heading: "Not Seeing the Right Role Yet?",
  body: "Register anyway. New life sciences briefs arrive every week and many are never publicly advertised — our registered candidates hear about them first.",
  primary: { label: "Submit Your Resume", href: "#resume-form" },
  secondary: { label: "Contact Our Team", href: "/contact" },
};

export const candidateTestimonial = {
  quote:
    "Clear, honest and genuinely consultative. I was briefed properly before every interview and the role was a real match for the direction I wanted.",
  name: "Priya Chandran",
  role: "Senior Scientist",
  company: "BioVenture Labs",
};
