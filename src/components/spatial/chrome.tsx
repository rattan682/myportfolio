"use client";

import { TRACKS } from "@/data/spatial-media";
import { useSpatial } from "@/components/spatial/spatial-context";
import { useEffect, useState } from "react";

export function SpatialClock() {
  const {
    overlay,
    setOverlay,
    unread,
    hour24,
    weather,
    musicId,
    musicPlaying,
    toggleMusic,
    playTrack,
    openWindow,
  } = useSpatial();
  const [now, setNow] = useState<Date | null>(null);
  const track = TRACKS.find((item) => item.id === musicId) ?? TRACKS[0];

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!now) return null;

  const time = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
    hourCycle: hour24 ? "h23" : "h12",
  }).format(now);
  const date = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(now);

  return (
    <div className="fixed left-1/2 top-5 z-40 -translate-x-1/2 text-center">
      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setOverlay(overlay === "notify" ? null : "notify")}
          className="relative text-[13px] font-medium tracking-wide text-white/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] transition hover:text-white"
          title="Notifications"
        >
          {date}
          {unread > 0 ? (
            <span className="absolute -right-3 top-0.5 size-1.5 rounded-full bg-white" />
          ) : null}
        </button>
        <button
          type="button"
          onClick={() =>
            openWindow({
              id: "weather",
              kind: "weather",
              title: "Weather",
              w: 300,
            })
          }
          className="text-[13px] font-medium tabular-nums text-white/55 drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] transition hover:text-white"
          title="Weather"
        >
          {weather ? `${weather.temp}°` : "—°"}
        </button>
      </div>
      <button
        type="button"
        onClick={() => setOverlay(overlay === "control" ? null : "control")}
        className="mt-0.5 block w-full text-[22px] font-medium tabular-nums leading-none text-white/80 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] transition hover:text-white"
        title="Control Center"
      >
        {time}
      </button>
      <button
        type="button"
        onClick={() => {
          if (musicPlaying) toggleMusic();
          else playTrack(musicId);
        }}
        className="mx-auto mt-1.5 flex items-center justify-center gap-1.5 text-[11px] text-white/50 drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] transition hover:text-white/80"
        title={musicPlaying ? "Pause" : "Music"}
      >
        {musicPlaying ? (
          <span className="spatial-eq flex h-2.5 items-end gap-0.5" aria-hidden>
            <span />
            <span />
            <span />
          </span>
        ) : (
          <span>♪</span>
        )}
        <span>{musicPlaying ? track.title : "Music"}</span>
      </button>
    </div>
  );
}

export function SnapGuide() {
  const { dragging, offset, locked } = useSpatial();
  if (!dragging || locked) return null;
  if (Math.hypot(offset.x, offset.y) > 86) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
    >
      <span className="absolute left-1/2 top-1/2 h-px w-16 -translate-x-1/2 bg-white/35" />
      <span className="absolute left-1/2 top-1/2 h-16 w-px -translate-y-1/2 bg-white/35" />
    </div>
  );
}

export function SpatialShortcuts() {
  const {
    overlay,
    setOverlay,
    recenter,
    setImmersive,
    offset,
    setOffset,
    locked,
    closeTopWindow,
    windows,
    restoreWindow,
    setMainMinimized,
    asleep,
    setAsleep,
    capture,
    flashlight,
    setFlashlight,
  } = useSpatial();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const meta = event.metaKey || event.ctrlKey;
      const tag = (event.target as HTMLElement | null)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";

      if (asleep) {
        if (event.key === "Escape" || event.key === " ") {
          event.preventDefault();
          setAsleep(false);
        }
        return;
      }
      if (flashlight && event.key === "Escape") {
        event.preventDefault();
        setFlashlight(false);
        return;
      }
      if (event.key.toLowerCase() === "c" && !typing && !meta && !overlay) {
        event.preventDefault();
        capture();
      }
      if (meta && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOverlay(overlay === "search" ? null : "search");
      }
      if (meta && event.key === "0") {
        event.preventDefault();
        recenter();
      }
      if (event.key === "`" && !meta && !event.altKey && !typing) {
        event.preventDefault();
        setOverlay(overlay === "switcher" ? null : "switcher");
      }
      if (event.key === "?" && !typing) {
        event.preventDefault();
        setOverlay(overlay === "help" ? null : "help");
      }
      if (event.key === "n" && !typing && !meta && (!overlay || overlay === "notify")) {
        event.preventDefault();
        setOverlay(overlay === "notify" ? null : "notify");
      }
      if (
        !typing &&
        !locked &&
        !meta &&
        !overlay &&
        ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)
      ) {
        event.preventDefault();
        const step = event.shiftKey ? 48 : 24;
        setOffset({
          x:
            offset.x +
            (event.key === "ArrowRight" ? step : event.key === "ArrowLeft" ? -step : 0),
          y:
            offset.y +
            (event.key === "ArrowDown" ? step : event.key === "ArrowUp" ? -step : 0),
        });
      }
      if (overlay === "switcher" && !typing && /^[1-9]$/.test(event.key)) {
        const cards = [
          { id: "main" },
          ...windows.map((item) => ({ id: item.id })),
        ];
        const pick = cards[Number(event.key) - 1];
        if (pick) {
          event.preventDefault();
          if (pick.id === "main") setMainMinimized(false);
          else restoreWindow(pick.id);
          setOverlay(null);
        }
      }
      if (event.key === "Escape") {
        if (overlay) {
          setOverlay(null);
          return;
        }
        if (flashlight) {
          setFlashlight(false);
          return;
        }
        if (closeTopWindow()) return;
        setImmersive(false);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [
    asleep,
    setAsleep,
    capture,
    flashlight,
    setFlashlight,
    closeTopWindow,
    locked,
    offset,
    overlay,
    recenter,
    restoreWindow,
    setImmersive,
    setMainMinimized,
    setOffset,
    setOverlay,
    windows,
  ]);

  return null;
}
