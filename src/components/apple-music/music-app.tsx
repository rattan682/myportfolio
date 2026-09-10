"use client";

import { Cover } from "@/components/apple-music/cover";
import { FullPlayer } from "@/components/apple-music/full-player";
import { MusicMobileNav, MusicSidebar } from "@/components/apple-music/sidebar";
import { NowPlayingBar } from "@/components/apple-music/now-playing";
import type {
  MusicDetail,
  MusicScope,
  MusicView,
  StationPost,
} from "@/components/apple-music/types";
import { MusicViews } from "@/components/apple-music/views";
import { useSpatial } from "@/components/spatial/spatial-context";
import { TRACKS } from "@/data/spatial-media";
import { cn } from "@/lib/utils";
import { ChevronRight, Search, X } from "lucide-react";
import { useEffect, useState } from "react";

type Rail = "lyrics" | "queue" | null;

const VIEWS: MusicView[] = [
  "home",
  "new",
  "radio",
  "songs",
  "artists",
  "albums",
  "favourites",
  "recent",
  "projects",
  "experience",
  "blog",
  "skills",
  "education",
  "photos",
  "resume",
  "music",
  "search",
];

export function MusicApp({
  posts,
  initialView = "home",
}: {
  posts: StationPost[];
  initialView?: MusicView;
}) {
  const [view, setView] = useState<MusicView>(initialView);
  const [detail, setDetail] = useState<MusicDetail>(null);
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<MusicScope>("music");
  const [rail, setRail] = useState<Rail>("lyrics");
  const [full, setFull] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as MusicView;
    if (VIEWS.includes(hash)) setView(hash);
  }, []);

  const go = (next: MusicView) => {
    setView(next);
    setDetail(null);
  };

  return (
    <div className="am-app relative flex h-dvh flex-col overflow-hidden text-white">
      <div className="relative flex min-h-0 flex-1">
        <MusicSidebar view={view} onView={go} />

        <div className="am-stage relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          {view === "search" ? (
            <div className="relative z-20 flex h-[46px] shrink-0 items-center gap-3 px-4">
              <label className="relative mx-auto w-full max-w-[420px]">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-white/45" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Songs, projects, experience"
                  className="am-field w-full rounded-md border-0 py-[5px] pl-8 pr-3 text-[13px] text-white outline-none placeholder:text-white/40"
                />
              </label>
              <div className="am-seg flex shrink-0 rounded-md p-[2px] max-md:hidden">
                {(["music", "library"] as MusicScope[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setScope(item)}
                    className={cn(
                      "rounded-[5px] px-2.5 py-[3px] text-[12px]",
                      scope === item
                        ? "bg-white/[0.16] text-white"
                        : "text-white/60 hover:text-white"
                    )}
                  >
                    {item === "music" ? "Apple Music" : "Library"}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <main
            className={cn(
              "am-scroll relative z-10 min-h-0 flex-1 overflow-y-auto px-6 pb-32 md:px-8",
              view === "search" ? "pt-1" : "pt-6"
            )}
          >
            <MusicViews
              view={view}
              detail={detail}
              query={query}
              scope={scope}
              posts={posts}
              onDetail={setDetail}
              onView={go}
            />
          </main>
        </div>

        {rail ? (
          <MusicRail
            mode={rail}
            onClose={() => setRail(null)}
            onMode={setRail}
          />
        ) : (
          <button
            type="button"
            aria-label="Show lyrics"
            onClick={() => setRail("lyrics")}
            className="am-rail-tab absolute right-0 top-1/2 z-30 hidden -translate-y-1/2 rounded-l-md py-3 pl-1 pr-0.5 text-white/70 hover:text-white xl:block"
          >
            <ChevronRight className="size-4 rotate-180" />
          </button>
        )}

        <NowPlayingBar
          lyricsOpen={rail === "lyrics"}
          queueOpen={rail === "queue"}
          onLyrics={() => setRail((r) => (r === "lyrics" ? null : "lyrics"))}
          onQueue={() => setRail((r) => (r === "queue" ? null : "queue"))}
          onExpand={() => setFull(true)}
        />
      </div>
      <MusicMobileNav view={view} onView={go} />
      {full ? <FullPlayer onClose={() => setFull(false)} /> : null}
    </div>
  );
}

function MusicRail({
  mode,
  onClose,
  onMode,
}: {
  mode: Rail;
  onClose: () => void;
  onMode: (mode: Rail) => void;
}) {
  const { musicId, playTrack, queue, clearQueue, shuffle, repeat } =
    useSpatial();

  const current = TRACKS.find((track) => track.id === musicId) ?? TRACKS[0];
  const queued = queue
    .map((id) => TRACKS.find((track) => track.id === id))
    .filter((track): track is (typeof TRACKS)[number] => Boolean(track));
  const index = TRACKS.findIndex((track) => track.id === musicId);
  const upNext = TRACKS.slice(index + 1);

  return (
    <aside className="am-rail relative hidden w-[240px] shrink-0 flex-col border-l border-white/[0.07] xl:flex">
      <div className="flex items-center gap-2 px-3 py-2.5">
        <button
          type="button"
          onClick={() => onMode("queue")}
          className={cn(
            "text-[12px] font-semibold",
            mode === "queue" ? "text-white" : "text-white/40 hover:text-white/70"
          )}
        >
          Playing Next
        </button>
        <button
          type="button"
          onClick={() => onMode("lyrics")}
          className={cn(
            "text-[12px] font-semibold",
            mode === "lyrics" ? "text-white" : "text-white/40 hover:text-white/70"
          )}
        >
          Lyrics
        </button>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="ml-auto text-white/45 hover:text-white"
        >
          <X className="size-3.5" />
        </button>
      </div>

      {mode === "queue" ? (
        <div className="am-scroll min-h-0 flex-1 overflow-y-auto px-2 pb-28">
          <QueueRow track={current} caption="Now Playing" onPlay={playTrack} />

          {queued.length ? (
            <>
              <div className="mt-3 flex items-center justify-between px-1.5">
                <span className="text-[11px] font-medium text-white/40">
                  Queue
                </span>
                <button
                  type="button"
                  onClick={clearQueue}
                  className="text-[11px] text-[var(--am-red)]"
                >
                  Clear
                </button>
              </div>
              {queued.map((track) => (
                <QueueRow key={track.id} track={track} onPlay={playTrack} />
              ))}
            </>
          ) : null}

          <p className="mt-3 px-1.5 text-[11px] font-medium text-white/40">
            {shuffle ? "Shuffling Soft Tunes" : "Continue from Soft Tunes"}
            {repeat !== "off" ? ` · repeat ${repeat}` : ""}
          </p>
          {(upNext.length ? upNext : TRACKS.slice(0, index)).map((track) => (
            <QueueRow key={track.id} track={track} onPlay={playTrack} />
          ))}
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center">
          <p className="text-[12px] font-semibold text-white/60">
            No Lyrics Available
          </p>
          <p className="mt-1 text-[12px] leading-snug text-white/35">
            There aren&apos;t any lyrics available for this song.
          </p>
        </div>
      )}
    </aside>
  );
}

function QueueRow({
  track,
  caption,
  onPlay,
}: {
  track: (typeof TRACKS)[number];
  caption?: string;
  onPlay: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onPlay(track.id)}
      className="flex w-full items-center gap-2 rounded-md px-1.5 py-1.5 text-left hover:bg-white/[0.06]"
    >
      <Cover src={track.cover} alt="" className="size-9 shrink-0 rounded" />
      <span className="min-w-0">
        {caption ? (
          <span className="block text-[10px] uppercase tracking-wide text-[var(--am-red)]">
            {caption}
          </span>
        ) : null}
        <span className="block truncate text-[12px] text-white">
          {track.title}
        </span>
        <span className="block truncate text-[11px] text-white/45">
          {track.artist}
        </span>
      </span>
    </button>
  );
}
