"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState, type ReactNode } from "react";

export function GlassTip({
  label,
  side = "top",
  children,
}: {
  label: string;
  side?: "top" | "right";
  children: ReactNode;
}) {
  return (
    <span className="group/tip relative inline-flex">
      {children}
      <span
        className={cn(
          "pointer-events-none absolute z-20 whitespace-nowrap rounded-full px-2 py-1 text-[10px] text-white/90 opacity-0 shadow-lg transition delay-300 group-hover/tip:opacity-100 group-hover/tip:delay-300",
          "glass-sidebar",
          side === "top" && "bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2",
          side === "right" && "left-[calc(100%+8px)] top-1/2 -translate-y-1/2"
        )}
      >
        {label}
      </span>
    </span>
  );
}

export type MenuItem = { label: string; action: () => void };

export function openSpatialMenu(x: number, y: number, items: MenuItem[]) {
  window.dispatchEvent(
    new CustomEvent("spatial-menu", { detail: { x, y, items } })
  );
}

export function SpatialContextMenu() {
  const [menu, setMenu] = useState<{
    x: number;
    y: number;
    items: MenuItem[];
  } | null>(null);

  useEffect(() => {
    const onMenu = (event: Event) => {
      const detail = (event as CustomEvent).detail as {
        x: number;
        y: number;
        items: MenuItem[];
      };
      const pad = 12;
      const w = 200;
      const h = 48 + detail.items.length * 36;
      setMenu({
        ...detail,
        x: Math.min(detail.x, window.innerWidth - w - pad),
        y: Math.min(detail.y, window.innerHeight - h - pad),
      });
    };
    const close = () => setMenu(null);
    window.addEventListener("spatial-menu", onMenu);
    window.addEventListener("click", close);
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
    return () => {
      window.removeEventListener("spatial-menu", onMenu);
      window.removeEventListener("click", close);
    };
  }, []);

  if (!menu) return null;

  return (
    <div
      className="glass-window fixed z-[70] min-w-[180px] overflow-hidden rounded-[18px] py-1.5"
      style={{ left: menu.x, top: menu.y }}
      onClick={(event) => event.stopPropagation()}
    >
      {menu.items.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={() => {
            item.action();
            setMenu(null);
          }}
          className="block w-full px-3.5 py-2 text-left text-sm text-white/85 hover:bg-white/10"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
