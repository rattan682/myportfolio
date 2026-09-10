"use client";

import { HeroOrb } from "@/components/spatial/hero-orb";
import { useSpatial } from "@/components/spatial/spatial-context";
import {
  GALLERY,
  RESUME_FILE,
  TRACKS,
  weatherLabel,
} from "@/data/spatial-media";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

export function fmtMs(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function ClockApp() {
  const [tab, setTab] = useState<"timer" | "watch" | "world">("timer");
  return (
    <div className="px-4 pb-5">
      <div className="flex rounded-full bg-black/25 p-1">
        {(["timer", "watch", "world"] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              "flex-1 rounded-full px-2 py-1.5 text-sm capitalize",
              tab === id ? "glass-recessed text-white" : "text-white/50"
            )}
          >
            {id === "timer" ? "Timer" : id === "watch" ? "Stopwatch" : "World"}
          </button>
        ))}
      </div>
      {tab === "timer" ? <TimerPad /> : null}
      {tab === "watch" ? <StopwatchPad /> : null}
      {tab === "world" ? <WorldPad /> : null}
    </div>
  );
}

function TimerPad() {
  const {
    timerEndsAt,
    timerHold,
    startTimer,
    pauseTimer,
    resumeTimer,
    clearTimer,
  } = useSpatial();
  const [now, setNow] = useState(Date.now());
  const running = timerEndsAt != null;
  const left = running
    ? Math.max(0, timerEndsAt - now)
    : timerHold ?? 5 * 60 * 1000;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <div className="mt-5 text-center">
      <p className="text-5xl font-medium tabular-nums tracking-tight text-white">
        {fmtMs(left)}
      </p>
      <div className="mt-4 flex justify-center gap-2">
        {[1, 3, 5, 10].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => startTimer(m * 60 * 1000)}
            className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70 hover:bg-white/16"
          >
            {m}m
          </button>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {running ? (
          <button
            type="button"
            onClick={pauseTimer}
            className="rounded-full bg-white px-5 py-2 text-sm font-medium text-neutral-950"
          >
            Pause
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (timerHold) resumeTimer();
              else startTimer(5 * 60 * 1000);
            }}
            className="rounded-full bg-white px-5 py-2 text-sm font-medium text-neutral-950"
          >
            {timerHold ? "Resume" : "Start"}
          </button>
        )}
        <button
          type="button"
          onClick={clearTimer}
          className="rounded-full border border-white/15 px-5 py-2 text-sm text-white/75"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

function StopwatchPad() {
  const [ms, setMs] = useState(0);
  const [run, setRun] = useState(false);
  const start = useRef(0);

  useEffect(() => {
    if (!run) return;
    start.current = Date.now() - ms;
    const id = window.setInterval(() => setMs(Date.now() - start.current), 50);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only restart when run flips
  }, [run]);

  return (
    <div className="mt-5 text-center">
      <p className="text-5xl font-medium tabular-nums tracking-tight text-white">
        {fmtMs(ms)}
        <span className="text-xl text-white/35">
          {`.${String(Math.floor((ms % 1000) / 10)).padStart(2, "0")}`}
        </span>
      </p>
      <div className="mt-4 flex justify-center gap-2">
        <button
          type="button"
          onClick={() => setRun((v) => !v)}
          className="rounded-full bg-white px-5 py-2 text-sm font-medium text-neutral-950"
        >
          {run ? "Stop" : "Start"}
        </button>
        <button
          type="button"
          onClick={() => {
            setRun(false);
            setMs(0);
          }}
          className="rounded-full border border-white/15 px-5 py-2 text-sm text-white/75"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

function WorldPad() {
  const { hour24 } = useSpatial();
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const zones = [
    { label: "Local", tz: undefined as string | undefined },
    { label: "New York", tz: "America/New_York" },
    { label: "London", tz: "Europe/London" },
    { label: "Tokyo", tz: "Asia/Tokyo" },
  ];

  return (
    <ul className="mt-4 space-y-1">
      {zones.map((z) => (
        <li
          key={z.label}
          className="flex items-center justify-between rounded-[14px] px-2 py-2"
        >
          <span className="text-sm text-white/80">{z.label}</span>
          <span className="text-sm tabular-nums text-white">
            {new Intl.DateTimeFormat(undefined, {
              hour: "numeric",
              minute: "2-digit",
              hourCycle: hour24 ? "h23" : "h12",
              ...(z.tz ? { timeZone: z.tz } : {}),
            }).format(now)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function NotesApp() {
  const { noteText, setNoteText } = useSpatial();
  return (
    <div className="px-4 pb-4">
      <textarea
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        placeholder="Scratch pad"
        rows={8}
        className="glass-input w-full resize-none rounded-2xl px-3 py-3 text-sm text-white placeholder:text-white/35"
      />
    </div>
  );
}

export function CalcApp() {
  const [cur, setCur] = useState("0");
  const [acc, setAcc] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);

  const tap = (key: string) => {
    if (key === "C") {
      setCur("0");
      setAcc(null);
      setOp(null);
      return;
    }
    if (key === "±") {
      setCur((v) => String(-(Number(v) || 0)));
      return;
    }
    if (key === "%") {
      setCur((v) => String((Number(v) || 0) / 100));
      return;
    }
    if (["+", "−", "×", "÷"].includes(key)) {
      setAcc(Number(cur));
      setOp(key);
      setCur("0");
      return;
    }
    if (key === "=") {
      if (acc == null || !op) return;
      const b = Number(cur);
      const next =
        op === "+"
          ? acc + b
          : op === "−"
            ? acc - b
            : op === "×"
              ? acc * b
              : b === 0
                ? 0
                : acc / b;
      setCur(String(Number(next.toPrecision(10))));
      setAcc(null);
      setOp(null);
      return;
    }
    if (key === ".") {
      setCur((v) => (v.includes(".") ? v : `${v}.`));
      return;
    }
    setCur((v) => (v === "0" ? key : v.length > 12 ? v : v + key));
  };

  const keys = [
    "C",
    "±",
    "%",
    "÷",
    "7",
    "8",
    "9",
    "×",
    "4",
    "5",
    "6",
    "−",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
  ];

  return (
    <div className="px-4 pb-4">
      <p className="mb-3 truncate text-right text-3xl font-medium tabular-nums text-white">
        {cur}
      </p>
      <div className="grid grid-cols-4 gap-1.5">
        {keys.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => tap(key)}
            className={cn(
              "rounded-[14px] py-3 text-sm text-white hover:bg-white/10",
              key === "0" && "col-span-2",
              ["÷", "×", "−", "+", "="].includes(key)
                ? "bg-white/15"
                : "bg-white/10"
            )}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SettingsApp() {
  const {
    hour24,
    setHour24,
    nightShift,
    setNightShift,
    contrast,
    setContrast,
    hidePointer,
    setHidePointer,
    volume,
    setVolume,
    silent,
    setSilent,
  } = useSpatial();

  return (
    <div className="space-y-1 px-4 pb-5">
      <ToggleRow label="24-hour clock" on={hour24} onClick={() => setHour24(!hour24)} />
      <ToggleRow
        label="Night Shift"
        on={nightShift}
        onClick={() => setNightShift(!nightShift)}
      />
      <ToggleRow
        label="Increase Contrast"
        on={contrast}
        onClick={() => setContrast(!contrast)}
      />
      <ToggleRow
        label="System pointer"
        on={hidePointer}
        onClick={() => setHidePointer(!hidePointer)}
      />
      <ToggleRow label="Silent" on={silent} onClick={() => setSilent(!silent)} />
      <label className="block px-1 pt-3">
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
    </div>
  );
}

function ToggleRow({
  label,
  on,
  onClick,
}: {
  label: string;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-[16px] px-3 py-2.5 text-left hover:bg-white/[0.06]"
    >
      <span className="text-sm text-white/85">{label}</span>
      <span
        className={cn(
          "flex h-5 w-9 items-center rounded-full px-0.5",
          on ? "bg-white/85" : "bg-white/15"
        )}
      >
        <span
          className={cn(
            "size-4 rounded-full bg-neutral-950 transition",
            on ? "translate-x-4 bg-neutral-950" : "translate-x-0 bg-white"
          )}
        />
      </span>
    </button>
  );
}

export function BreatheApp() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex flex-col items-center px-4 pb-8 pt-2">
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        className="relative flex size-40 items-center justify-center"
      >
        <span
          className={cn(
            "absolute inset-6 rounded-full bg-white/20",
            on && "spatial-breathe"
          )}
        />
        <span className="relative text-sm text-white/70">
          {on ? "In / out" : "Paused"}
        </span>
      </button>
    </div>
  );
}

export function DrawApp() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const fit = () => {
      const r = el.getBoundingClientRect();
      el.width = r.width * 2;
      el.height = r.height * 2;
      ctx.scale(2, 2);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 2.4;
    };
    fit();
  }, []);

  const pos = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const r = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - r.left, y: event.clientY - r.top };
  };

  return (
    <div className="px-3 pb-4">
      <canvas
        ref={canvas}
        className="h-48 w-full cursor-crosshair rounded-[18px] bg-black/25"
        onPointerDown={(event) => {
          drawing.current = true;
          const ctx = canvas.current?.getContext("2d");
          if (!ctx) return;
          const p = pos(event);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drawing.current) return;
          const ctx = canvas.current?.getContext("2d");
          if (!ctx) return;
          const p = pos(event);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }}
        onPointerUp={() => {
          drawing.current = false;
        }}
      />
      <button
        type="button"
        onClick={() => {
          const el = canvas.current;
          const ctx = el?.getContext("2d");
          if (!el || !ctx) return;
          ctx.clearRect(0, 0, el.width, el.height);
        }}
        className="mt-2 text-xs text-white/45 hover:text-white/80"
      >
        Clear
      </button>
    </div>
  );
}

export function OrbApp() {
  const [spin, setSpin] = useState({ x: -12, y: 22 });
  const [zoom, setZoom] = useState(1);
  const [hue, setHue] = useState(220);
  const [auto, setAuto] = useState(true);
  const drag = useRef<{
    x: number;
    y: number;
    ox: number;
    oy: number;
  } | null>(null);

  return (
    <div className="px-3 pb-4">
      <div
        className="relative h-56 cursor-grab overflow-hidden rounded-[22px] bg-[radial-gradient(ellipse_at_50%_70%,rgba(40,44,58,0.55),rgba(4,5,8,0.92))] active:cursor-grabbing"
        onPointerDown={(event) => {
          event.stopPropagation();
          drag.current = {
            x: event.clientX,
            y: event.clientY,
            ox: spin.y,
            oy: spin.x,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          setSpin({
            y: drag.current.ox + (event.clientX - drag.current.x) * 0.45,
            x: Math.max(
              -60,
              Math.min(
                60,
                drag.current.oy - (event.clientY - drag.current.y) * 0.35
              )
            ),
          });
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onDoubleClick={() => {
          setSpin({ x: -12, y: 22 });
          setZoom(1);
        }}
        onWheel={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setZoom((z) =>
            Math.min(1.6, Math.max(0.6, z + (event.deltaY > 0 ? -0.06 : 0.06)))
          );
        }}
      >
        <HeroOrb
          className="absolute inset-0 size-full"
          spin={spin}
          zoom={zoom}
          hue={hue}
          auto={auto}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-5 left-1/2 h-3 w-[42%] -translate-x-1/2 rounded-[100%] bg-black/55 blur-md"
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {[220, 28, 160, 280].map((h) => (
            <button
              key={h}
              type="button"
              aria-label={`Hue ${h}`}
              onClick={() => setHue(h)}
              className={cn(
                "size-5 rounded-full ring-2 ring-transparent",
                hue === h && "ring-white"
              )}
              style={{ background: `hsl(${h} 60% 58%)` }}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setAuto((v) => !v)}
            className="text-xs text-white/55 hover:text-white"
          >
            {auto ? "Spin on" : "Spin off"}
          </button>
          <button
            type="button"
            onClick={() => {
              setSpin({ x: -12, y: 22 });
              setZoom(1);
            }}
            className="text-xs text-white/55 hover:text-white"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export function PhotosApp() {
  const [i, setI] = useState(0);
  const photo = GALLERY[i];

  return (
    <div className="px-3 pb-4">
      <div className="relative overflow-hidden rounded-[20px] bg-black/40">
        <button
          type="button"
          onClick={() => setI((n) => (n + 1) % GALLERY.length)}
          className="block h-[320px] w-full"
        >
          <img
            src={photo.src}
            alt={photo.name}
            className="h-full w-full object-contain"
          />
        </button>
        {GALLERY.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous"
              onClick={() =>
                setI((n) => (n - 1 + GALLERY.length) % GALLERY.length)
              }
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 px-2 py-1 text-sm text-white/80"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => setI((n) => (n + 1) % GALLERY.length)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 px-2 py-1 text-sm text-white/80"
            >
              ›
            </button>
          </>
        ) : null}
      </div>
      <div className="mt-3 flex justify-center gap-2">
        {GALLERY.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setI(idx)}
            className={cn(
              "size-11 overflow-hidden rounded-[10px] ring-1 ring-white/15",
              idx === i && "ring-2 ring-white/80"
            )}
          >
            <img src={item.src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-white/40">
        {photo.name}
      </p>
    </div>
  );
}

export function WeatherApp() {
  const { weather } = useSpatial();
  const label = weather ? weatherLabel(weather.code) : "…";

  return (
    <div className="px-5 pb-6 pt-2 text-center">
      <p className="text-[11px] text-white/40">{weather?.place ?? "Weather"}</p>
      <p className="mt-1 text-6xl font-medium tabular-nums text-white">
        {weather ? `${weather.temp}°` : "—"}
      </p>
      <p className="mt-2 text-sm text-white/55">{label}</p>
      {weather ? (
        <div className="mt-5 grid grid-cols-3 gap-2 text-[11px] text-white/50">
          <div className="rounded-[14px] bg-white/[0.05] px-2 py-2">
            <p>H {weather.high}°</p>
            <p className="mt-0.5 text-white/30">L {weather.low}°</p>
          </div>
          <div className="rounded-[14px] bg-white/[0.05] px-2 py-2">
            <p>{weather.wind}</p>
            <p className="mt-0.5 text-white/30">wind</p>
          </div>
          <div className="rounded-[14px] bg-white/[0.05] px-2 py-2">
            <p>{weather.humidity}%</p>
            <p className="mt-0.5 text-white/30">humid</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

type Reminder = { id: string; text: string; done: boolean };

export function RemindersApp() {
  const [items, setItems] = useState<Reminder[]>([]);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("spatial-reminders");
      if (raw) setItems(JSON.parse(raw) as Reminder[]);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("spatial-reminders", JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  return (
    <div className="px-4 pb-4">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const text = draft.trim();
          if (!text) return;
          setItems((current) => [
            { id: `${Date.now()}`, text, done: false },
            ...current,
          ]);
          setDraft("");
        }}
        className="flex gap-2"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="New reminder"
          className="glass-input min-w-0 flex-1 rounded-full px-3 py-2 text-sm text-white placeholder:text-white/35"
        />
        <button
          type="submit"
          className="rounded-full bg-white px-3 py-2 text-xs font-medium text-neutral-950"
        >
          Add
        </button>
      </form>
      <ul className="mt-3 max-h-52 space-y-1 overflow-y-auto">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() =>
                setItems((current) =>
                  current.map((row) =>
                    row.id === item.id ? { ...row, done: !row.done } : row
                  )
                )
              }
              className="flex w-full items-center gap-2 rounded-[14px] px-2 py-2 text-left hover:bg-white/[0.06]"
            >
              <span
                className={cn(
                  "flex size-4 items-center justify-center rounded-full border border-white/30",
                  item.done && "bg-white"
                )}
              />
              <span
                className={cn(
                  "text-sm text-white/85",
                  item.done && "text-white/35 line-through"
                )}
              >
                {item.text}
              </span>
            </button>
          </li>
        ))}
        {items.length === 0 ? (
          <li className="px-2 py-6 text-center text-sm text-white/35">
            Nothing queued.
          </li>
        ) : null}
      </ul>
    </div>
  );
}

export function MusicApp() {
  const {
    volume,
    setVolume,
    silent,
    musicId,
    musicPlaying,
    toggleMusic,
    playTrack,
    nextTrack,
    prevTrack,
  } = useSpatial();
  const track = TRACKS.find((item) => item.id === musicId) ?? TRACKS[0];

  return (
    <div className="px-5 pb-5 pt-1">
      <p className="text-[11px] text-white/40">Now Playing</p>
      <p className="mt-1 text-lg text-white">{track.title}</p>
      <p className="text-xs text-white/40">{track.artist}</p>
      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={prevTrack}
          className="rounded-full bg-white/10 px-3 py-2 text-sm text-white/80"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={toggleMusic}
          className="flex-1 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-neutral-950"
        >
          {musicPlaying ? "Pause" : "Play"}
        </button>
        <button
          type="button"
          onClick={nextTrack}
          className="rounded-full bg-white/10 px-3 py-2 text-sm text-white/80"
        >
          ›
        </button>
      </div>
      {silent ? (
        <p className="mt-2 text-center text-[11px] text-white/35">Silent</p>
      ) : null}
      <label className="mt-4 block">
        <span className="text-[11px] text-white/35">Volume</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="mt-1 w-full accent-white"
        />
      </label>
      <ul className="mt-4 space-y-1">
        {TRACKS.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => playTrack(item.id)}
              className={cn(
                "flex w-full items-center justify-between rounded-[14px] px-2 py-2 text-left hover:bg-white/[0.06]",
                item.id === musicId && "bg-white/[0.08]"
              )}
            >
              <span className="text-sm text-white/85">{item.title}</span>
              {item.id === musicId && musicPlaying ? (
                <span className="spatial-eq flex h-2.5 items-end gap-0.5 text-white/70">
                  <span />
                  <span />
                  <span />
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FilesApp() {
  const [files, setFiles] = useState<{ id: string; name: string }[]>([]);

  const read = () => {
    try {
      const raw = window.localStorage.getItem("spatial-files");
      setFiles(raw ? (JSON.parse(raw) as { id: string; name: string }[]) : []);
    } catch {
      setFiles([]);
    }
  };

  useEffect(() => {
    read();
    const on = () => read();
    window.addEventListener("spatial-files", on);
    return () => window.removeEventListener("spatial-files", on);
  }, []);

  return (
    <div className="px-4 pb-4">
      <ul className="max-h-56 space-y-1 overflow-y-auto">
        <li className="flex items-center justify-between rounded-[14px] px-2 py-2">
          <a
            href={RESUME_FILE.href}
            target="_blank"
            rel="noreferrer"
            className="min-w-0 truncate text-sm text-white/85 hover:text-white"
          >
            {RESUME_FILE.name}
          </a>
          <a
            href={RESUME_FILE.href}
            target="_blank"
            rel="noreferrer"
            className="text-[11px] text-white/35 hover:text-white/80"
          >
            Open
          </a>
        </li>
        {files.map((file) => (
          <li
            key={file.id}
            className="flex items-center justify-between rounded-[14px] px-2 py-2"
          >
            <span className="text-sm text-white/85">{file.name}</span>
            <button
              type="button"
              onClick={() => {
                const next = files.filter((row) => row.id !== file.id);
                setFiles(next);
                try {
                  window.localStorage.setItem(
                    "spatial-files",
                    JSON.stringify(next)
                  );
                } catch {
                  /* ignore */
                }
              }}
              className="text-[11px] text-white/35 hover:text-white/80"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LevelApp() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: { clientX: number; clientY: number }) => {
      setTilt({
        x: (event.clientX / window.innerWidth - 0.5) * 24,
        y: (event.clientY / window.innerHeight - 0.5) * 24,
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const flat = Math.hypot(tilt.x, tilt.y) < 1.2;

  return (
    <div className="flex flex-col items-center px-4 pb-6 pt-2">
      <div className="relative size-44 overflow-hidden rounded-full bg-black/30 ring-1 ring-white/15">
        <span
          className={cn(
            "absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full transition",
            flat ? "bg-white" : "bg-white/70"
          )}
          style={{ translate: `${tilt.x * 4}px ${tilt.y * 4}px` }}
        />
        <span className="absolute inset-[22%] rounded-full border border-white/15" />
      </div>
      <p className="mt-3 text-xs text-white/45">
        {flat ? "Level" : `${tilt.x.toFixed(1)}°  ${tilt.y.toFixed(1)}°`}
      </p>
    </div>
  );
}
