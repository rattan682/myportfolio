"use client";

import { cn } from "@/lib/utils";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function FolioCursor() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    document.body.classList.add("folio-cursor-active");

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let visible = false;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible && ref.current) {
        visible = true;
        ref.current.style.opacity = "1";
      }
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      const hover = !!el?.closest(
        "a, button, [role='button'], [data-magnetic], input, textarea, select"
      );
      document.body.classList.toggle("folio-cursor-hover", hover);
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);

    return () => {
      cancelAnimationFrame(frame);
      document.body.classList.remove("folio-cursor-active", "folio-cursor-hover");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <div ref={ref} className="folio-cursor" aria-hidden>
      <span className="folio-cursor-ring" />
      <span className="folio-cursor-dot" />
    </div>
  );
}

export function Magnetic({
  children,
  className,
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    ref.current.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <span
      ref={ref}
      data-magnetic=""
      className={cn("folio-magnetic", className)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </span>
  );
}

export function HeroSignal() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 18, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 120, damping: 18, mass: 0.35 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 24;
      const ny = (e.clientY / window.innerHeight - 0.5) * 18;
      x.set(nx);
      y.set(ny);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce, x, y]);

  return (
    <div className="folio-hero-signal" aria-hidden>
      <motion.div
        className="folio-hero-signal-plate"
        style={reduce ? undefined : { x: sx, y: sy }}
      >
        <svg viewBox="0 0 320 320" className="folio-hero-signal-svg">
          <defs>
            <pattern id="folio-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                opacity="0.35"
              />
            </pattern>
          </defs>
          <rect width="320" height="320" fill="url(#folio-grid)" />
          <circle cx="160" cy="160" r="72" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="160" cy="160" r="4" fill="currentColor" />
          <path d="M 160 24 L 160 296" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
          <path d="M 24 160 L 296 160" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
        </svg>
        <div className="folio-hero-signal-readout">
          <span>build</span>
          <span>ship</span>
          <span>measure</span>
        </div>
      </motion.div>
    </div>
  );
}

export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 120,
    damping: 28,
    mass: 0.25,
  });

  if (reduce) return null;

  return (
    <motion.div
      className="folio-scroll-progress"
      aria-hidden
      style={{ scaleY, transformOrigin: "top center" }}
    />
  );
}

export function useSectionSpy(sectionIds: string[]) {
  const [active, setActive] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    const visible = new Map<string, number>();

    const observers = sectionIds
      .map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              visible.set(id, entry.intersectionRatio);
            } else {
              visible.delete(id);
            }

            let topId = "";
            let topRatio = 0;
            visible.forEach((ratio, key) => {
              if (ratio >= topRatio) {
                topRatio = ratio;
                topId = key;
              }
            });
            if (topId) setActive(topId);
          },
          { rootMargin: "-42% 0px -46% 0px", threshold: [0, 0.15, 0.4, 0.7] }
        );

        observer.observe(el);
        return observer;
      })
      .filter(Boolean) as IntersectionObserver[];

    return () => observers.forEach((observer) => observer.disconnect());
  }, [sectionIds]);

  return active;
}

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

export function PageEnter({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  if (reduce || !hydrated) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease }}
    >
      {children}
    </motion.div>
  );
}

export function LoadCurtain({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  if (reduce || !hydrated) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0.98 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease }}
    >
      {children}
    </motion.div>
  );
}