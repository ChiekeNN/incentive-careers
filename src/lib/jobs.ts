import { and, asc, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { getDb } from "@/db";
import { jobs, type Job } from "@/db/schema";

export type JobFilters = {
  q?: string;
  sector?: string;
  location?: string;
};

export async function listPublishedJobs(filters: JobFilters = {}): Promise<Job[]> {
  const conditions: SQL[] = [eq(jobs.published, true)];

  if (filters.q && filters.q.trim().length > 0) {
    const term = `%${filters.q.trim()}%`;
    const search = or(
      ilike(jobs.title, term),
      ilike(jobs.summary, term),
      ilike(jobs.description, term),
      ilike(jobs.sector, term),
      ilike(jobs.location, term),
    );
    if (search) conditions.push(search);
  }
  if (filters.sector && filters.sector !== "all") {
    conditions.push(eq(jobs.sector, filters.sector));
  }
  if (filters.location && filters.location !== "all") {
    conditions.push(eq(jobs.location, filters.location));
  }

  return getDb()
    .select()
    .from(jobs)
    .where(and(...conditions))
    .orderBy(desc(jobs.createdAt));
}

export async function listAllJobs(): Promise<Job[]> {
  return getDb().select().from(jobs).orderBy(desc(jobs.createdAt));
}

export async function getJobBySlug(slug: string): Promise<Job | null> {
  const rows = await getDb().select().from(jobs).where(eq(jobs.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getJobById(id: number): Promise<Job | null> {
  const rows = await getDb().select().from(jobs).where(eq(jobs.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function getJobFilterOptions(): Promise<{
  sectors: string[];
  locations: string[];
}> {
  const rows = await getDb()
    .select({ sector: jobs.sector, location: jobs.location })
    .from(jobs)
    .where(eq(jobs.published, true))
    .orderBy(asc(jobs.sector));

  const sectors = Array.from(new Set(rows.map((row) => row.sector))).sort();
  const locations = Array.from(new Set(rows.map((row) => row.location))).sort();
  return { sectors, locations };
}
