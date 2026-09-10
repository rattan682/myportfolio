"use client";

import { Cover } from "@/components/apple-music/cover";
import { Menu } from "@/components/apple-music/menu";
import { musicEl } from "@/components/spatial/music-engine";
import { useSpatial } from "@/components/spatial/spatial-context";
import { albumName } from "@/data/music-lib";
import { TRACKS } from "@/data/spatial-media";
import { cn } from "@/lib/utils";
import {
  ChevronUp,
  ListMusic,
  MessageSquareQuote,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Star,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useState } from "react";

export function NowPlayingBar({
  lyricsOpen,
  queueOpen,
  onLyrics,
  onQueue,
  onExpand,
}: {
  lyricsOpen: boolean;
  queueOpen: boolean;
  onLyrics: () => void;
  onQueue: () => void;
  onExpand: () => void;
}) {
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
    playNext,
    addToQueue,
    volume,
    setVolume,
    silent,
  } = useSpatial();
  const track = TRACKS.find((item) => item.id === musicId) ?? TRACKS[0];
  const [clock, setClock] = useState({ current: 0, duration: 0 });
  const starred = favourites.includes(track.id);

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
  }, [musicId, musicPlaying]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const el = musicEl();
      switch (event.code) {
        case "Space":
          event.preventDefault();
          toggleMusic();
          break;
        case "ArrowRight":
          if (el) el.currentTime = Math.min(el.duration || 0, el.currentTime + 5);
          break;
        case "ArrowLeft":
          if (el) el.currentTime = Math.max(0, el.currentTime - 5);
          break;
        case "ArrowUp":
          event.preventDefault();
          setVolume(Math.min(1, volume + 0.05));
          break;
        case "ArrowDown":
          event.preventDefault();
          setVolume(Math.max(0, volume - 0.05));
          break;
        case "KeyN":
          nextTrack();
          break;
        case "KeyP":
          prevTrack();
          break;
        case "KeyS":
          toggleShuffle();
          break;
        case "KeyR":
          cycleRepeat();
          break;
        case "KeyF":
          toggleFavourite(track.id);
          break;
        default:
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    toggleMusic,
    nextTrack,
    prevTrack,
    toggleShuffle,
    cycleRepeat,
    toggleFavourite,
    setVolume,
    volume,
    track.id,
  ]);

  const pct =
    clock.duration > 0 ? Math.min(100, (clock.current / clock.duration) * 100) : 0;

  return (
    <div className="am-player absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3.5 rounded-xl py-2 pl-3 pr-3.5 max-md:w-[calc(100%-16px)] max-md:justify-between max-md:gap-2 md:min-w-[540px]">
      <div className="flex items-center gap-2.5 text-white/85">
        <IconBtn
          label="Shuffle"
          className={cn("max-md:hidden", shuffle && "text-[var(--am-red)]")}
          onClick={toggleShuffle}
        >
          <Shuffle className="size-[15px]" />
        </IconBtn>
        <IconBtn label="Previous" onClick={prevTrack}>
          <SkipBack className="size-[17px] fill-current" />
        </IconBtn>
        <IconBtn label={musicPlaying ? "Pause" : "Play"} onClick={toggleMusic}>
          {musicPlaying ? (
            <Pause className="size-[19px] fill-current" />
          ) : (
            <Play className="size-[19px] fill-current" />
          )}
        </IconBtn>
        <IconBtn label="Next" onClick={nextTrack}>
          <SkipForward className="size-[17px] fill-current" />
        </IconBtn>
        <IconBtn
          label={`Repeat ${repeat}`}
          className={cn(
            "max-md:hidden",
            repeat !== "off" && "text-[var(--am-red)]"
          )}
          onClick={cycleRepeat}
        >
          {repeat === "one" ? (
            <Repeat1 className="size-[15px]" />
          ) : (
            <Repeat className="size-[15px]" />
          )}
        </IconBtn>
      </div>

      <div className="group/np relative mx-1 flex min-w-0 items-center gap-2 md:w-[280px]">
        <button
          type="button"
          aria-label="Expand"
          onClick={onExpand}
          className="relative shrink-0"
        >
          <Cover src={track.cover} alt="" className="size-8 rounded" />
          <span className="absolute inset-0 flex items-center justify-center rounded bg-black/50 opacity-0 transition group-hover/np:opacity-100">
            <ChevronUp className="size-4 text-white" />
          </span>
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] leading-tight text-white">
            {track.title}
          </p>
          <p className="truncate text-[11px] leading-tight text-white/50">
            {track.artist}
            {track.album ? ` — ${albumName(track.album)}` : ""}
          </p>
        </div>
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
          className="am-seek absolute -bottom-[7px] left-0 w-full"
          style={{ ["--p" as string]: `${pct}%` }}
        />
      </div>

      <div className="flex items-center gap-2 text-white/70">
        <IconBtn
          label="Favourite"
          className={cn("max-md:hidden", starred && "text-[var(--am-red)]")}
          onClick={() => toggleFavourite(track.id)}
        >
          <Star className={cn("size-4", starred && "fill-current")} />
        </IconBtn>
        <Menu
          up
          items={[
            { label: "Play Next", onSelect: () => playNext(track.id) },
            { label: "Add to Queue", onSelect: () => addToQueue(track.id) },
            {
              label: starred ? "Remove from Favourites" : "Favourite",
              onSelect: () => toggleFavourite(track.id),
            },
            { label: "Full Screen Player", onSelect: onExpand },
            ...(track.href
              ? [{ label: "Open in Apple Music", href: track.href }]
              : []),
          ]}
        />
        <IconBtn
          label="Lyrics"
          onClick={onLyrics}
          className={cn(lyricsOpen && "text-white")}
        >
          <MessageSquareQuote className="size-[16px]" />
        </IconBtn>
        <IconBtn
          label="Queue"
          className={cn("max-md:hidden", queueOpen && "text-white")}
          onClick={onQueue}
        >
          <ListMusic className="size-[16px]" />
        </IconBtn>
        <div className="group/vol flex items-center gap-1.5 max-md:hidden">
          <IconBtn
            label="Mute"
            onClick={() => setVolume(silent || volume === 0 ? 0.7 : 0)}
          >
            {silent || volume === 0 ? (
              <VolumeX className="size-[16px]" />
            ) : (
              <Volume2 className="size-[16px]" />
            )}
          </IconBtn>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={silent ? 0 : volume}
            aria-label="Volume"
            onChange={(e) => setVolume(Number(e.target.value))}
            className="am-range w-0 opacity-0 transition-all duration-200 group-hover/vol:w-20 group-hover/vol:opacity-100"
            style={{
              ["--p" as string]: `${(silent ? 0 : volume) * 100}%`,
              ["--am-red" as string]: "#fff",
            }}
          />
        </div>
      </div>
    </div>
  );
}

function IconBtn({
  label,
  children,
  className,
  onClick,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn("transition hover:text-white", className)}
    >
      {children}
    </button>
  );
}
