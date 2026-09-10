"use client";

import { SpatialOrnament } from "@/components/spatial/ornament";
import { openSpatialMenu } from "@/components/spatial/micro";
import { DEFAULT_APP_ORDER, useSpatial } from "@/components/spatial/spatial-context";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Calculator,
  Clock,
  CloudSun,
  Compass,
  Folder,
  Github,
  Image as ImageIcon,
  Layers,
  ListChecks,
  Mail,
  Music,
  PenLine,
  Settings,
  Sparkles,
  StickyNote,
  Wind,
} from "lucide-react";
import Link from "next/link";
import { useRef, type MouseEvent, type PointerEvent } from "react";

type AppDef = {
  id: string;
  label: string;
  icon: typeof Briefcase;
  href?: string;
  external?: boolean;
  onClick?: () => void;
};

export function HomeView({ onOpenWork }: { onOpenWork: () => void }) {
  const {
    openWindow,
    setOverlay,
    offset,
    scale,
    jiggle,
    setJiggle,
    appOrder,
    moveApp,
  } = useSpatial();
  const reduce = useReducedMotion();
  const dragId = useRef<string | null>(null);

  const catalog: Record<string, AppDef> = {
    work: { id: "work", label: "Work", icon: Briefcase, onClick: onOpenWork },
    mail: {
      id: "mail",
      label: "Mail",
      icon: Mail,
      onClick: () =>
        openWindow({ id: "contact", kind: "contact", title: "Mail" }),
    },
    clock: {
      id: "clock",
      label: "Clock",
      icon: Clock,
      onClick: () =>
        openWindow({ id: "clock", kind: "clock", title: "Clock", w: 320 }),
    },
    notes: {
      id: "notes",
      label: "Notes",
      icon: StickyNote,
      onClick: () =>
        openWindow({ id: "notes", kind: "notes", title: "Notes", w: 340 }),
    },
    calc: {
      id: "calc",
      label: "Calc",
      icon: Calculator,
      onClick: () =>
        openWindow({ id: "calc", kind: "calc", title: "Calc", w: 300 }),
    },
    settings: {
      id: "settings",
      label: "Settings",
      icon: Settings,
      onClick: () =>
        openWindow({
          id: "settings",
          kind: "settings",
          title: "Settings",
          w: 320,
        }),
    },
    breathe: {
      id: "breathe",
      label: "Breathe",
      icon: Wind,
      onClick: () =>
        openWindow({
          id: "breathe",
          kind: "breathe",
          title: "Breathe",
          w: 280,
        }),
    },
    draw: {
      id: "draw",
      label: "Draw",
      icon: PenLine,
      onClick: () =>
        openWindow({ id: "draw", kind: "draw", title: "Draw", w: 360 }),
    },
    photos: {
      id: "photos",
      label: "Photos",
      icon: ImageIcon,
      onClick: () =>
        openWindow({ id: "photos", kind: "photos", title: "Photos", w: 380, h: 500 }),
    },
    weather: {
      id: "weather",
      label: "Weather",
      icon: CloudSun,
      onClick: () =>
        openWindow({ id: "weather", kind: "weather", title: "Weather", w: 300 }),
    },
    music: {
      id: "music",
      label: "Music",
      icon: Music,
      onClick: () =>
        openWindow({ id: "music", kind: "music", title: "Music", w: 300 }),
    },
    remind: {
      id: "remind",
      label: "Reminders",
      icon: ListChecks,
      onClick: () =>
        openWindow({ id: "remind", kind: "remind", title: "Reminders", w: 320 }),
    },
    files: {
      id: "files",
      label: "Files",
      icon: Folder,
      onClick: () =>
        openWindow({ id: "files", kind: "files", title: "Files", w: 320 }),
    },
    level: {
      id: "level",
      label: "Level",
      icon: Compass,
      onClick: () =>
        openWindow({ id: "level", kind: "level", title: "Level", w: 280 }),
    },
    orb: {
      id: "orb",
      label: "Orb",
      icon: Sparkles,
      onClick: () =>
        openWindow({ id: "orb", kind: "orb", title: "Orb", w: 360, h: 420 }),
    },
    rooms: {
      id: "rooms",
      label: "Rooms",
      icon: Layers,
      onClick: () => setOverlay("env"),
    },
    blog: { id: "blog", label: "Blog", icon: BookOpen, href: "/blog" },
    github: {
      id: "github",
      label: "GitHub",
      icon: Github,
      href: DATA.contact.social.GitHub.url,
      external: true,
    },
  };

  const apps = (appOrder.length ? appOrder : DEFAULT_APP_ORDER)
    .map((id) => catalog[id])
    .filter(Boolean);

  return (
    <div className="flex min-h-dvh items-center justify-center px-4 pt-16">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, x: offset.x, y: offset.y, scale }}
        transition={{ type: "spring", stiffness: 80, damping: 18 }}
        className="flex flex-col items-center"
      >
        <div className="mt-2 flex max-w-xl flex-wrap justify-center gap-5">
          {apps.map((app, i) => (
            <HomeApp
              key={app.id}
              app={app}
              jiggle={jiggle}
              delay={i}
              onDragStart={() => {
                dragId.current = app.id;
              }}
              onDrop={(overId) => {
                if (dragId.current) moveApp(dragId.current, overId);
                dragId.current = null;
              }}
            />
          ))}
        </div>
        {jiggle ? (
          <button
            type="button"
            onClick={() => setJiggle(false)}
            className="mt-5 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-neutral-950"
          >
            Done
          </button>
        ) : (
          <SpatialOrnament />
        )}
      </motion.div>
    </div>
  );
}

function HomeApp({
  app,
  jiggle,
  delay,
  onDragStart,
  onDrop,
}: {
  app: AppDef;
  jiggle: boolean;
  delay: number;
  onDragStart: () => void;
  onDrop: (overId: string) => void;
}) {
  const hold = useRef(0);
  const didHold = useRef(false);
  const { setOverlay, setJiggle } = useSpatial();
  const Icon = app.icon;

  const menu = (x: number, y: number) => {
    openSpatialMenu(x, y, [
      {
        label: "Open",
        action: () => {
          if (app.href) window.open(app.href, app.external ? "_blank" : "_self");
          else app.onClick?.();
        },
      },
      { label: "Edit Home Screen", action: () => setJiggle(true) },
      ...(app.id === "rooms"
        ? [{ label: "Control Center", action: () => setOverlay("control") }]
        : []),
    ]);
  };

  const onPointerDown = (event: PointerEvent) => {
    didHold.current = false;
    if (jiggle) {
      onDragStart();
      event.currentTarget.setPointerCapture(event.pointerId);
      return;
    }
    hold.current = window.setTimeout(() => {
      didHold.current = true;
      menu(event.clientX, event.clientY);
    }, 480);
  };
  const onPointerUp = (event: PointerEvent) => {
    window.clearTimeout(hold.current);
    if (!jiggle) return;
    const under = document.elementFromPoint(event.clientX, event.clientY);
    const over = under?.closest("[data-app-id]") as HTMLElement | null;
    onDrop(over?.dataset.appId ?? app.id);
  };
  const cancelHold = () => window.clearTimeout(hold.current);
  const onContextMenu = (event: MouseEvent) => {
    event.preventDefault();
    menu(event.clientX, event.clientY);
  };

  const inner = (
    <>
      <span
        className={cn(
          "glass-tile flex size-[76px] items-center justify-center rounded-[22px] text-white shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition duration-200 group-hover:-translate-y-1.5 group-hover:scale-[1.08] group-active:scale-95",
          jiggle && "spatial-jiggle"
        )}
        style={jiggle ? { animationDelay: `${(delay % 5) * 40}ms` } : undefined}
      >
        <Icon className="size-7" />
      </span>
      <span className="mt-2 text-[12px] text-white/75">{app.label}</span>
    </>
  );

  const cls = "group flex w-[88px] flex-col items-center";

  if (app.href && !jiggle) {
    return (
      <Link
        href={app.href}
        target={app.external ? "_blank" : undefined}
        className={cls}
        data-app-id={app.id}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={cancelHold}
        onContextMenu={onContextMenu}
        onClick={(event) => {
          if (didHold.current) event.preventDefault();
        }}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      data-app-id={app.id}
      onClick={() => {
        if (jiggle || didHold.current) return;
        app.onClick?.();
      }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerLeave={cancelHold}
      onContextMenu={onContextMenu}
      className={cls}
    >
      {inner}
    </button>
  );
}
