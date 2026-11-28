"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { staff } from "@/db/schema";
import {
  endStaffSession,
  hashPassword,
  startStaffSession,
  verifyPassword,
} from "@/lib/auth";

export async function loginAction(formData: FormData): Promise<void> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    redirect("/admin?error=Enter+your+email+and+password");
  }

  try {
    const rows = await getDb().select().from(staff).where(eq(staff.email, email)).limit(1);
    const user = rows[0];

    if (user) {
      if (!verifyPassword(password, user.passwordHash)) {
        redirect("/admin?error=Invalid+email+or+password");
      }
      await startStaffSession({ id: user.id, email: user.email, name: user.name });
      redirect("/admin/dashboard");
    }

    const envEmail = (process.env.ADMIN_EMAIL ?? "admin@incentivecareers.com").toLowerCase();
    const envPassword = process.env.ADMIN_PASSWORD ?? "Incentive2026!";

    if (email === envEmail && password === envPassword) {
      const inserted = await getDb()
        .insert(staff)
        .values({
          name: "Incentive Careers Admin",
          email,
          passwordHash: hashPassword(password),
        })
        .onConflictDoNothing()
        .returning({ id: staff.id, name: staff.name });

      await startStaffSession({
        id: inserted[0]?.id ?? 1,
        email,
        name: inserted[0]?.name ?? "Incentive Careers Admin",
      });
      redirect("/admin/dashboard");
    }
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) throw error;
    console.error("[admin] login failure", error);
    redirect("/admin?error=Sign-in+is+temporarily+unavailable");
  }

  redirect("/admin?error=Invalid+email+or+password");
}

export async function logoutAction(): Promise<void> {
  await endStaffSession();
  redirect("/admin");
}
