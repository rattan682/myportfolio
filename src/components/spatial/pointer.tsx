"use client";

import { useSpatial } from "@/components/spatial/spatial-context";
import { useEffect, useRef } from "react";

export function GazeTracker() {
  const { travelMode, airplane, asleep } = useSpatial();

  useEffect(() => {
    const root = document.documentElement;
    if (travelMode || airplane || asleep) {
      root.style.setProperty("--gaze-x", "0");
      root.style.setProperty("--gaze-y", "0");
      return;
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      root.style.setProperty(
        "--gaze-x",
        (event.clientX / window.innerWidth - 0.5).toFixed(4)
      );
      root.style.setProperty(
        "--gaze-y",
        (event.clientY / window.innerHeight - 0.5).toFixed(4)
      );
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [travelMode, airplane, asleep]);

  return null;
}

const HOVER_SEL =
  "a, button, [role='button'], input, textarea, select, summary, [data-spatial-hover]";

export function SpatialPointer() {
  const { travelMode, airplane, asleep, hidePointer } = useSpatial();
  const ring = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce || travelMode || airplane || asleep || hidePointer) {
      document.body.classList.remove("spatial-cursor");
      return;
    }

    document.body.classList.add("spatial-cursor");
    const el = ring.current;
    if (!el) return;
    let raf = 0;

    const move = (event: PointerEvent) => {
      pos.current.tx = event.clientX;
      pos.current.ty = event.clientY;
      el.dataset.pinch = event.buttons ? "1" : "0";
    };
    const down = () => {
      el.dataset.pinch = "1";
    };
    const up = () => {
      el.dataset.pinch = "0";
    };

    const tick = () => {
      pos.current.x += (pos.current.tx - pos.current.x) * 0.22;
      pos.current.y += (pos.current.ty - pos.current.y) * 0.22;
      el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;

      const under = document.elementFromPoint(pos.current.tx, pos.current.ty);
      const hit = under?.closest(HOVER_SEL);
      el.dataset.hover = hit ? "1" : "0";
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    raf = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("spatial-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      cancelAnimationFrame(raf);
    };
  }, [travelMode, airplane, asleep, hidePointer]);

  if (travelMode || airplane || asleep || hidePointer) return null;

  return (
    <div
      ref={ring}
      aria-hidden
      className="spatial-pointer pointer-events-none fixed left-0 top-0 z-[80] hidden -translate-x-1/2 -translate-y-1/2 md:block"
    />
  );
}

export function SpatialToast() {
  const { toast } = useSpatial();
  if (!toast) return null;

  return (
    <div className="glass-sidebar pointer-events-none fixed left-1/2 top-20 z-[60] -translate-x-1/2 rounded-full px-4 py-2 text-sm text-white">
      {toast}
    </div>
  );
}
