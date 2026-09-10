"use client";

import { cn } from "@/lib/utils";
import { MoreHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type MenuItem = {
  label: string;
  onSelect?: () => void;
  href?: string;
  danger?: boolean;
};

export function Menu({
  items,
  align = "right",
  up,
  className,
  children,
}: {
  items: MenuItem[];
  align?: "left" | "right";
  up?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <span ref={wrapRef} className={cn("relative inline-flex", className)}>
      <button
        type="button"
        aria-label="More"
        aria-expanded={open}
        onClick={(event) => {
          event.stopPropagation();
          setOpen((on) => !on);
        }}
        className={cn(
          "text-white/55 transition hover:text-white",
          open && "text-white"
        )}
      >
        {children ?? <MoreHorizontal className="size-[17px]" />}
      </button>

      {open ? (
        <span
          role="menu"
          className={cn(
            "am-menu absolute z-50 w-[188px] rounded-lg py-1",
            align === "right" ? "right-0" : "left-0",
            up ? "bottom-full mb-1.5" : "top-full mt-1.5"
          )}
        >
          {items.map((item) =>
            item.href ? (
              <a
                key={item.label}
                role="menuitem"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="block px-3 py-[5px] text-[13px] text-white/85 hover:bg-white/[0.09]"
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                role="menuitem"
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  item.onSelect?.();
                  setOpen(false);
                }}
                className={cn(
                  "block w-full px-3 py-[5px] text-left text-[13px] hover:bg-white/[0.09]",
                  item.danger ? "text-[var(--am-red)]" : "text-white/85"
                )}
              >
                {item.label}
              </button>
            )
          )}
        </span>
      ) : null}
    </span>
  );
}
