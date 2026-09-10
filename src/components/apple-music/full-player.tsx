"use client";

import { Cover } from "@/components/apple-music/cover";
import { musicEl } from "@/components/spatial/music-engine";
import { useSpatial } from "@/components/spatial/spatial-context";
import { albumName } from "@/data/music-lib";
import { TRACKS } from "@/data/spatial-media";
import { cn } from "@/lib/utils";
import {
  ChevronDown,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Star,
  Volume1,
  Volume2,
} from "lucide-react";
import { useEffect, useState } from "react";

function fmt(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function FullPlayer({ onClose }: { onClose: () => void }) {
  const {
    musicId,
    musicPlaying,
    toggleMusic,
    nextTrack,
    prevTrack,
    shuffle,
    toggleShuffle,
    repeat,
    cycleRepeat,
    favourites,
    toggleFavourite,
    volume,
    setVolume,
    silent,
  } = useSpatial();
  const track = TRACKS.find((item) => item.id === musicId) ?? TRACKS[0];
  const [clock, setClock] = useState({ current: 0, duration: 0 });

  useEffect(() => {
    const tick = () => {
      const el = musicEl();
      if (!el) return;
      setClock({
        current: el.currentTime || 0,
        duration: el.duration && Number.isFinite(el.duration) ? el.duration : 0,
      });
    };
    tick();
    const id = window.setInterval(tick, 200);
    return () => window.clearInterval(id);
  }, [musicId]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const pct =
    clock.duration > 0 ? Math.min(100, (clock.current / clock.duration) * 100) : 0;
  const starred = favourites.includes(track.id);

  return (
    <div className="am-full fixed inset-0 z-50 flex flex-col items-center justify-center px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 blur-[120px]"
        style={{
          backgroundImage: `url(${encodeURI(track.cover)})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute left-5 top-4 z-10 text-white/60 hover:text-white"
      >
        <ChevronDown className="size-6" />
      </button>

      <div className="relative z-10 w-full max-w-[420px]">
        <Cover
          src={track.cover}
          alt=""
          className="aspect-square w-full rounded-2xl shadow-[0_40px_90px_rgba(0,0,0,0.6)]"
        />

        <div className="mt-7 flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[20px] font-bold text-white">
              {track.title}
            </p>
            <p className="truncate text-[16px] text-[var(--am-red)]">
              {track.artist}
            </p>
            <p className="mt-0.5 truncate text-[13px] text-white/40">
              {albumName(track.album)}
            </p>
          </div>
          <button
            type="button"
            aria-label="Favourite"
            onClick={() => toggleFavourite(track.id)}
            className={cn(
              "mt-1 shrink-0",
              starred ? "text-[var(--am-red)]" : "text-white/45 hover:text-white"
            )}
          >
            <Star className={cn("size-5", starred && "fill-current")} />
          </button>
        </div>

        <div className="mt-4">
          <input
            type="range"
            min={0}
            max={clock.duration || 1}
            step={0.1}
            value={clock.current}
            aria-label="Seek"
            onChange={(e) => {
              const el = musicEl();
              if (el) el.currentTime = Number(e.target.value);
            }}
            className="am-range w-full"
            style={{ ["--p" as string]: `${pct}%` }}
          />
          <div className="mt-1 flex justify-between text-[11px] tabular-nums text-white/40">
            <span>{fmt(clock.current)}</span>
            <span>-{fmt(Math.max(0, clock.duration - clock.current))}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-white">
          <button
            type="button"
            aria-label="Shuffle"
            onClick={toggleShuffle}
            className={shuffle ? "text-[var(--am-red)]" : "text-white/50"}
          >
            <Shuffle className="size-[18px]" />
          </button>
          <div className="flex items-center gap-7">
            <button type="button" aria-label="Previous" onClick={prevTrack}>
              <SkipBack className="size-7 fill-current" />
            </button>
            <button
              type="button"
              aria-label={musicPlaying ? "Pause" : "Play"}
              onClick={toggleMusic}
            >
              {musicPlaying ? (
                <Pause className="size-9 fill-current" />
              ) : (
                <Play className="size-9 fill-current" />
              )}
            </button>
            <button type="button" aria-label="Next" onClick={nextTrack}>
              <SkipForward className="size-7 fill-current" />
            </button>
          </div>
          <button
            type="button"
            aria-label="Repeat"
            onClick={cycleRepeat}
            className={repeat === "off" ? "text-white/50" : "text-[var(--am-red)]"}
          >
            {repeat === "one" ? (
              <Repeat1 className="size-[18px]" />
            ) : (
              <Repeat className="size-[18px]" />
            )}
          </button>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <Volume1 className="size-4 text-white/40" />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={silent ? 0 : volume}
            aria-label="Volume"
            onChange={(e) => setVolume(Number(e.target.value))}
            className="am-range flex-1"
            style={{
              ["--p" as string]: `${(silent ? 0 : volume) * 100}%`,
              ["--am-red" as string]: "#fff",
            }}
          />
          <Volume2 className="size-4 text-white/40" />
        </div>
      </div>
    </div>
  );
}
