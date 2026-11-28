import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { resumes } from "@/db/schema";
import { getStaffSession } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getStaffSession();
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ ok: false, message: "Invalid id" }, { status: 400 });
  }

  const rows = await getDb().select().from(resumes).where(eq(resumes.id, numericId)).limit(1);
  const resume = rows[0];
  if (!resume) {
    return NextResponse.json({ ok: false, message: "Not found" }, { status: 404 });
  }

  const bytes = Buffer.from(resume.fileData, "base64");
  return new Response(new Uint8Array(bytes), {
    headers: {
      "content-type": resume.fileType || "application/octet-stream",
      "content-disposition": `attachment; filename="${resume.fileName.replace(/"/g, "")}"`,
      "content-length": String(bytes.byteLength),
      "cache-control": "private, no-store",
    },
  });
}
