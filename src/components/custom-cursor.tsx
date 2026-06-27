"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frameId = 0;

    const onMove = (event: MouseEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      setIsVisible(true);
    };

    const animate = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }

      frameId = requestAnimationFrame(animate);
    };

    const onOver = (event: MouseEvent) => {
      const el = event.target as HTMLElement | null;
      setIsPointer(
        !!el?.closest(
          "a, button, [role='button'], input, textarea, select, label, [data-cursor='pointer']"
        )
      );
    };

    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);
    const onLeave = () => setIsVisible(false);

    frameId = requestAnimationFrame(animate);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(frameId);
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  const arm = isPointer ? 18 : 12;

  return (
    <div
      ref={cursorRef}
      className={cn(
        "pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200",
        isVisible ? "opacity-100" : "opacity-0",
        isClicking && "scale-90"
      )}
    >
      <div
        className={cn(
          "absolute left-1/2 top-1/2 h-px -translate-x-1/2 -translate-y-1/2 bg-foreground transition-all duration-300 ease-out",
          isPointer ? "w-9 opacity-80" : "w-6 opacity-50"
        )}
        style={{ width: arm * 2 }}
      />
      <div
        className={cn(
          "absolute left-1/2 top-1/2 w-px -translate-x-1/2 -translate-y-1/2 bg-foreground transition-all duration-300 ease-out",
          isPointer ? "h-9 opacity-80" : "h-6 opacity-50"
        )}
        style={{ height: arm * 2 }}
      />
      <div
        className={cn(
          "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-foreground bg-background transition-all duration-300 ease-out",
          isPointer ? "h-4 w-4 bg-foreground" : "h-2.5 w-2.5"
        )}
      />
    </div>
  );
}
