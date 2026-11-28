export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export type Specialism = {
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
};

export type Feature = {
  icon: "depth" | "speed" | "budget" | "flex" | "shield" | "people";
  title: string;
  description: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  bullets?: string[];
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
};

export type HighlightCard = {
  label: string;
  value: string;
  description: string;
};

export type ServiceCard = {
  index: string;
  title: string;
  summary: string;
  bestFor: string;
  features: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
  placeholder?: boolean;
};

export type ImageRef = {
  src: string;
  alt: string;
};

export type CtaContent = {
  eyebrow: string;
  heading: string;
  body: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};
