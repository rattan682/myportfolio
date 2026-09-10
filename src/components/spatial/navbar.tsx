"use client";

import { GlassTip } from "@/components/spatial/micro";
import { useSpatial } from "@/components/spatial/spatial-context";
import { cn } from "@/lib/utils";
import { BookOpen, Briefcase, Home, Search } from "lucide-react";
import Link from "next/link";
import type { ComponentType } from "react";

export type SpatialView = "search" | "home" | "work" | "blog";

const ITEMS: {
  id: SpatialView;
  label: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
}[] = [
  { id: "search", label: "Search", icon: Search },
  { id: "home", label: "Home", icon: Home, href: "/" },
  { id: "work", label: "Work", icon: Briefcase, href: "/" },
  { id: "blog", label: "Blog", icon: BookOpen, href: "/blog" },
];

export function SpatialNav({
  active,
  onSelect,
}: {
  active: SpatialView;
  onSelect?: (id: SpatialView) => void;
}) {
  const { overlay, setOverlay } = useSpatial();

  return (
    <nav
      aria-label="Primary"
      className="glass-sidebar flex shrink-0 items-center justify-around gap-1 rounded-[32px] px-2 py-2 md:w-[88px] md:flex-col md:justify-center md:gap-4 md:self-center md:rounded-[40px] md:px-1.5 md:py-5"
    >
      {ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.id === "search"
            ? overlay === "search"
            : active === item.id && overlay !== "search";
        const className = cn(
          "flex flex-col items-center gap-1 rounded-[22px] px-2 py-2 text-[11px] font-medium tracking-tight transition md:w-full",
          isActive ? "text-white" : "text-white/55 hover:text-white/85"
        );

        const inner = (
          <GlassTip label={item.label} side="right">
            <span className="flex flex-col items-center gap-1">
              <span
                className={cn(
                  "spatial-look flex size-10 items-center justify-center rounded-full transition",
                  isActive && "glass-recessed"
                )}
              >
                <Icon className="size-[18px]" />
              </span>
              {item.label}
            </span>
          </GlassTip>
        );

        if (item.id === "search") {
          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setOverlay(overlay === "search" ? null : "search")
              }
              className={className}
            >
              {inner}
            </button>
          );
        }

        if (item.id === "blog" || (item.href && active === "blog")) {
          return (
            <Link key={item.id} href={item.href ?? "/"} className={className}>
              {inner}
            </Link>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect?.(item.id)}
            className={className}
          >
            {inner}
          </button>
        );
      })}
    </nav>
  );
}
