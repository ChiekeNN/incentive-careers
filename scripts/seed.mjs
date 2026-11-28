/**
 * Seed script — idempotent.
 * Usage: node scripts/seed.mjs
 * Requires DATABASE_URL in .env (loaded via dotenv).
 */
import "dotenv/config";
import { randomBytes, scryptSync } from "node:crypto";
import { Pool } from "pg";

const connectionString =
  process.env.DATABASE_URL ?? "postgresql://postgres:postgres@127.0.0.1:5432/app_db";

const adminEmail = (process.env.ADMIN_EMAIL ?? "admin@incentivecareers.com").toLowerCase();
const adminPassword = process.env.ADMIN_PASSWORD ?? "Incentive2026!";

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${hash}`;
}

const jobs = [
  {
    slug: "sr-director-clinical-call-center-operations",
    title: "Sr. Director of Clinical Call Center Operations",
    location: "San Francisco, CA",
    sector: "Clinical Research",
    employmentType: "Full-time",
    salaryRange: "$210,000 – $250,000",
    summary:
      "Lead a multi-site clinical call centre operation for a global CRO, owning patient support performance, quality and growth.",
    description:
      "Our client, a global clinical research organisation, is building a best-in-class patient engagement function. The Sr. Director of Clinical Call Center Operations will own the operational performance of clinical call centres supporting complex, global trials.\n\nThe role sits on the clinical operations leadership team and partners closely with sponsors, site networks and internal quality groups. You will be accountable for service levels, patient experience, regulatory compliance and the commercial performance of the function.\n\nThis is a visible leadership appointment with a clear path into broader operational ownership.",
    responsibilities: [
      "Lead clinical call centre operations across multiple sites and time zones.",
      "Own service level agreements, patient experience metrics and escalation pathways.",
      "Build the operational plan for capacity, training and technology investment.",
      "Partner with sponsors and study teams to align support models to protocol needs.",
      "Maintain inspection readiness and compliance with GCP and applicable regulations.",
      "Develop and coach operational leaders across the function.",
    ],
    requirements: [
      "10+ years in clinical operations, patient support or healthcare contact centre leadership.",
      "Direct experience of clinical trial delivery and GCP environments.",
      "Proven track record of scaling service operations across geographies.",
      "Strong commercial acumen and experience of budget ownership.",
      "Excellent stakeholder management with sponsor-facing confidence.",
    ],
    published: true,
  },
  {
    slug: "director-regulatory-affairs-cmc",
    title: "Director, Regulatory Affairs — CMC",
    location: "Boston, MA",
    sector: "Regulatory Affairs",
    employmentType: "Full-time",
    salaryRange: "$195,000 – $225,000",
    summary:
      "Lead CMC regulatory strategy for a late-stage biotech pipeline, including IND, BLA and post-approval submissions.",
    description:
      "A clinical-stage biotechnology company requires a Director of Regulatory Affairs with deep CMC expertise to lead strategy across its lead assets.\n\nYou will work closely with CMC, analytical development and manufacturing to shape submission-ready documentation and defend the regulatory position during agency interactions. The role reports to the VP Regulatory Affairs and has one direct report from day one, with scope to grow the function.\n\nHybrid working is available, with two to three days per week on site in Boston.",
    responsibilities: [
      "Define and execute CMC regulatory strategy for INDs, BLAs and lifecycle submissions.",
      "Author and review Module 3 content in partnership with technical teams.",
      "Lead agency meeting preparation and represent the company in interactions.",
      "Assess change control and comparability impacts across the programme.",
      "Maintain regulatory intelligence on relevant guidance and enforcement trends.",
    ],
    requirements: [
      "8+ years of regulatory affairs experience in biologics or advanced therapies.",
      "Hands-on CMC submission authorship and review experience.",
      "Experience of BLA or MAA filing and post-approval supplements.",
      "Science degree required; advanced degree preferred.",
      "Confident, solutions-focused communicator with cross-functional credibility.",
    ],
    published: true,
  },
  {
    slug: "senior-scientist-cell-therapy-process-development",
    title: "Senior Scientist, Cell Therapy Process Development",
    location: "San Diego, CA",
    sector: "Biotechnology",
    employmentType: "Full-time",
    salaryRange: "$150,000 – $175,000",
    summary:
      "Drive process development, scale-up and technical transfer for an autologous cell therapy platform entering pivotal development.",
    description:
      "An innovative cell therapy company is expanding its process development group ahead of a pivotal trial. We are seeking a Senior Scientist to lead upstream process development and technical transfer activities.\n\nYou will design and execute experiments, manage small-scale models and work closely with manufacturing to ensure robust, scalable processes. The role is primarily lab based with direct collaboration across MSAT, quality and clinical manufacturing.\n\nThe ideal candidate combines strong technical depth in primary cell culture with a pragmatic, documentation-first approach to development.",
    responsibilities: [
      "Design and execute process development studies for autologous cell therapy products.",
      "Lead technical transfer to GMP manufacturing and support process validation.",
      "Author protocols, reports and technical assessments in a regulated environment.",
      "Collaborate with analytical development to define critical quality attributes.",
      "Mentor junior scientists and contribute to the group's technical roadmap.",
    ],
    requirements: [
      "PhD in immunology, cell biology, bioengineering or equivalent experience.",
      "5+ years of process development experience in cell and gene therapy.",
      "Demonstrated experience of scale-up and technical transfer to GMP.",
      "Strong understanding of cGMP and ICH requirements.",
      "Hands-on, collaborative mindset with excellent written communication.",
    ],
    published: true,
  },
  {
    slug: "principal-quality-engineer-medical-devices",
    title: "Principal Quality Engineer, Medical Devices",
    location: "Remote, United States",
    sector: "Medical Devices",
    employmentType: "Full-time",
    salaryRange: "$145,000 – $170,000",
    summary:
      "Own design quality and risk management for a connected medical device portfolio under ISO 13485 and 21 CFR 820.",
    description:
      "A rapidly growing medical device manufacturer is hiring a Principal Quality Engineer to lead design quality across a connected device portfolio.\n\nYou will act as the quality voice through design controls, risk management and post-market surveillance, working alongside hardware, software and regulatory colleagues. The role is fully remote within the United States with occasional travel to manufacturing partners.\n\nThis is a hands-on principal role with significant influence over design decisions and supplier quality strategy.",
    responsibilities: [
      "Lead design control and risk management activities across new product development.",
      "Own DHF completeness and maintain compliance with FDA and EU MDR requirements.",
      "Drive CAPA, complaint investigation and post-market surveillance analytics.",
      "Partner with software teams on IEC 62304 and cybersecurity documentation.",
      "Lead supplier audits and quality agreements with contract manufacturers.",
    ],
    requirements: [
      "8+ years of quality engineering experience in medical devices.",
      "Deep knowledge of ISO 13485, ISO 14971 and 21 CFR 820.",
      "Experience with connected devices or software-enabled hardware.",
      "Lead auditor qualification preferred.",
      "Comfortable operating independently in a remote-first environment.",
    ],
    published: true,
  },
  {
    slug: "clinical-research-associate-cra-ii",
    title: "Clinical Research Associate (CRA II)",
    location: "New Jersey",
    sector: "Clinical Research",
    employmentType: "Contract",
    salaryRange: "$70 – $85 per hour",
    summary:
      "Monitor oncology trial sites across the Northeast for a sponsor with an expanding Phase II programme.",
    description:
      "We are supporting a mid-sized sponsor with an expanding oncology programme. Two CRA II positions are available on a 12-month contract, monitoring sites across New Jersey, Pennsylvania and New York.\n\nYou will act as the primary site contact, performing qualification, initiation, monitoring and close-out visits in line with ICH-GCP and the monitoring plan. Travel is expected at approximately 60% within the region.\n\nOncology monitoring experience is essential; previous sponsor or CRO experience is strongly preferred.",
    responsibilities: [
      "Conduct qualification, initiation, interim and close-out visits.",
      "Verify source data, resolve queries and assess protocol compliance.",
      "Maintain clear site communication and escalation documentation.",
      "Support investigators with protocol training and site processes.",
      "Contribute to monitoring plan development and site risk assessment.",
    ],
    requirements: [
      "2+ years of independent CRA monitoring experience.",
      "Oncology monitoring experience required.",
      "Working knowledge of ICH-GCP and applicable regulations.",
      "Willingness to travel approximately 60% regionally.",
      "Excellent attention to detail and written communication.",
    ],
    published: true,
  },
  {
    slug: "life-sciences-consultant-market-access",
    title: "Life Sciences Consultant — Market Access",
    location: "San Francisco, CA",
    sector: "Life Sciences Consultancy",
    employmentType: "Full-time",
    salaryRange: "$130,000 – $150,000",
    summary:
      "Join a specialist consultancy advising biopharma clients on pricing, reimbursement and launch strategy in the US market.",
    description:
      "A specialist life sciences consultancy is hiring a Consultant to join its market access practice. The team advises biopharma and medtech clients on pricing, reimbursement and launch readiness.\n\nYou will lead workstreams, build payer and health economic evidence, and present recommendations to client leadership. Strong analytical skills, clear written reasoning and an understanding of the US payer landscape are essential.\n\nThis is a hybrid role based in San Francisco with expected travel to client sites.",
    responsibilities: [
      "Lead project workstreams across pricing, reimbursement and launch strategy.",
      "Develop payer research programmes and value story materials.",
      "Build financial models and scenario analyses to support recommendations.",
      "Present findings to client leadership and facilitate workshops.",
      "Support business development through proposal writing.",
    ],
    requirements: [
      "4+ years in life sciences consulting, market access or payer strategy.",
      "Strong analytical and modelling skills, with excellent written output.",
      "Working knowledge of US payer and reimbursement mechanisms.",
      "Degree in life sciences, economics or a related discipline.",
      "Collaborative, client-facing style with the ability to lead small teams.",
    ],
    published: true,
  },
];

const pool = new Pool({ connectionString });

try {
  const passwordHash = hashPassword(adminPassword);
  await pool.query(
    `insert into staff (name, email, password_hash)
     values ($1, $2, $3)
     on conflict (email) do update set password_hash = excluded.password_hash`,
    ["Incentive Careers Admin", adminEmail, passwordHash],
  );
  console.log(`✓ staff account ready: ${adminEmail}`);

  let inserted = 0;
  for (const job of jobs) {
    const result = await pool.query(
      `insert into jobs
        (slug, title, location, sector, employment_type, salary_range, summary, description, responsibilities, requirements, published)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9::text[],$10::text[],$11)
       on conflict (slug) do nothing`,
      [
        job.slug,
        job.title,
        job.location,
        job.sector,
        job.employmentType,
        job.salaryRange,
        job.summary,
        job.description,
        job.responsibilities,
        job.requirements,
        job.published,
      ],
    );
    inserted += result.rowCount ?? 0;
  }
  console.log(`✓ jobs seeded (${inserted} new)`);

  const { rows } = await pool.query("select count(*)::int as count from jobs");
  console.log(`✓ total jobs in database: ${rows[0].count}`);
} catch (error) {
  console.error("Seed failed:", error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
