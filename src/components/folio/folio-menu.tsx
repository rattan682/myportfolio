"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export type FolioMenuItem = {
  href: string;
  label: string;
  id: string;
};

export function FolioMenu({
  open,
  onClose,
  items,
}: {
  open: boolean;
  onClose: () => void;
  items: FolioMenuItem[];
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.classList.add("folio-menu-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("folio-menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="folio-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.35 }}
        >
          <button type="button" className="folio-menu-backdrop" onClick={onClose} aria-label="Close menu" />
          <nav className="folio-menu-nav" aria-label="Sections">
            {items.map((item, i) => (
              <motion.a
                key={item.id}
                href={item.href}
                className="folio-menu-link"
                onClick={onClose}
                initial={reduce ? false : { opacity: 0, y: 48 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.55, ease, delay: reduce ? 0 : 0.06 * i }}
              >
                <span className="folio-menu-index">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </motion.a>
            ))}
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function MenuToggle({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className={cn("folio-menu-toggle", open && "is-open")}
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="folio-menu"
    >
      <span>{open ? "Close" : "Menu"}</span>
    </button>
  );
}