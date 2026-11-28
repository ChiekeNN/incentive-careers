import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { requireStaff } from "@/lib/auth";
import { logoutAction } from "@/app/admin/actions";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const nav = [
  { label: "Dashboard", href: "/admin/dashboard" },
  { label: "Jobs", href: "/admin/jobs" },
  { label: "Inbox", href: "/admin/inbox" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await requireStaff();

  return (
    <div className="bg-sand/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-6">
            <Logo withTagline={false} />
            <nav aria-label="Admin" className="flex items-center gap-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-cream hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-xs text-muted">
              Signed in as <span className="font-medium text-ink">{session.email}</span>
            </p>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-full border border-line px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-cream"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
