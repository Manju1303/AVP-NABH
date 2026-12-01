"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export function ServiceAccordions({ groups }: { groups: AccordionGroup[] }) {
  const [openId, setOpenId] = useState<string | null>(groups[0]?.id ?? null);

  return (
    <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
      {groups.map((grp) => {
        const isOpen = openId === grp.id;
        return (
          <div key={grp.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : grp.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-brand-soft/35"
            >
              <div>
                <h3 className="font-heading text-base font-bold text-ink">{grp.title}</h3>
                <p className="mt-0.5 text-xs text-ink-subtle">{grp.summary}</p>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brand-teal transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-border bg-brand-warm px-6 py-5">
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {grp.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
