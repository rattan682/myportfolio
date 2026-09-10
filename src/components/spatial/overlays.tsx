"use client";

import { DATA } from "@/data/resume";
import { useSpatial, type EnvironmentId } from "@/components/spatial/spatial-context";
import { cn } from "@/lib/utils";
import {
  BellOff,
  Camera,
  CarFront,
  Contrast,
  Crosshair,
  Lock,
  Mail,
  Mic,
  Moon,
  Plane,
  Power,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

const ENVIRONMENTS: { id: EnvironmentId; label: string; hint: string }[] = [
  { id: "lounge", label: "Lounge", hint: "Room" },
  { id: "dusk", label: "Dusk", hint: "Warm" },
  { id: "void", label: "Void", hint: "Dark" },
];

export function SpatialOverlays() {
  const { overlay, setOverlay } = useSpatial();
  if (!overlay) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-black/35"
        onClick={() => setOverlay(null)}
      />
      {overlay === "search" ? <SearchPanel /> : null}
      {overlay === "env" ? <EnvPanel /> : null}
      {overlay === "share" ? <SharePanel /> : null}
      {overlay === "control" ? <ControlPanel /> : null}
      {overlay === "switcher" ? <SwitcherPanel /> : null}
      {overlay === "help" ? <HelpPanel /> : null}
      {overlay === "notify" ? <NotifyPanel /> : null}
    </div>
  );
}

function SearchPanel() {
  const { setOverlay, requestFocusItem, openWindow } = useSpatial();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [listening, setListening] = useState(false);
  const [active, setActive] = useState(0);
  const recRef = useRef<{ stop: () => void } | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const apps = [
      { id: "app-clock", title: "Clock", subtitle: "Timer and stopwatch" },
      { id: "app-notes", title: "Notes", subtitle: "Scratch pad" },
      { id: "app-calc", title: "Calc", subtitle: "Calculator" },
      { id: "app-settings", title: "Settings", subtitle: "Display, pointer" },
      { id: "app-breathe", title: "Breathe", subtitle: "In and out" },
      { id: "app-draw", title: "Draw", subtitle: "Scribble" },
      { id: "app-photos", title: "Photos", subtitle: "Shots" },
      { id: "app-weather", title: "Weather", subtitle: "Outside" },
      { id: "app-music", title: "Music", subtitle: "Now playing" },
      { id: "app-remind", title: "Reminders", subtitle: "List" },
      { id: "app-files", title: "Files", subtitle: "Captures" },
      { id: "app-level", title: "Level", subtitle: "Horizon" },
      { id: "app-orb", title: "Orb", subtitle: "Volume" },
    ];
    const rows = [
      ...apps,
      {
        id: "rattan",
        title: DATA.name,
        subtitle: `Full Stack Developer · ${DATA.location}`,
      },
      ...DATA.work.map((job) => ({
        id: job.company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        title: job.company,
        subtitle: `${job.title} · ${job.start} – ${job.end}`,
      })),
      ...DATA.projects.map((project) => ({
        id: project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        title: project.title,
        subtitle: project.technologies.slice(0, 3).join(" · "),
      })),
    ];
    if (!q) return rows.slice(0, 8);
    return rows.filter(
      (row) =>
        row.title.toLowerCase().includes(q) ||
        row.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  const openRow = (id: string) => {
    if (id.startsWith("app-")) {
      const kind = id.slice(4) as
        | "clock"
        | "notes"
        | "calc"
        | "settings"
        | "breathe"
        | "draw"
        | "photos"
        | "weather"
        | "music"
        | "remind"
        | "files"
        | "level"
        | "orb";
      const titles: Record<typeof kind, string> = {
        clock: "Clock",
        notes: "Notes",
        calc: "Calc",
        settings: "Settings",
        breathe: "Breathe",
        draw: "Draw",
        photos: "Photos",
        weather: "Weather",
        music: "Music",
        remind: "Reminders",
        files: "Files",
        level: "Level",
        orb: "Orb",
      };
      openWindow({ id: kind, kind, title: titles[kind] });
      setOverlay(null);
      return;
    }
    requestFocusItem(id);
    if (window.location.pathname !== "/") {
      router.push(`/?focus=${id}`);
    }
    setOverlay(null);
  };

  const onKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.min(results.length - 1, i + 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    }
    if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      openRow(results[active].id);
    }
  };

  const canHear =
    typeof window !== "undefined" &&
    Boolean(
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition
    );

  const dictate = () => {
    const Speech =
      (
        window as unknown as {
          SpeechRecognition?: new () => SpeechRec;
          webkitSpeechRecognition?: new () => SpeechRec;
        }
      ).SpeechRecognition ||
      (
        window as unknown as { webkitSpeechRecognition?: new () => SpeechRec }
      ).webkitSpeechRecognition;
    if (!Speech) return;
    recRef.current?.stop();
    const rec = new Speech();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.onresult = (event) => {
      const text = event.results[0]?.[0]?.transcript ?? "";
      if (text) setQuery(text);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  return (
    <div className="glass-window relative w-full max-w-lg rounded-[28px] p-4">
      <label className="glass-recessed flex items-center gap-2 rounded-full px-4 py-3">
        <Search className="size-4 text-white/40" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKey}
          placeholder={listening ? "Listening…" : "Search"}
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear"
            onClick={() => setQuery("")}
            className="text-white/40 hover:text-white"
          >
            <X className="size-3.5" />
          </button>
        ) : canHear ? (
          <button
            type="button"
            aria-label="Dictate"
            onClick={dictate}
            className={cn("text-white/40 hover:text-white", listening && "text-red-400")}
          >
            <Mic className="size-3.5" />
          </button>
        ) : null}
        <kbd className="hidden rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] text-white/45 sm:inline">
          esc
        </kbd>
      </label>
      <ul className="mt-3 max-h-72 space-y-1 overflow-y-auto">
        {results.map((row, i) => (
          <li key={row.id}>
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onClick={() => openRow(row.id)}
              className={cn(
                "flex w-full flex-col rounded-[16px] px-3 py-2.5 text-left",
                i === active ? "glass-recessed" : "hover:bg-white/10"
              )}
            >
              <span className="text-sm text-white">{row.title}</span>
              <span className="text-[11px] text-white/45">{row.subtitle}</span>
            </button>
          </li>
        ))}
        {results.length === 0 ? (
          <li className="px-3 py-6 text-sm text-white/40">No matches.</li>
        ) : null}
      </ul>
    </div>
  );
}

type SpeechRec = {
  lang: string;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};

function EnvPanel() {
  const { env, setEnv, setOverlay } = useSpatial();

  return (
    <div className="glass-window relative w-full max-w-md rounded-[28px] p-5">
      <h2 className="text-lg font-semibold text-white">Environments</h2>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {ENVIRONMENTS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setEnv(item.id);
              setOverlay(null);
            }}
            className={cn(
              "rounded-[20px] px-2 py-4 text-center transition",
              env === item.id ? "glass-recessed" : "hover:bg-white/10"
            )}
          >
            <span className="block text-sm text-white">{item.label}</span>
            <span className="mt-1 block text-[10px] text-white/45">
              {item.hint}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function SharePanel() {
  const { shareUrl, copied } = useSpatial();
  const url =
    typeof window === "undefined" ? "" : window.location.origin;

  return (
    <div className="glass-window relative w-full max-w-sm rounded-[28px] p-5">
      <h2 className="text-lg font-semibold text-white">Share</h2>
      <p className="mt-2 break-all text-sm text-white/50">{url}</p>
      <div className="mt-4 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => void shareUrl()}
          className="rounded-full bg-white px-4 py-2.5 text-sm font-medium text-neutral-950"
        >
          {copied ? "Copied" : "Copy link"}
        </button>
        <a
          href={`mailto:${DATA.contact.email}?subject=${encodeURIComponent("Portfolio")}&body=${encodeURIComponent(url)}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-white/80"
        >
          <Mail className="size-4" />
          Email
        </a>
      </div>
    </div>
  );
}

function ControlPanel() {
  const {
    passthrough,
    setPassthrough,
    brightness,
    setBrightness,
    locked,
    setLocked,
    travelMode,
    setTravelMode,
    silent,
    setSilent,
    env,
    setEnv,
    recenter,
    setOverlay,
    pushToast,
    airplane,
    setAirplane,
    nightShift,
    setNightShift,
    contrast,
    setContrast,
    flashlight,
    setFlashlight,
    setAsleep,
    capture,
    recording,
    setRecording,
    volume,
    setVolume,
  } = useSpatial();

  return (
    <div className="glass-window relative w-full max-w-[340px] rounded-[28px] p-4">
      <div className="grid grid-cols-4 gap-2">
        <Tile
          label={travelMode ? "Travel on" : "Travel"}
          active={travelMode}
          onClick={() => {
            setTravelMode(!travelMode);
            pushToast(travelMode ? "Travel off" : "Travel on");
          }}
        >
          <CarFront className="size-5" />
        </Tile>
        <Tile
          label={silent ? "Silent" : "Sounds"}
          active={silent}
          onClick={() => setSilent(!silent)}
        >
          <BellOff className="size-5" />
        </Tile>
        <Tile
          label="Airplane"
          active={airplane}
          onClick={() => setAirplane(!airplane)}
        >
          <Plane className="size-5" />
        </Tile>
        <Tile
          label={locked ? "Locked" : "Lock"}
          active={locked}
          onClick={() => setLocked(!locked)}
        >
          <Lock className="size-5" />
        </Tile>
        <Tile
          label="Night Shift"
          active={nightShift}
          onClick={() => setNightShift(!nightShift)}
        >
          <Moon className="size-5" />
        </Tile>
        <Tile
          label="Contrast"
          active={contrast}
          onClick={() => setContrast(!contrast)}
        >
          <Contrast className="size-5" />
        </Tile>
        <Tile
          label="Capture"
          onClick={() => {
            setOverlay(null);
            window.setTimeout(() => capture(), 80);
          }}
        >
          <Camera className="size-5" />
        </Tile>
        <Tile
          label="Sleep"
          onClick={() => {
            setOverlay(null);
            setAsleep(true);
          }}
        >
          <Power className="size-5" />
        </Tile>
        <Tile
          label={flashlight ? "Light on" : "Light"}
          active={flashlight}
          onClick={() => {
            setFlashlight(!flashlight);
            setOverlay(null);
          }}
        >
          <Sun className="size-5" />
        </Tile>
        <Tile
          label={recording ? "Recording" : "Record"}
          active={recording}
          onClick={() => setRecording(!recording)}
        >
          <span
            className={cn(
              "size-3.5 rounded-full",
              recording ? "bg-[#ff5f57]" : "border-2 border-white/70"
            )}
          />
        </Tile>
        <Tile
          label="Recenter"
          onClick={() => {
            recenter();
            setOverlay(null);
          }}
        >
          <Crosshair className="size-5" />
        </Tile>
      </div>

      <label className="mt-4 block px-1">
        <span className="text-[11px] text-white/45">Passthrough</span>
        <input
          type="range"
          min={0.25}
          max={1}
          step={0.01}
          value={passthrough}
          onChange={(e) => setPassthrough(Number(e.target.value))}
          className="mt-1.5 w-full accent-white"
        />
      </label>

      <label className="mt-3 block px-1">
        <span className="text-[11px] text-white/45">Brightness</span>
        <input
          type="range"
          min={0.55}
          max={1.35}
          step={0.01}
          value={brightness}
          onChange={(e) => setBrightness(Number(e.target.value))}
          className="mt-1.5 w-full accent-white"
        />
      </label>

      <label className="mt-3 block px-1">
        <span className="text-[11px] text-white/45">Volume</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="mt-1.5 w-full accent-white"
        />
      </label>

      <div className="mt-4 grid grid-cols-3 gap-1.5">
        {ENVIRONMENTS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setEnv(item.id)}
            className={cn(
              "rounded-[16px] px-2 py-2.5 text-center text-xs text-white/80",
              env === item.id ? "glass-recessed text-white" : "hover:bg-white/10"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Tile({
  children,
  label,
  onClick,
  active,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1.5 rounded-[18px] px-1 py-3 text-white/75 transition",
        active ? "glass-recessed text-white" : "hover:bg-white/10"
      )}
    >
      {children}
      <span className="text-[10px] leading-tight">{label}</span>
    </button>
  );
}

function SwitcherPanel() {
  const {
    windows,
    restoreWindow,
    setMainMinimized,
    setOverlay,
    mainMinimized,
  } = useSpatial();

  const cards = [
    { id: "main", title: "Work", subtitle: mainMinimized ? "Minimized" : "Front" },
    ...windows.map((item) => ({
      id: item.id,
      title: item.title,
      subtitle: item.minimized ? "Minimized" : item.kind,
    })),
  ];

  return (
    <div className="glass-window relative w-full max-w-lg rounded-[28px] p-5">
      <h2 className="text-lg font-semibold text-white">Windows</h2>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {cards.map((card, i) => (
          <button
            key={card.id}
            type="button"
            onClick={() => {
              if (card.id === "main") setMainMinimized(false);
              else restoreWindow(card.id);
              setOverlay(null);
            }}
            className="glass-recessed rounded-[20px] px-3 py-6 text-left hover:bg-white/10"
          >
            <p className="text-sm text-white">{card.title}</p>
            <p className="mt-1 text-[11px] text-white/40">
              {card.subtitle}
              <span className="ml-2 text-white/25">{i + 1}</span>
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

function HelpPanel() {
  const rows = [
    ["⌘K", "Search"],
    ["?", "Shortcuts"],
    ["`", "Switcher"],
    ["n", "Notifications"],
    ["⌘0", "Recenter"],
    ["Arrows", "Nudge"],
    ["Crown", "Zoom"],
    ["c", "Capture"],
    ["Esc", "Back"],
  ];

  return (
    <div className="glass-window relative w-full max-w-sm rounded-[28px] p-5">
      <h2 className="text-lg font-semibold text-white">Shortcuts</h2>
      <ul className="mt-4 space-y-2">
        {rows.map(([key, label]) => (
          <li key={key} className="flex items-center justify-between text-sm">
            <span className="text-white/70">{label}</span>
            <kbd className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] text-white/80">
              {key}
            </kbd>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NotifyPanel() {
  const { notes, windows, restoreWindow, setOverlay, setMainMinimized } =
    useSpatial();

  const ago = (at: number) => {
    const m = Math.max(0, Math.round((Date.now() - at) / 60000));
    if (m < 1) return "now";
    if (m < 60) return `${m}m`;
    return `${Math.round(m / 60)}h`;
  };

  return (
    <div className="glass-window relative w-full max-w-sm rounded-[28px] p-4">
      <h2 className="px-1 text-lg font-semibold text-white">Notifications</h2>
      <ul className="mt-3 max-h-80 space-y-1.5 overflow-y-auto">
        {notes.map((note) => (
          <li
            key={note.id}
            className="flex items-start justify-between gap-3 rounded-[16px] px-3 py-2.5 hover:bg-white/[0.08]"
          >
            <p className="text-sm text-white/85">{note.text}</p>
            <span className="shrink-0 text-[11px] text-white/35">{ago(note.at)}</span>
          </li>
        ))}
        {notes.length === 0 ? (
          <li className="px-3 py-8 text-center text-sm text-white/40">
            Nothing yet.
          </li>
        ) : null}
      </ul>
      {windows.some((w) => w.minimized) ? (
        <button
          type="button"
          onClick={() => {
            windows.forEach((w) => restoreWindow(w.id));
            setMainMinimized(false);
            setOverlay(null);
          }}
          className="mt-2 w-full rounded-full px-3 py-2 text-xs text-white/55 hover:text-white"
        >
          Restore minimized
        </button>
      ) : null}
    </div>
  );
}
