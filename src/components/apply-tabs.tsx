"use client";

import { useId, useRef, useState } from "react";
import { ContactIcon, ResumeIcon } from "@/components/tab-icons";
import { VacancyForm } from "@/components/forms/vacancy-form";
import { ResumeForm } from "@/components/forms/resume-form";
import { cn } from "@/lib/utils";

type TabKey = "employer" | "candidate";

const tabs: Array<{ key: TabKey; label: string; hint: string }> = [
  { key: "employer", label: "I'm an Employer", hint: "Brief a vacancy" },
  { key: "candidate", label: "I'm a Candidate", hint: "Submit your resume" },
];

export function ApplyTabs() {
  const uid = useId();
  const [active, setActive] = useState<TabKey>("employer");
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const last = tabs.length - 1;
    let next = index;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    setActive(tabs[next].key);
    refs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose how you would like to get in touch"
        className="grid gap-3 rounded-2xl border border-line bg-white p-2 sm:grid-cols-2"
      >
        {tabs.map((tab, index) => {
          const selected = active === tab.key;
          return (
            <button
              key={tab.key}
              ref={(element) => {
                refs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${tab.key}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel-${tab.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.key)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-5 py-4 text-left transition-colors",
                selected
                  ? "bg-ink text-cream"
                  : "text-ink hover:bg-cream",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-full",
                  selected ? "bg-white/10 text-cream" : "bg-teal-soft text-teal",
                )}
              >
                {tab.key === "employer" ? (
                  <ContactIcon className="h-4 w-4" />
                ) : (
                  <ResumeIcon className="h-4 w-4" />
                )}
              </span>
              <span>
                <span className="block font-serif text-base leading-tight">{tab.label}</span>
                <span
                  className={cn(
                    "mt-0.5 block text-[11px] uppercase tracking-[0.14em]",
                    selected ? "text-cream/60" : "text-muted",
                  )}
                >
                  {tab.hint}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${uid}-panel-employer`}
        aria-labelledby={`${uid}-tab-employer`}
        hidden={active !== "employer"}
        className="mt-6"
      >
        {active === "employer" ? <VacancyForm /> : null}
      </div>
      <div
        role="tabpanel"
        id={`${uid}-panel-candidate`}
        aria-labelledby={`${uid}-tab-candidate`}
        hidden={active !== "candidate"}
        className="mt-6"
      >
        {active === "candidate" ? <ResumeForm /> : null}
      </div>
    </div>
  );
}
