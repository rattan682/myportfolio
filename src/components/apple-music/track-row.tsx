"use client";

import { Cover } from "@/components/apple-music/cover";
import { Menu } from "@/components/apple-music/menu";
import type { MusicDetail } from "@/components/apple-music/types";
import { useSpatial } from "@/components/spatial/spatial-context";
import type { MusicTrack } from "@/data/spatial-media";
import { albumName, primaryArtist, slugify } from "@/data/music-lib";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

export function TrackRow({
  track,
  index,
  showAlbum = true,
  onDetail,
}: {
  track: MusicTrack;
  index: number;
  showAlbum?: boolean;
  onDetail?: (detail: MusicDetail) => void;
}) {
  const {
    musicId,
    musicPlaying,
    playTrack,
    toggleMusic,
    playNext,
    addToQueue,
    favourites,
    toggleFavourite,
  } = useSpatial();

  const on = track.id === musicId;
  const starred = favourites.includes(track.id);

  return (
    <li className="group flex items-center gap-3 px-2">
      <button
        type="button"
        onClick={() => (on ? toggleMusic() : playTrack(track.id))}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-md py-1.5 text-left"
      >
        <span className="w-5 shrink-0 text-center text-[13px] text-white/35">
          {on && musicPlaying ? (
            <span className="spatial-eq mx-auto flex h-3 items-end justify-center gap-0.5 text-[var(--am-red)]">
              <span />
              <span />
              <span />
            </span>
          ) : (
            index + 1
          )}
        </span>
        <Cover src={track.cover} alt="" className="size-10 shrink-0 rounded" />
        <span className="flex min-w-0 flex-1 items-center gap-3 border-b border-white/[0.07] pb-1.5">
          <span className="min-w-0 flex-1">
            <span
              className={cn(
                "block truncate text-[14px]",
                on ? "text-[var(--am-red)]" : "text-white"
              )}
            >
              {track.title}
            </span>
            <span className="block truncate text-[12px] text-white/45">
              {track.artist}
            </span>
          </span>
          {showAlbum ? (
            <span className="hidden w-[32%] shrink-0 truncate text-[12px] text-white/40 md:block">
              {albumName(track.album)}
            </span>
          ) : null}
          <span className="hidden shrink-0 text-[11px] text-white/30 sm:block">
            0:30
          </span>
        </span>
      </button>

      <button
        type="button"
        aria-label={starred ? "Remove from Favourites" : "Add to Favourites"}
        onClick={() => toggleFavourite(track.id)}
        className={cn(
          "shrink-0 transition",
          starred
            ? "text-[var(--am-red)]"
            : "text-white/0 hover:text-white group-hover:text-white/55"
        )}
      >
        <Star className={cn("size-4", starred && "fill-current")} />
      </button>

      <Menu
        className="shrink-0 opacity-0 transition group-hover:opacity-100"
        items={[
          { label: "Play Next", onSelect: () => playNext(track.id) },
          { label: "Add to Queue", onSelect: () => addToQueue(track.id) },
          {
            label: starred ? "Remove from Favourites" : "Favourite",
            onSelect: () => toggleFavourite(track.id),
          },
          ...(onDetail
            ? [
                {
                  label: "Go to Album",
                  onSelect: () =>
                    onDetail({
                      kind: "album",
                      id: slugify(albumName(track.album)),
                    }),
                },
                {
                  label: "Go to Artist",
                  onSelect: () =>
                    onDetail({
                      kind: "artist",
                      id: slugify(primaryArtist(track.artist)),
                    }),
                },
              ]
            : []),
          ...(track.href
            ? [{ label: "Open in Apple Music", href: track.href }]
            : []),
        ]}
      />
    </li>
  );
}
