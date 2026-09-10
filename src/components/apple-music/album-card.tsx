"use client";

import { Cover } from "@/components/apple-music/cover";
import { Play } from "lucide-react";

export function AlbumCard({
  title,
  subtitle,
  src,
  fit,
  playing,
  onOpen,
  onPlay,
}: {
  title: string;
  subtitle: string;
  src: string;
  fit?: "cover" | "contain";
  playing?: boolean;
  onOpen: () => void;
  onPlay?: () => void;
}) {
  return (
    <div className="group w-[142px] shrink-0 text-left md:w-[152px]">
      <button type="button" onClick={onOpen} className="relative block w-full">
        <Cover
          src={src}
          alt={title}
          fit={fit}
          className="aspect-square w-full rounded-md"
        />
        {onPlay ? (
          <span
            role="button"
            tabIndex={0}
            aria-label={`Play ${title}`}
            onClick={(event) => {
              event.stopPropagation();
              onPlay();
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") onPlay();
            }}
            className="absolute bottom-2 right-2 flex size-8 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur transition group-hover:opacity-100"
          >
            <Play className="size-3.5 fill-current pl-0.5" />
          </span>
        ) : null}
      </button>
      <button
        type="button"
        onClick={onOpen}
        className="mt-1.5 block w-full text-left"
      >
        <p className="line-clamp-2 text-[12px] leading-snug text-white">
          {playing ? (
            <span className="mr-1 text-[var(--am-red)]">▶</span>
          ) : null}
          {title}
        </p>
        <p className="truncate text-[12px] text-white/45">{subtitle}</p>
      </button>
    </div>
  );
}
