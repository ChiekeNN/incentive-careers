import type {
  CtaContent,
  FaqItem,
  Feature,
  HighlightCard,
  ImageRef,
  ProcessStep,
  ServiceCard,
  Stat,
  Testimonial,
} from "./types";

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800`;

/* ---------------------------------- Clients --------------------------------- */

export const clientsHero = {
  eyebrow: "For Clients",
  heading: "Hire Life Sciences Talent With Confidence",
  subheading:
    "We partner with pharma, biotech, medical device and consultancy organisations to hire people who can defend their science. Clear briefs, mapped markets and shortlists worth interviewing.",
  primary: { label: "Brief a Vacancy", href: "/contact" },
  secondary: { label: "How We Work", href: "/our-process" },
  image: {
    src: px(7433844),
    alt: "Hiring team meeting with a specialist recruitment consultant",
  } satisfies ImageRef,
  highlights: [
    {
      label: "Time to shortlist",
      value: "5–10 days",
      description:
        "A screened, technically qualified shortlist from a qualified brief — not a CV dump.",
    },
    {
      label: "Talent network",
      value: "40,000+",
      description:
        "Curated life sciences contacts across pharma, biotech, devices and consultancy.",
    },
    {
      label: "Average retention",
      value: "98%",
      description:
        "Clients return to us for their next hire because the process stays predictable.",
    },
    {
      label: "Guarantee",
      value: "12 months",
      description:
        "Placement guarantee terms agreed in writing before the search begins.",
    },
  ] satisfies HighlightCard[],
};

export const clientsStats: Stat[] = [
  { value: 500, suffix: "+", label: "Specialists Placed" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 40, suffix: "K+", label: "Curated Contacts" },
  { value: 12, suffix: "+", label: "Years in Life Sciences" },
];

export const clientsSpecialisms = [
  {
    title: "Pharmaceutical & Biotech",
    description:
      "Discovery scientists, clinical development leads, CMC specialists and commercial leaders for organisations at every stage of the pipeline.",
    points: ["R&D and discovery", "Clinical development", "CMC and manufacturing"],
  },
  {
    title: "Medical Devices & Diagnostics",
    description:
      "Design, quality, regulatory and market access professionals who understand IEC 62304, ISO 13485 and the realities of device commercialisation.",
    points: ["Design and systems", "Quality and regulatory", "Market access"],
  },
  {
    title: "Life Sciences Consultancy & CRO",
    description:
      "Scientific, clinical and business advisors alongside CRO delivery specialists — from proposal strategy to trial operations.",
    points: ["Scientific advisory", "Clinical operations", "Commercial strategy"],
  },
];

export const partnerQuestions = {
  eyebrow: "Selection Framework",
  heading: "4 Questions to Select the RIGHT Partner",
  intro:
    "A recruitment partner should be assessed on evidence, not adjectives. These are the questions we are happy to answer before you engage anyone.",
  questions: [
    {
      number: "01",
      question: "Do they actually specialise?",
      answer:
        "Ask for recent placements in your exact discipline and level. A partner who cannot name the last three regulatory affairs hires they made is a generalist with a life sciences page.",
    },
    {
      number: "02",
      question: "How will they find the passive market?",
      answer:
        "The best candidates are rarely applying. Ask how the market will be mapped, which channels will be used and how many relevant professionals they can reach in week one.",
    },
    {
      number: "03",
      question: "What is agreed before the search starts?",
      answer:
        "Fees, timelines, shortlist size, screening depth and guarantee terms should all be in writing. Clarity at the brief stage prevents debates at offer stage.",
    },
    {
      number: "04",
      question: "How is technical quality assessed?",
      answer:
        "Ask what a screening interview covers, whether written rationale is provided and what happens when a shortlisted candidate is challenged on technical depth.",
    },
  ],
};

export const contactsBand = {
  label: "40,000+",
  heading: "Life sciences contacts we can reach on your behalf",
  body: "Our network is maintained deliberately, not scraped. Every contact is tagged by discipline, seniority and location so a search starts with the right audience rather than a broad keyword match.",
  points: [
    "Discipline-tagged talent maps",
    "Passive and active candidates",
    "US-wide coverage with global reach via Sanford Rose Associates®",
  ],
};

export const clientsWhyStay: Feature[] = [
  {
    icon: "depth",
    title: "Technical credibility",
    description:
      "We can hold a conversation about your science, which means fewer wasted interviews and clearer shortlist rationale.",
  },
  {
    icon: "budget",
    title: "Predictable commercials",
    description:
      "Retained, contingent and project models priced transparently and agreed before the search starts.",
  },
  {
    icon: "speed",
    title: "Responsive delivery",
    description:
      "A live shortlist within days, weekly progress updates and no silence between brief and placement.",
  },
  {
    icon: "shield",
    title: "Confidential by default",
    description:
      "Discreet searches for confidential replacements and leadership hires, with controlled candidate disclosure.",
  },
];

export const clientsProcess: ProcessStep[] = [
  {
    number: "01",
    title: "Deep Brief",
    description:
      "A structured consultation with the hiring manager to understand the science, the team and the commercial drivers behind the role.",
  },
  {
    number: "02",
    title: "Talent Mapping",
    description:
      "Market mapping, targeted headhunting and a written search strategy with a named consultant and agreed milestones.",
  },
  {
    number: "03",
    title: "Screened Shortlist",
    description:
      "Technical and behavioural screening, referencing checks and a concise shortlist with written recommendations.",
  },
  {
    number: "04",
    title: "Offer & Placement",
    description:
      "Interview coordination, offer management and post-placement follow-up through the guarantee period.",
  },
];

export const clientsTestimonials: Testimonial[] = [
  {
    quote:
      "The shortlist was small, well-reasoned and accurate. Two of the three candidates reached final stage, and the hire is still with us three years later.",
    name: "Sarah Reynolds",
    role: "Head of HR",
    company: "Global Pharma Group",
    rating: 5,
  },
  {
    quote:
      "They challenged our brief, which at the time was frustrating and in hindsight was exactly what we needed. The replacement hire was stronger than the original role.",
    name: "James Mitchell",
    role: "CTO",
    company: "MedTech Innovations Ltd",
    rating: 5,
  },
  {
    quote:
      "Budget, timelines and shortlist size were agreed up front. Six weeks later we had two hires and no surprises on the invoice.",
    name: "Daniel Osei",
    role: "Director of Clinical Operations",
    company: "Northline Bio",
    rating: 5,
  },
];

export const clientsCta: CtaContent = {
  eyebrow: "Start a search",
  heading: "Let's Talk About Your Hiring Plan",
  body: "Share the role, the timeline and the budget. We will come back with a practical search plan and an honest view of the market.",
  primary: { label: "Brief a Vacancy", href: "/apply-here" },
  secondary: { label: "Contact Us", href: "/contact" },
};

/* --------------------------------- Process ---------------------------------- */

export const processHero = {
  eyebrow: "Our Process",
  heading: "A Consultative Search, Start to Finish",
  subheading:
    "Every search begins with a conversation, not a job description. We sit down with the hiring manager to understand the science, the team, the pressures and what success actually looks like in twelve months.",
  image: {
    src: px(7643998),
    alt: "Recruitment consultant in conversation with a hiring team",
  } satisfies ImageRef,
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Deep Brief",
    description:
      "We spend time with the hiring manager and, where useful, the wider team. The conversation goes beyond the job description to the reason the role exists, the technical judgements the hire must make and the trade-offs you are willing to accept.",
    bullets: [
      "Structured brief covering science, team and commercial context",
      "Agreed success criteria and interview scorecard",
      "Written search strategy with timelines and fee structure",
    ],
  },
  {
    number: "02",
    title: "Story & Sourcing",
    description:
      "We build the candidate-facing story — why this role, why now, why your organisation — then take it directly to the market through targeted headhunting, our curated network and selective advertising.",
    bullets: [
      "Market map of relevant organisations and reporting lines",
      "Direct approach to passive specialists in your discipline",
      "Live market intelligence on availability and compensation",
    ],
  },
  {
    number: "03",
    title: "Screened Shortlist",
    description:
      "Every candidate is interviewed by a consultant who understands the discipline. You receive a concise shortlist with a written assessment of technical depth, motivation and fit — and honest reasons behind every exclusion.",
    bullets: [
      "Technical and behavioural screening interviews",
      "CV formatting, referencing and right-to-work checks",
      "Shortlist pack with rationale and any risks flagged",
    ],
  },
  {
    number: "04",
    title: "Drive to Completion",
    description:
      "We coordinate interviews, debrief both sides, manage offer expectations and stay close through resignation and onboarding. The search is not finished until the person is productive in the role.",
    bullets: [
      "Interview scheduling and candidate preparation",
      "Offer negotiation and counter-offer support",
      "Onboarding check-ins and guarantee period monitoring",
    ],
  },
];

export const processFaqs: FaqItem[] = [
  {
    question: "How are your fees structured?",
    answer:
      "Placeholder — for review. We offer retained, contingent and project-based engagement models. Contingent searches are typically a percentage of first-year base salary, retained assignments are staged across the search, and project teams are quoted as a fixed programme fee. Exact terms are confirmed in writing before work begins.",
    placeholder: true,
  },
  {
    question: "How quickly can you deliver a shortlist?",
    answer:
      "Placeholder — for review. For a well-defined brief within our core specialisms, a first screened shortlist usually arrives within five to ten business days. Highly specialist or senior leadership searches typically take two to three weeks for the first slate.",
    placeholder: true,
  },
  {
    question: "Do you require exclusivity?",
    answer:
      "Placeholder — for review. Retained searches are exclusive by design so that the market receives one consistent message. Contingent work is non-exclusive, although most clients choose to limit the number of agencies engaged on a single role.",
    placeholder: true,
  },
  {
    question: "How do you handle confidential searches?",
    answer:
      "Placeholder — for review. Confidential or replacement searches are run discreetly: candidate approaches never name the client unless permission is given, and we agree a disclosure protocol with you at brief stage.",
    placeholder: true,
  },
  {
    question: "What does your guarantee cover?",
    answer:
      "Placeholder — for review. Placements are covered by a guarantee period agreed before the search starts, typically six to twelve months depending on the model. If a placement leaves within that period we re-run the search at no additional fee.",
    placeholder: true,
  },
  {
    question: "What happens after the placement?",
    answer:
      "Placeholder — for review. We check in with both client and candidate at regular intervals through onboarding, help resolve early friction and provide market feedback so the next hire is even more precise.",
    placeholder: true,
  },
];

export const processCta: CtaContent = {
  eyebrow: "Talk it through",
  heading: "See How the Process Would Work for You",
  body: "Bring us a live requirement or a role you are planning for later in the year. We will explain exactly how the search would run.",
  primary: { label: "Talk to Our Team", href: "/contact" },
  secondary: { label: "Submit Your Resume", href: "/candidates" },
};

/* --------------------------------- Services -------------------------------- */

export const servicesHero = {
  eyebrow: "Services",
  heading: "Engagement Models Built Around Your Hiring Plan",
  subheading:
    "One requirement or a full project team, an urgent replacement or a confidential leadership search — we flex the engagement rather than forcing your plan into a single fee model.",
  note: "Placeholder service copy — pending client review.",
};

export const serviceCards: ServiceCard[] = [
  {
    index: "01",
    title: "Retained Search",
    summary:
      "A dedicated, exclusive search for senior, confidential or hard-to-fill roles where the market needs a considered approach rather than a job advert.",
    bestFor: "Director-level and above, confidential replacements, scarce technical specialists",
    features: [
      "Named consultant and agreed milestones",
      "Full market map and written search strategy",
      "Structured shortlist with technical rationale",
      "Guarantee period agreed in writing",
    ],
  },
  {
    index: "02",
    title: "Contingent Search",
    summary:
      "Success-based recruiting for defined roles where speed and reach matter. You pay on placement, with the same screening discipline as a retained brief.",
    bestFor: "Individual contributor hires, team backfill, planned growth",
    features: [
      "Agreed shortlist within 5–10 business days",
      "Access to our curated life sciences network",
      "Screening and CV preparation included",
      "Transparent, success-based fee",
    ],
  },
  {
    index: "03",
    title: "Project Team Hiring",
    summary:
      "A coordinated hiring programme for launches, trials, scale-ups or capability builds — multiple roles run as a single, reported project.",
    bestFor: "Clinical trial mobilisation, manufacturing scale-up, new site or function builds",
    features: [
      "Workforce plan and phased hiring roadmap",
      "Consistent screening across every role",
      "Weekly programme reporting",
      "Fixed programme fee or per-hire blend",
    ],
  },
];

export const engagementSection = {
  eyebrow: "How We're Engaged",
  heading: "Three Simple Steps Before Any Search Begins",
  steps: [
    {
      number: "01",
      title: "Discovery call",
      description:
        "A 30-minute conversation about the role, the team, the timeline and the market. No fee, no obligation.",
    },
    {
      number: "02",
      title: "Written proposal",
      description:
        "A short proposal covering the recommended model, fee, shortlist expectations, timeline and guarantee.",
    },
    {
      number: "03",
      title: "Search launched",
      description:
        "Once agreed, we map the market and begin approaching candidates, with progress updates at every milestone.",
    },
  ],
};

export const servicesCta: CtaContent = {
  eyebrow: "Next step",
  heading: "Not Sure Which Model Fits?",
  body: "Tell us the role and the constraints. We will recommend the engagement that gives you the best outcome for the budget.",
  primary: { label: "Request a Proposal", href: "/contact" },
  secondary: { label: "See Our Process", href: "/our-process" },
};

/* ---------------------------------- Contact -------------------------------- */

export const contactHero = {
  eyebrow: "Get In Touch",
  heading: "Let's Start a Conversation",
  subheading:
    "Whether you're looking to hire exceptional life sciences talent or exploring your next career move — our team is ready to help.",
  detailHeading: "Direct lines",
  note: "Member of Sanford Rose Associates®",
  networkNote:
    "Incentive Careers is part of a global network of specialist recruitment offices across North America, Europe, Asia and emerging markets.",
};

export const contactTeaser = {
  eyebrow: "How we deliver",
  heading: "Our proven 4-step search methodology",
  body: "Learn how our proven 4-step search methodology delivers the right candidate every time — from the deep brief through to post-placement support.",
  href: "/our-process",
  label: "Explore Our Process",
};

export const contactFaqs: FaqItem[] = [
  {
    question: "How quickly will I hear back?",
    answer:
      "We aim to reply to every enquiry within one business day. Urgent hiring requirements are usually acknowledged the same day.",
  },
  {
    question: "Can I send a CV without a specific role in mind?",
    answer:
      "Yes. Registering your interest means we can approach you first when a matching brief arrives, including confidential searches.",
  },
];

/* --------------------------------- Apply Here ------------------------------- */

export const applyHero = {
  eyebrow: "Apply Here",
  heading: "One Place to Start",
  subheading:
    "Employers can brief a vacancy, candidates can submit a resume. Both routes reach the same specialist team in San Francisco — and both receive a response within one business day.",
  note: "Placeholder copy on this combined page — pending client review.",
};

export const applyCta: CtaContent = {
  eyebrow: "Need to talk instead?",
  heading: "Prefer a Direct Conversation?",
  body: "Call the team on (415) 287-1902 or email info@incentivecareers.com. Office hours are Monday to Friday, 8:00am – 6:00pm PT.",
  primary: { label: "Contact Us", href: "/contact" },
  secondary: { label: "See Our Process", href: "/our-process" },
};
