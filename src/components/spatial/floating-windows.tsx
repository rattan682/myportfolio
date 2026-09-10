"use client";

import { LookBar } from "@/components/spatial/dock";
import { ContactForm } from "@/components/spatial/contact-form";
import { openSpatialMenu } from "@/components/spatial/micro";
import { useSpatial } from "@/components/spatial/spatial-context";
import {
  BreatheApp,
  CalcApp,
  ClockApp,
  DrawApp,
  FilesApp,
  LevelApp,
  MusicApp,
  NotesApp,
  OrbApp,
  PhotosApp,
  RemindersApp,
  SettingsApp,
  WeatherApp,
} from "@/components/spatial/system-apps";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

export function FloatingWindows() {
  const { windows } = useSpatial();
  if (windows.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30">
      {windows.map((win) => (
        <FloatCard key={win.id} id={win.id} />
      ))}
    </div>
  );
}

function FloatCard({ id }: { id: string }) {
  const {
    windows,
    moveWindow,
    closeWindow,
    focusWindow,
    minimizeWindow,
    resizeWindow,
  } = useSpatial();
  const win = windows.find((item) => item.id === id);
  const drag = useRef(
    null as null | { x: number; y: number; ox: number; oy: number }
  );
  const resize = useRef(
    null as null | { x: number; y: number; w: number; h: number }
  );
  const [dragging, setDragging] = useState(false);

  if (!win || win.minimized) return null;

  const width = win.w ?? 360;
  const height = win.h;

  const onDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    focusWindow(win.id);
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      ox: win.x,
      oy: win.y,
    };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    moveWindow(
      win.id,
      drag.current.ox + event.clientX - drag.current.x,
      drag.current.oy + event.clientY - drag.current.y
    );
  };

  const onUp = () => {
    drag.current = null;
    setDragging(false);
  };

  const onResizeDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    focusWindow(win.id);
    resize.current = {
      x: event.clientX,
      y: event.clientY,
      w: width,
      h: height ?? 280,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onResizeMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!resize.current) return;
    resizeWindow(
      win.id,
      resize.current.w + event.clientX - resize.current.x,
      resize.current.h + event.clientY - resize.current.y
    );
  };

  const onResizeUp = () => {
    resize.current = null;
  };

  const topZ = Math.max(...windows.map((item) => item.z), 10);
  const closer = 0.94 + ((win.z - 10) / Math.max(1, topZ - 9)) * 0.08;

  return (
    <div
      className="pointer-events-auto group/win absolute left-1/2 top-1/2 pt-8"
      style={{
        width: `min(92vw, ${width}px)`,
        transform: `translate(calc(-50% + ${win.x}px), calc(-50% + ${win.y}px)) scale(${closer})`,
        zIndex: win.z,
      }}
      onPointerDown={() => focusWindow(win.id)}
      onContextMenu={(event) => {
        event.preventDefault();
        event.stopPropagation();
        openSpatialMenu(event.clientX, event.clientY, [
          { label: "Minimize", action: () => minimizeWindow(win.id) },
          { label: "Close", action: () => closeWindow(win.id) },
        ]);
      }}
    >
      <LookBar
        onClose={() => closeWindow(win.id)}
        onMinimize={() => minimizeWindow(win.id)}
      />
      <div
        className="glass-window spatial-tilt relative overflow-hidden rounded-[28px]"
        style={height ? { minHeight: height } : undefined}
      >
        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          className={cn(
            "flex items-center justify-between px-4 py-2.5",
            dragging ? "cursor-grabbing" : "cursor-grab"
          )}
        >
          <p className="text-sm font-medium text-white">{win.title}</p>
          <button
            type="button"
            aria-label="Close window"
            onPointerDown={(event) => {
              event.stopPropagation();
              closeWindow(win.id);
            }}
            className="relative z-10 rounded-full p-1 text-white/50 hover:bg-white/10 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>

        {win.kind === "contact" ? (
          <div className="px-4 pb-5">
            <p className="text-xs text-white/45">{DATA.contact.email}</p>
            <ContactForm />
          </div>
        ) : null}

        {win.kind === "project" ? (
          <div className="px-4 pb-5">
            {win.image ? (
              <div className="relative mb-3 h-36 overflow-hidden rounded-[18px] bg-black/30">
                <Image
                  src={win.image}
                  alt={win.title}
                  fill
                  className={
                    win.imageFit === "contain"
                      ? "object-contain p-4"
                      : "object-cover object-top"
                  }
                />
              </div>
            ) : null}
            <p className="text-sm leading-relaxed text-white/65">{win.body}</p>
            {win.href ? (
              <Link
                href={win.href}
                target="_blank"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-neutral-950"
              >
                Live
                <ArrowUpRight className="size-3" />
              </Link>
            ) : null}
          </div>
        ) : null}

        {win.kind === "orb" ? <OrbApp /> : null}

        {win.kind === "clock" ? <ClockApp /> : null}
        {win.kind === "notes" ? <NotesApp /> : null}
        {win.kind === "calc" ? <CalcApp /> : null}
        {win.kind === "settings" ? <SettingsApp /> : null}
        {win.kind === "breathe" ? <BreatheApp /> : null}
        {win.kind === "draw" ? <DrawApp /> : null}
        {win.kind === "photos" ? <PhotosApp /> : null}
        {win.kind === "weather" ? <WeatherApp /> : null}
        {win.kind === "music" ? <MusicApp /> : null}
        {win.kind === "remind" ? <RemindersApp /> : null}
        {win.kind === "files" ? <FilesApp /> : null}
        {win.kind === "level" ? <LevelApp /> : null}

        <button
          type="button"
          aria-label="Resize"
          onPointerDown={onResizeDown}
          onPointerMove={onResizeMove}
          onPointerUp={onResizeUp}
          onPointerCancel={onResizeUp}
          className="absolute bottom-1.5 right-1.5 size-4 cursor-nwse-resize opacity-0 transition group-hover/win:opacity-70"
        >
          <span className="block h-2.5 w-2.5 rounded-[2px] border-b-2 border-r-2 border-white/55" />
        </button>
      </div>
      <div className="mx-auto mt-2 h-[5px] w-14 rounded-full glass-grabber" />
    </div>
  );
}
