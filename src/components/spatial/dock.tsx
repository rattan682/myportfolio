"use client";

import { useSpatial } from "@/components/spatial/spatial-context";
import { cn } from "@/lib/utils";
import {
  Briefcase,
  Calculator,
  Clock,
  CloudSun,
  Compass,
  Folder,
  Image as ImageIcon,
  ListChecks,
  Mail,
  Music,
  PenLine,
  Settings,
  Sparkles,
  StickyNote,
  Wind,
} from "lucide-react";
import { useRef } from "react";

export function WindowDock() {
  const {
    windows,
    mainMinimized,
    setMainMinimized,
    restoreWindow,
    overlay,
    setOverlay,
  } = useSpatial();

  const pebbles = [
    ...(mainMinimized
      ? [{ id: "main", title: "Work", kind: "work" as const }]
      : []),
    ...windows
      .filter((item) => item.minimized)
      .map((item) => ({
        id: item.id,
        title: item.title,
        kind: item.kind,
      })),
  ];

  if (pebbles.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-end gap-3">
      {pebbles.map((pebble) => (
        <button
          key={pebble.id}
          type="button"
          title={pebble.title}
          onClick={() => {
            if (pebble.id === "main") setMainMinimized(false);
            else restoreWindow(pebble.id);
          }}
          className="group flex flex-col items-center"
        >
          <span className="glass-tile flex size-12 items-center justify-center rounded-[16px] text-white transition group-hover:-translate-y-1 group-hover:scale-110">
            {pebble.kind === "contact" ? (
              <Mail className="size-5" />
            ) : pebble.kind === "orb" ? (
              <Sparkles className="size-5" />
            ) : pebble.kind === "clock" ? (
              <Clock className="size-5" />
            ) : pebble.kind === "notes" ? (
              <StickyNote className="size-5" />
            ) : pebble.kind === "calc" ? (
              <Calculator className="size-5" />
            ) : pebble.kind === "settings" ? (
              <Settings className="size-5" />
            ) : pebble.kind === "breathe" ? (
              <Wind className="size-5" />
            ) : pebble.kind === "draw" ? (
              <PenLine className="size-5" />
            ) : pebble.kind === "photos" ? (
              <ImageIcon className="size-5" />
            ) : pebble.kind === "weather" ? (
              <CloudSun className="size-5" />
            ) : pebble.kind === "music" ? (
              <Music className="size-5" />
            ) : pebble.kind === "remind" ? (
              <ListChecks className="size-5" />
            ) : pebble.kind === "files" ? (
              <Folder className="size-5" />
            ) : pebble.kind === "level" ? (
              <Compass className="size-5" />
            ) : (
              <Briefcase className="size-5" />
            )}
          </span>
          <span className="mt-1 max-w-[72px] truncate text-[10px] text-white/60">
            {pebble.title}
          </span>
        </button>
      ))}
      <button
        type="button"
        onClick={() =>
          setOverlay(overlay === "switcher" ? null : "switcher")
        }
        className="mb-5 rounded-full px-2 text-[10px] tracking-wide text-white/40 hover:text-white/70"
      >
        Switch
      </button>
    </div>
  );
}

export function DigitalCrown() {
  const { scale, setScale, travelMode, asleep } = useSpatial();
  const start = useRef({ y: 0, scale: 1 });
  const moved = useRef(false);

  if (travelMode || asleep) return null;

  return (
    <div className="pointer-events-none fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 md:block">
      <div
        className="glass-sidebar pointer-events-auto flex h-36 w-8 cursor-ns-resize flex-col items-center justify-center rounded-full"
        title="Drag to zoom · click to reset"
        onClick={() => {
          if (!moved.current) setScale(1);
        }}
        onPointerDown={(event) => {
          moved.current = false;
          start.current.y = event.clientY;
          start.current.scale = scale;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          const dy = event.clientY - start.current.y;
          if (Math.abs(dy) > 4) moved.current = true;
          const delta = (start.current.y - event.clientY) / 180;
          setScale(Math.min(1.28, Math.max(0.72, start.current.scale + delta)));
        }}
      >
        <span className="h-10 w-3 rounded-full bg-white/25" />
        <span className="mt-2 text-[9px] text-white/40">
          {Math.round(scale * 100)}
        </span>
      </div>
    </div>
  );
}

export function LookBar({
  onClose,
  onMinimize,
  onExpand,
}: {
  onClose?: () => void;
  onMinimize?: () => void;
  onExpand?: () => void;
}) {
  return (
    <div
      className={cn(
        "absolute left-1/2 top-0 z-10 flex -translate-x-1/2 -translate-y-[130%] gap-1.5 rounded-full px-1.5 py-1",
        "glass-sidebar opacity-0 transition duration-200 group-hover/win:opacity-100"
      )}
    >
      {onClose ? (
        <button
          type="button"
          aria-label="Close"
          onPointerDown={(event) => {
            event.stopPropagation();
            onClose();
          }}
          className="size-3.5 rounded-full bg-[#ff5f57] shadow-sm"
        />
      ) : null}
      {onMinimize ? (
        <button
          type="button"
          aria-label="Minimize"
          onPointerDown={(event) => {
            event.stopPropagation();
            onMinimize();
          }}
          className="size-3.5 rounded-full bg-[#febc2e] shadow-sm"
        />
      ) : null}
      {onExpand ? (
        <button
          type="button"
          aria-label="Expand"
          onPointerDown={(event) => {
            event.stopPropagation();
            onExpand();
          }}
          className="size-3.5 rounded-full bg-[#28c840] shadow-sm"
        />
      ) : null}
    </div>
  );
}
