"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function GlassPanel({
  children,
  className,
  delay = 0,
  hover = true,
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
  id?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ type: "spring", stiffness: 70, damping: 18, delay }}
      whileHover={
        reduce || !hover
          ? undefined
          : { y: -6, boxShadow: "0 30px 90px rgba(0,0,0,0.5), 0 0 56px rgba(140,190,255,0.12)" }
      }
      className={cn("glass rounded-[28px] p-6 sm:p-8", className)}
    >
      {children}
    </motion.section>
  );
}
