import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Logo } from "@/components/logo";
import { loginAction } from "@/app/admin/actions";
import { getStaffSession } from "@/lib/auth";
import { inputClasses } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Staff Login",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getStaffSession();
  if (session) redirect("/admin/dashboard");

  const { error } = await searchParams;

  return (
    <div className="grid min-h-[70vh] place-items-center bg-cream px-5 py-16">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-line bg-white p-8 shadow-card">
          <Logo />
          <h1 className="mt-8 text-2xl">Staff login</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Manage live vacancies, candidate resumes, employer briefs and newsletter
            subscribers.
          </p>

          {error ? (
            <p
              role="alert"
              className="mt-5 rounded-xl border border-accent/40 bg-accent-soft/50 px-4 py-3 text-sm text-[#7c3d1d]"
            >
              {error}
            </p>
          ) : null}

          <form action={loginAction} className="mt-6 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-email"
                className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-soft"
              >
                Email
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                required
                autoComplete="username"
                defaultValue="admin@incentivecareers.com"
                className={inputClasses}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-password"
                className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-soft"
              >
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className={inputClasses}
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-teal"
            >
              Sign in
            </button>
          </form>

          <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-muted">
            Demo credentials are seeded from <code className="text-ink">ADMIN_EMAIL</code> and{" "}
            <code className="text-ink">ADMIN_PASSWORD</code> in your environment file.
          </p>
        </div>
      </div>
    </div>
  );
}
