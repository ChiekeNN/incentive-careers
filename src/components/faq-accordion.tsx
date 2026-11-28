"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/content/types";
import { PlusIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${uid}-panel-${index}`;
        const buttonId = `${uid}-button-${index}`;

        return (
          <div key={item.question} className="px-5 sm:px-6">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex w-full items-start justify-between gap-5 py-5 text-left"
              >
                <span className="font-serif text-[17px] leading-snug text-ink">
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-teal transition-transform duration-300",
                    isOpen && "rotate-45 border-teal/40 bg-teal-soft",
                  )}
                >
                  <PlusIcon className="h-3.5 w-3.5" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-10 text-sm leading-relaxed text-muted"
            >
              {item.answer}
              {item.placeholder ? (
                <span className="mt-2 block text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                  Placeholder answer — awaiting sign-off
                </span>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
