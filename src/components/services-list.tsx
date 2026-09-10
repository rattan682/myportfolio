"use client";

import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { useState } from "react";

const GROUPS = [
  {
    n: "01",
    title: "Frontend",
    items: "React · Next.js · Tailwind CSS · Bootstrap",
  },
  {
    n: "02",
    title: "Backend",
    items: "Node.js · Express · Python · MongoDB · PostgreSQL",
  },
  {
    n: "03",
    title: "DevOps",
    items: "AWS · Docker · Prometheus · Grafana",
  },
  {
    n: "04",
    title: "Product",
    items: "Full-stack apps · ERP · E-commerce · Mobile",
  },
];

export function ServicesList() {
  const [open, setOpen] = useState<string | null>("01");

  return (
    <div>
      <p className="border-b-2 border-foreground px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2em]">
        What I do.
      </p>
      {GROUPS.map((group) => {
        const isOpen = open === group.n;
        return (
          <button
            key={group.n}
            type="button"
            onClick={() => setOpen(isOpen ? null : group.n)}
            className="flex w-full flex-col border-b-2 border-foreground text-left last:border-b-0"
          >
            <span className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="font-display text-lg font-bold uppercase tracking-tight sm:text-xl">
                <span className="mr-3 text-xs font-semibold tracking-[0.16em] opacity-50">
                  {group.n}
                </span>
                {group.title}
              </span>
              <Plus
                className={cn(
                  "size-4 shrink-0 transition-transform",
                  isOpen && "rotate-45"
                )}
                strokeWidth={2.5}
              />
            </span>
            {isOpen ? (
              <span className="px-4 pb-4 text-sm leading-relaxed text-foreground/70">
                {group.items}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
