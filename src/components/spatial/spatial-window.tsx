"use client";

import { openSpatialMenu } from "@/components/spatial/micro";
import { LookBar } from "@/components/spatial/dock";
import { SpatialOrnament } from "@/components/spatial/ornament";
import { useSpatial } from "@/components/spatial/spatial-context";
import { cn } from "@/lib/utils";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";
import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

export function SpatialWindow({
  sidebar,
  children,
  className,
}: {
  sidebar: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const {
    offset,
    setOffset,
    scale,
    immersive,
    setImmersive,
    mainMinimized,
    setMainMinimized,
    travelMode,
    locked,
    recenter,
    setDragging: setDragGlobal,
    shareUrl,
  } = useSpatial();
  const lx = useMotionValue(180);
  const ly = useMotionValue(80);
  const specular = useMotionTemplate`radial-gradient(420px circle at ${lx}px ${ly}px, rgba(255,255,255,0.18), transparent 58%)`;
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(
    null
  );
  const lastTap = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [shake, setShake] = useState(false);

  if (mainMinimized) return null;

  const onMoveGlass = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    lx.set(event.clientX - rect.left);
    ly.set(event.clientY - rect.top);
  };

  const onGrabDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    if (locked) {
      setShake(true);
      window.setTimeout(() => setShake(false), 380);
      return;
    }
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      ox: offset.x,
      oy: offset.y,
    };
    setDragging(true);
    setDragGlobal(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onGrabMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!drag.current) return;
    setOffset({
      x: drag.current.ox + event.clientX - drag.current.x,
      y: drag.current.oy + event.clientY - drag.current.y,
    });
  };

  const onGrabUp = () => {
    const start = drag.current;
    drag.current = null;
    setDragging(false);
    setDragGlobal(false);
    if (!start) return;
    const dx = offset.x - start.ox;
    const dy = offset.y - start.oy;
    if (Math.hypot(dx, dy) < 8) {
      const now = Date.now();
      if (now - lastTap.current < 340) recenter();
      lastTap.current = now;
    }
    if (Math.hypot(offset.x, offset.y) < 42) setOffset({ x: 0, y: 0 });
  };

  return (
    <div className="flex min-h-dvh items-end justify-center px-3 pb-20 pt-16 sm:items-center sm:px-6 sm:pb-16 sm:pt-20">
      <motion.div
        initial={reduce || travelMode ? false : { opacity: 0.2, y: 18 }}
        animate={{
          opacity: 1,
          x: offset.x,
          y: offset.y,
          scale: immersive ? Math.max(scale, 1.08) : scale,
        }}
        transition={{ type: "spring", stiffness: 90, damping: 18 }}
        className={cn(
          "group/win relative flex w-full max-w-[1180px] flex-col-reverse items-stretch gap-3 md:flex-row md:items-center",
          shake && "spatial-shake"
        )}
        style={{ transformOrigin: "center center" }}
        onContextMenu={(event) => {
          event.preventDefault();
          openSpatialMenu(event.clientX, event.clientY, [
            { label: "Recenter", action: recenter },
            {
              label: immersive ? "Exit expand" : "Expand",
              action: () => setImmersive(!immersive),
            },
            { label: "Minimize", action: () => setMainMinimized(true) },
            {
              label: "Copy link",
              action: () => void shareUrl(),
            },
          ]);
        }}
      >
        {sidebar}
        <div className="relative flex min-w-0 flex-1 flex-col pt-8">
          <LookBar
            onMinimize={() => setMainMinimized(true)}
            onExpand={() => setImmersive(!immersive)}
          />
          <div
            onPointerMove={onMoveGlass}
            className={cn(
              "glass-window spatial-tilt relative flex overflow-hidden rounded-[36px]",
              immersive
                ? "h-[min(86dvh,820px)] min-h-[520px]"
                : "h-[min(68dvh,660px)] min-h-[460px]",
              className
            )}
          >
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[36px]"
              style={{ background: specular }}
            />
            <div className="relative flex min-h-0 w-full min-w-0 flex-1">
              {children}
            </div>
          </div>
          <button
            type="button"
            aria-label="Move window"
            onPointerDown={onGrabDown}
            onPointerMove={onGrabMove}
            onPointerUp={onGrabUp}
            onPointerCancel={onGrabUp}
            className={cn(
              "mx-auto mt-3 h-[6px] w-[84px] rounded-full glass-grabber transition",
              dragging ? "cursor-grabbing scale-110" : locked ? "cursor-default opacity-50" : "cursor-grab"
            )}
          />
          <div className="opacity-0 transition duration-300 group-hover/win:opacity-100 max-md:opacity-100">
            <SpatialOrnament />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
