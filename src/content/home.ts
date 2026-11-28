import type {
  CtaContent,
  Feature,
  ImageRef,
  ProcessStep,
  Specialism,
  Stat,
  Testimonial,
} from "./types";

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800`;

export const homeHero = {
  eyebrow: "Specialist Life Sciences Recruitment",
  heading: "Connecting Exceptional Talent to Science",
  subheading:
    "We identify, recruit, and deliver the talent that drives breakthroughs in pharma, biotech, medical devices, and consultancy — with precision, speed, and genuine industry insight.",
  primary: { label: "Start a Search", href: "/contact" },
  secondary: { label: "Submit Your Resume", href: "/candidates#resume-form" },
  scrollCue: "Discover our specialisms",
  image: {
    src: px(8442101),
    alt: "Two life sciences researchers in protective equipment reviewing samples in a modern laboratory",
  } satisfies ImageRef,
  trustNote: "Member of Sanford Rose Associates® — a global recruitment network",
};

export const homeStats: Stat[] = [
  { value: 500, suffix: "+", label: "Placements Made" },
  { value: 98, suffix: "%", label: "Client Retention Rate" },
  { value: 12, suffix: "+", label: "Years of Expertise" },
  { value: 4, suffix: "", label: "Core Specialisms" },
];

export const marqueeItems = [
  "Pharmaceutical",
  "Biotechnology",
  "Medical Devices",
  "Life Sciences Consultancy",
  "Regulatory Affairs",
  "Clinical Research",
  "Drug Development",
  "Quality Assurance",
];

export const homeWhoWeAre = {
  eyebrow: "Who We Are",
  heading: "Your Strategic Recruitment Partner in Life Sciences",
  paragraphs: [
    "Incentive Careers is a specialist life sciences recruitment firm and a member of Sanford Rose Associates®. For more than twelve years we have partnered with pharma, biotech, medical device and consultancy organisations to secure the people who move science forward.",
    "We work as an extension of your hiring team — scoping the brief properly, mapping the market thoroughly, and delivering shortlists that are ready to interview rather than simply available.",
  ],
  badge: {
    value: "12+",
    label: "Years of Specialist Recruitment Experience",
  },
  checklist: [
    "Authentic sector specialists with proven industry connections.",
    "CVs delivered quickly, professionally and precisely matched.",
    "Collaborative budget planning.",
    "Flexible placement options, from single hires to full project teams.",
  ],
  image: {
    src: px(8442366),
    alt: "Scientists analysing samples in a modern life sciences laboratory",
  } satisfies ImageRef,
  imageCaption: "Scientific precision, applied to hiring",
};

export const specialisms: Specialism[] = [
  {
    index: "01",
    title: "Pharmaceutical",
    description:
      "From drug discovery and clinical trials to regulatory affairs and commercial pharma, we place the specialists who keep development pipelines moving and products on market.",
    image: px(8533136),
    imageAlt: "Scientist holding vials of samples in a pharmaceutical laboratory",
    tags: ["Drug Discovery", "Clinical Trials", "Regulatory Affairs", "Commercial Pharma"],
  },
  {
    index: "02",
    title: "Biotechnology",
    description:
      "We support genomics, cell therapy, diagnostics and bioinformatics teams — from early-stage platform companies to established R&D groups scaling their scientific capability.",
    image: px(4031322),
    imageAlt: "Two scientists examining samples through a microscope in a biotech laboratory",
    tags: ["Genomics", "Cell Therapy", "Diagnostics", "Bioinformatics"],
  },
  {
    index: "03",
    title: "Medical Devices",
    description:
      "Engineering, regulatory, quality and commercial specialists for device manufacturers navigating design control, market access and post-market surveillance.",
    image: px(9259976),
    imageAlt: "A row of advanced medical electronic devices in a testing environment",
    tags: ["Design Engineering", "Regulatory", "Quality", "Commercial"],
  },
  {
    index: "04",
    title: "Consultancy",
    description:
      "Scientific, clinical and business advisors who help life sciences organisations translate strategy into evidence, and evidence into measurable commercial outcomes.",
    image: px(7433898),
    imageAlt: "Life sciences consultants presenting growth data in a boardroom meeting",
    tags: ["Scientific Advisory", "Clinical Advisory", "Business Strategy", "Market Access"],
  },
  {
    index: "05",
    title: "Regulatory Affairs",
    description:
      "Compliance specialists with the product knowledge and submission experience to de-risk approvals, defend filings and maintain inspection readiness across jurisdictions.",
    image: px(8533093),
    imageAlt: "Scientist reviewing chemical structures on a laptop in a laboratory",
    tags: ["Submissions", "CMC", "Labelling", "Compliance"],
  },
  {
    index: "06",
    title: "Clinical Research",
    description:
      "CRAs, clinical data managers and trial coordinators who deliver clean data, protect patients and hold trial timelines together across sponsor and site organisations.",
    image: px(9574556),
    imageAlt: "Clinical research scientist using a microscope in a laboratory",
    tags: ["CRA", "Data Management", "Trial Coordination", "Pharmacovigilance"],
  },
];

export const homeFeatures: Feature[] = [
  {
    icon: "depth",
    title: "Sector-Deep Expertise",
    description:
      "Consultants who have recruited inside your discipline, understand its language and can assess technical credibility without guesswork.",
  },
  {
    icon: "speed",
    title: "Speed Without Sacrifice",
    description:
      "A mapped, pre-qualified talent network means shortlists arrive in days — and every conversation has already been qualified.",
  },
  {
    icon: "budget",
    title: "Budgeted Collaboration",
    description:
      "We agree fees, timelines and expectations in writing before we start, so there are no surprises when the right candidate appears.",
  },
  {
    icon: "flex",
    title: "Flexible Placement Models",
    description:
      "Single hires, retained programmes, interim cover or full project teams — the engagement flexes around your hiring plan.",
  },
];

export const homeTrustBadge = {
  label: "Trusted by Leading Organisations",
  items: ["Pharma", "Biotech", "MedTech", "CROs"],
};

export const homeProcess = {
  eyebrow: "Our Methodology",
  heading: "A Process Built for Precision",
  intro:
    "Our proven 4-step search methodology is designed for technical markets where a good-looking CV is not the same as a credible candidate.",
  steps: [
    {
      number: "01",
      title: "Brief & Scope",
      description:
        "We interrogate the requirement with the hiring manager — the science, the team, the commercial reality and the non-negotiables.",
    },
    {
      number: "02",
      title: "Talent Search",
      description:
        "Targeted headhunting across our life sciences network and 40,000+ curated contacts, with market intelligence on availability and pay.",
    },
    {
      number: "03",
      title: "Shortlist & Review",
      description:
        "Structured screening on technical depth, motivation and cultural fit. You receive a concise shortlist with written rationale.",
    },
    {
      number: "04",
      title: "Placed & Supported",
      description:
        "Offer management, resignation support, onboarding check-ins and a guarantee period — we stay close after placement.",
    },
  ] satisfies ProcessStep[],
};

export const homeTestimonials: Testimonial[] = [
  {
    quote:
      "We briefed a complex regulatory affairs requirement and had a genuinely short, credible shortlist within two weeks. Every candidate had already been technically qualified.",
    name: "Sarah Reynolds",
    role: "Head of HR",
    company: "Global Pharma Group",
    rating: 5,
  },
  {
    quote:
      "What stood out was the technical fluency — they spoke our language, understood the device lifecycle and pushed back when a profile did not fit. That saved us weeks.",
    name: "James Mitchell",
    role: "CTO",
    company: "MedTech Innovations Ltd",
    rating: 5,
  },
  {
    quote:
      "As a candidate, the experience was exceptional. Clear communication at every stage, honest feedback and a role that genuinely matched what I wanted next.",
    name: "Priya Chandran",
    role: "Senior Scientist",
    company: "BioVenture Labs",
    rating: 5,
  },
];

export const homeCta: CtaContent = {
  eyebrow: "Next Step",
  heading: "Your Next Great Hire Starts Here",
  body: "Tell us what you are building. We will map the market, suggest a practical engagement model and agree the timeline before anything moves.",
  primary: { label: "Start a Conversation", href: "/contact" },
  secondary: { label: "Review Our Process", href: "/our-process" },
};
