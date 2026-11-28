"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { buttonClasses } from "@/components/ui";
import { SearchIcon } from "@/components/icons";

export function JobFilters({
  sectors,
  locations,
  resultCount,
}: {
  sectors: string[];
  locations: string[];
  resultCount: number;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const uid = useId();
  const [q, setQ] = useState(searchParams.get("q") ?? "");
  const [sector, setSector] = useState(searchParams.get("sector") ?? "all");
  const [location, setLocation] = useState(searchParams.get("location") ?? "all");

  function apply(next?: { q?: string; sector?: string; location?: string }) {
    const params = new URLSearchParams();
    const values = {
      q: next?.q ?? q,
      sector: next?.sector ?? sector,
      location: next?.location ?? location,
    };
    if (values.q.trim()) params.set("q", values.q.trim());
    if (values.sector !== "all") params.set("sector", values.sector);
    if (values.location !== "all") params.set("location", values.location);
    const query = params.toString();
    router.push(`/candidates${query ? `?${query}#live-jobs` : "#live-jobs"}`, { scroll: false });
  }

  function reset() {
    setQ("");
    setSector("all");
    setLocation("all");
    router.push("/candidates#live-jobs", { scroll: false });
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        apply();
      }}
      className="rounded-2xl border border-line bg-white p-4 sm:p-5"
      aria-label="Filter live jobs"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_auto]">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${uid}-q`}
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft"
          >
            Keyword
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-cream/60 px-3">
            <SearchIcon className="h-4 w-4 text-muted" />
            <input
              id={`${uid}-q`}
              name="q"
              type="search"
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Job title, skill or sector"
              className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-muted/60"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${uid}-sector`}
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft"
          >
            Sector
          </label>
          <select
            id={`${uid}-sector`}
            name="sector"
            value={sector}
            onChange={(event) => {
              setSector(event.target.value);
              apply({ sector: event.target.value });
            }}
            className="w-full rounded-xl border border-line bg-cream/60 px-3 py-2.5 text-sm text-ink outline-none focus:border-teal"
          >
            <option value="all">All sectors</option>
            {sectors.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${uid}-location`}
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft"
          >
            Location
          </label>
          <select
            id={`${uid}-location`}
            name="location"
            value={location}
            onChange={(event) => {
              setLocation(event.target.value);
              apply({ location: event.target.value });
            }}
            className="w-full rounded-xl border border-line bg-cream/60 px-3 py-2.5 text-sm text-ink outline-none focus:border-teal"
          >
            <option value="all">All locations</option>
            {locations.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end gap-2">
          <button type="submit" className={buttonClasses({ size: "md", className: "w-full sm:w-auto" })}>
            Search
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-full px-3 py-2.5 text-xs font-medium text-muted underline underline-offset-4 transition-colors hover:text-ink"
          >
            Clear
          </button>
        </div>
      </div>
      <p className="mt-3 text-xs text-muted" aria-live="polite">
        {resultCount} live {resultCount === 1 ? "role" : "roles"} matching your search.
      </p>
    </form>
  );
}
