"use client";

import { AlbumCard } from "@/components/apple-music/album-card";
import { Cover } from "@/components/apple-music/cover";
import { PostArt } from "@/components/apple-music/post-art";
import { TrackRow } from "@/components/apple-music/track-row";
import type {
  MusicDetail,
  MusicScope,
  MusicView,
  StationPost,
} from "@/components/apple-music/types";
import { useSpatial } from "@/components/spatial/spatial-context";
import {
  ALBUMS,
  ARTISTS,
  albumName,
  primaryArtist,
  slugify,
  tracksByIds,
} from "@/data/music-lib";
import { DATA } from "@/data/resume";
import { GALLERY, RESUME_FILE, TRACKS } from "@/data/spatial-media";
import { cn } from "@/lib/utils";
import { ChevronRight, Pause, Play, Shuffle, Star } from "lucide-react";
import { useState } from "react";

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function heading(text: string) {
  return (
    <h1 className="text-[26px] font-bold tracking-tight text-white md:text-[30px]">
      {text}
    </h1>
  );
}

function Shelf({
  title,
  chevron,
  children,
}: {
  title: string;
  chevron?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-7 first:mt-5">
      <h2 className="flex items-center gap-0.5 text-[15px] font-bold text-white">
        {title}
        {chevron ? <ChevronRight className="size-4 text-white/45" /> : null}
      </h2>
      <div className="am-row mt-3 flex gap-4 overflow-x-auto pb-1">
        {children}
      </div>
    </section>
  );
}

/** Queues a set of tracks and starts the first, like tapping an album. */
function useStation() {
  const { playTrack, addToQueue, clearQueue } = useSpatial();
  return (ids: string[], shuffled = false) => {
    if (!ids.length) return;
    const order = shuffled
      ? [...ids].sort(() => Math.random() - 0.5)
      : ids;
    clearQueue();
    playTrack(order[0]);
    order.slice(1).forEach(addToQueue);
  };
}

function PlayRow({
  ids,
  className,
}: {
  ids: string[];
  className?: string;
}) {
  const { musicPlaying, toggleMusic, musicId } = useSpatial();
  const station = useStation();
  const inSet = ids.includes(musicId);

  return (
    <div className={cn("flex gap-2", className)}>
      <button
        type="button"
        onClick={() => (inSet && musicPlaying ? toggleMusic() : station(ids))}
        className="flex items-center gap-2 rounded-md bg-[var(--am-red)] px-4 py-1.5 text-[13px] font-semibold text-white"
      >
        {inSet && musicPlaying ? (
          <Pause className="size-3.5 fill-current" />
        ) : (
          <Play className="size-3.5 fill-current pl-0.5" />
        )}
        {inSet && musicPlaying ? "Pause" : "Play"}
      </button>
      <button
        type="button"
        onClick={() => station(ids, true)}
        className="am-card flex items-center gap-2 rounded-md px-4 py-1.5 text-[13px] font-semibold text-white"
      >
        <Shuffle className="size-3.5" />
        Shuffle
      </button>
    </div>
  );
}

export function MusicViews({
  view,
  detail,
  query,
  scope,
  posts,
  onDetail,
  onView,
}: {
  view: MusicView;
  detail: MusicDetail;
  query: string;
  scope: MusicScope;
  posts: StationPost[];
  onDetail: (detail: MusicDetail) => void;
  onView: (view: MusicView) => void;
}) {
  if (detail) {
    return (
      <Detail
        detail={detail}
        posts={posts}
        onBack={() => onDetail(null)}
        onOpen={onDetail}
      />
    );
  }
  if (view === "home") return <HomeView onDetail={onDetail} />;
  if (view === "new") return <NewView posts={posts} onDetail={onDetail} />;
  if (view === "radio") return <RadioView onDetail={onDetail} />;
  if (view === "songs") return <SongsView onDetail={onDetail} />;
  if (view === "artists") return <ArtistsView onDetail={onDetail} />;
  if (view === "albums") return <AlbumsView onDetail={onDetail} />;
  if (view === "favourites") return <FavouritesView onDetail={onDetail} onView={onView} />;
  if (view === "recent") return <RecentView onDetail={onDetail} onView={onView} />;
  if (view === "projects") return <ProjectsView onDetail={onDetail} />;
  if (view === "blog") return <BlogView posts={posts} onDetail={onDetail} />;
  if (view === "experience") return <ExperienceView onDetail={onDetail} />;
  if (view === "skills") return <SkillsView />;
  if (view === "education") return <EducationView />;
  if (view === "photos") return <Photos onDetail={onDetail} />;
  if (view === "resume") return <ResumeView />;
  if (view === "music") return <MusicList onDetail={onDetail} />;
  return (
    <SearchView
      query={query}
      scope={scope}
      posts={posts}
      onDetail={onDetail}
      onView={onView}
    />
  );
}

function HomeView({ onDetail }: { onDetail: (detail: MusicDetail) => void }) {
  const { musicPlaying, playTrack, toggleMusic, musicId } = useSpatial();
  const station = useStation();

  return (
    <div>
      {heading("Home")}

      <Shelf title="Top Picks for You">
        <button
          type="button"
          onClick={() => onDetail({ kind: "profile" })}
          className="am-card relative h-[268px] w-[200px] shrink-0 overflow-hidden rounded-lg text-left"
        >
          <span className="absolute right-3 top-3 text-[11px] text-white/60">
            Portfolio
          </span>
          <span className="absolute left-1/2 top-[74px] block -translate-x-1/2">
            <Cover
              src={DATA.avatarUrl}
              alt=""
              className="size-[110px] rounded-full ring-2 ring-white/20"
            />
          </span>
          <span className="absolute bottom-3 left-3 right-3 block">
            <span className="block text-[11px] text-white/55">Featuring</span>
            <span className="block text-[14px] font-semibold text-white">
              {DATA.name} &amp; Similar Work
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => station(TRACKS.map((track) => track.id), true)}
          className="am-station relative h-[268px] w-[200px] shrink-0 overflow-hidden rounded-lg text-left"
        >
          <span className="absolute bottom-3 left-3 right-3 block">
            <span className="block text-[11px] text-white/75">Made for You</span>
            <span className="block text-[14px] font-semibold text-white">
              {DATA.name}&apos;s Station
            </span>
          </span>
          <span className="absolute bottom-[52px] right-3 flex size-8 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur">
            <Play className="size-4 fill-current pl-0.5" />
          </span>
        </button>

        {DATA.projects.slice(0, 3).map((project, i) => (
          <PickCard
            key={project.title}
            src={project.image}
            fit={project.imageFit}
            eyebrow={i === 0 ? "New Release" : "Project"}
            title={project.title}
            subtitle={project.technologies.slice(0, 2).join(", ")}
            onClick={() => onDetail({ kind: "project", id: slug(project.title) })}
          />
        ))}
      </Shelf>

      <Shelf title="Recently Played" chevron>
        {DATA.projects.map((project) => (
          <AlbumCard
            key={project.title}
            title={project.title}
            subtitle={project.technologies.slice(0, 2).join(", ")}
            src={project.image}
            fit={project.imageFit}
            onOpen={() => onDetail({ kind: "project", id: slug(project.title) })}
          />
        ))}
      </Shelf>

      <Shelf title="Soft Tunes" chevron>
        {TRACKS.map((track) => (
          <AlbumCard
            key={track.id}
            title={track.title}
            subtitle={track.artist}
            src={track.cover}
            playing={track.id === musicId && musicPlaying}
            onOpen={() =>
              onDetail({ kind: "album", id: slugify(albumName(track.album)) })
            }
            onPlay={() =>
              track.id === musicId && musicPlaying
                ? toggleMusic()
                : playTrack(track.id)
            }
          />
        ))}
      </Shelf>

      <Shelf title="Artists" chevron>
        {ARTISTS.map((artist) => (
          <button
            key={artist.id}
            type="button"
            onClick={() => onDetail({ kind: "artist", id: artist.id })}
            className="w-[130px] shrink-0"
          >
            <Cover
              src={artist.cover}
              alt=""
              className="size-[130px] rounded-full"
            />
            <p className="mt-2 truncate text-center text-[12px] text-white">
              {artist.name}
            </p>
          </button>
        ))}
      </Shelf>

      <Shelf title="Experience" chevron>
        {DATA.work.map((job) => (
          <AlbumCard
            key={job.company}
            title={job.company}
            subtitle={`${job.title} · ${job.start}`}
            src={job.logoUrl}
            fit="contain"
            onOpen={() => onDetail({ kind: "job", id: slug(job.company) })}
          />
        ))}
      </Shelf>

      <section className="mt-7">
        <h2 className="text-[15px] font-bold text-white">Skills</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {DATA.skills.map((skill) => (
            <span
              key={skill}
              className="am-chip rounded-full px-3 py-1.5 text-[12px] text-white/80"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

function PickCard({
  src,
  fit,
  eyebrow,
  title,
  subtitle,
  onClick,
}: {
  src: string;
  fit?: "cover" | "contain";
  eyebrow: string;
  title: string;
  subtitle: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="am-card flex h-[268px] w-[200px] shrink-0 flex-col overflow-hidden rounded-lg text-left"
    >
      <Cover src={src} alt="" fit={fit} className="h-[196px] w-full rounded-none" />
      <span className="block px-3 py-2">
        <span className="block text-[11px] text-white/55">{eyebrow}</span>
        <span className="mt-0.5 block truncate text-[13px] font-semibold text-white">
          {title}
        </span>
        <span className="block truncate text-[12px] text-white/45">
          {subtitle}
        </span>
      </span>
    </button>
  );
}

function NewView({
  posts,
  onDetail,
}: {
  posts: StationPost[];
  onDetail: (detail: MusicDetail) => void;
}) {
  const featured = DATA.projects[0];
  return (
    <div>
      {heading("New")}

      <section className="mt-5">
        <button
          type="button"
          onClick={() => onDetail({ kind: "project", id: slug(featured.title) })}
          className="relative block h-[240px] w-full overflow-hidden rounded-xl text-left"
        >
          <Cover
            src={featured.image}
            alt=""
            fit={featured.imageFit}
            className="absolute inset-0 rounded-none"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <span className="absolute bottom-4 left-5 right-5 block">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-white/70">
              Featured Release
            </span>
            <span className="mt-1 block text-[24px] font-bold text-white">
              {featured.title}
            </span>
            <span className="block text-[13px] text-white/70">
              {featured.technologies.slice(0, 3).join(" · ")}
            </span>
          </span>
        </button>
      </section>

      <Shelf title="New Music">
        {TRACKS.slice(0, 8).map((track) => (
          <AlbumCard
            key={track.id}
            title={track.title}
            subtitle={track.artist}
            src={track.cover}
            onOpen={() =>
              onDetail({ kind: "album", id: slugify(albumName(track.album)) })
            }
          />
        ))}
      </Shelf>

      <Shelf title="Latest Notes">
        {posts.map((post) => (
          <button
            key={post.slug}
            type="button"
            onClick={() => onDetail({ kind: "post", id: post.slug })}
            className="w-[142px] shrink-0 text-left md:w-[152px]"
          >
            <PostArt
              slug={post.slug}
              title={post.title}
              image={post.image}
              className="aspect-square w-full rounded-md"
            />
            <p className="mt-1.5 line-clamp-2 text-[12px] leading-snug text-white">
              {post.title}
            </p>
            <p className="truncate text-[12px] text-white/45">{post.date}</p>
          </button>
        ))}
      </Shelf>

      <Shelf title="New in Portfolio">
        {DATA.projects.slice(1).map((project) => (
          <AlbumCard
            key={project.title}
            title={project.title}
            subtitle={project.technologies.slice(0, 2).join(", ")}
            src={project.image}
            fit={project.imageFit}
            onOpen={() => onDetail({ kind: "project", id: slug(project.title) })}
          />
        ))}
      </Shelf>
    </div>
  );
}

function RadioView({ onDetail }: { onDetail: (detail: MusicDetail) => void }) {
  const station = useStation();
  const all = TRACKS.map((track) => track.id);

  return (
    <div>
      {heading("Radio")}
      <p className="mt-1 text-[13px] text-white/45">
        Stations built from the library
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => station(all, true)}
          className="am-station relative h-[168px] overflow-hidden rounded-xl text-left"
        >
          <span className="absolute bottom-4 left-4 block">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-white/75">
              Station
            </span>
            <span className="block text-[20px] font-bold text-white">
              {DATA.name}&apos;s Station
            </span>
            <span className="block text-[12px] text-white/70">
              Soft · shuffled
            </span>
          </span>
        </button>

        {ARTISTS.slice(0, 5).map((artist) => (
          <div
            key={artist.id}
            className="relative h-[168px] overflow-hidden rounded-xl"
          >
            <Cover
              src={artist.cover}
              alt=""
              className="absolute inset-0 rounded-none"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
              <button
                type="button"
                onClick={() => onDetail({ kind: "artist", id: artist.id })}
                className="min-w-0 text-left"
              >
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-white/75">
                  Artist Station
                </span>
                <span className="block truncate text-[18px] font-bold text-white">
                  {artist.name}
                </span>
              </button>
              <button
                type="button"
                aria-label={`Play ${artist.name} station`}
                onClick={() => station(artist.trackIds, true)}
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur"
              >
                <Play className="size-4 fill-current pl-0.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SongsView({ onDetail }: { onDetail: (detail: MusicDetail) => void }) {
  const [sort, setSort] = useState<"title" | "artist" | "album">("title");

  const sorted = [...TRACKS].sort((a, b) => {
    if (sort === "artist") return a.artist.localeCompare(b.artist);
    if (sort === "album")
      return albumName(a.album).localeCompare(albumName(b.album));
    return a.title.localeCompare(b.title);
  });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          {heading("Songs")}
          <p className="mt-1 text-[13px] text-white/45">
            {TRACKS.length} soft tunes · 30-second previews
          </p>
        </div>
        <div className="am-seg flex rounded-md p-[2px]">
          {(["title", "artist", "album"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSort(item)}
              className={cn(
                "rounded-[5px] px-2.5 py-[3px] text-[12px] capitalize",
                sort === item
                  ? "bg-white/[0.16] text-white"
                  : "text-white/60 hover:text-white"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <PlayRow ids={sorted.map((track) => track.id)} className="mt-5" />

      <ul className="mt-5">
        {sorted.map((track, i) => (
          <TrackRow
            key={track.id}
            track={track}
            index={i}
            onDetail={onDetail}
          />
        ))}
      </ul>
    </div>
  );
}

function ArtistsView({ onDetail }: { onDetail: (detail: MusicDetail) => void }) {
  return (
    <div>
      {heading("Artists")}
      <p className="mt-1 text-[13px] text-white/45">{ARTISTS.length} artists</p>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-7">
        {ARTISTS.map((artist) => (
          <button
            key={artist.id}
            type="button"
            onClick={() => onDetail({ kind: "artist", id: artist.id })}
            className="w-[132px]"
          >
            <Cover
              src={artist.cover}
              alt=""
              className="size-[132px] rounded-full"
            />
            <p className="mt-2 truncate text-center text-[13px] text-white">
              {artist.name}
            </p>
            <p className="truncate text-center text-[12px] text-white/45">
              {artist.trackIds.length} song
              {artist.trackIds.length === 1 ? "" : "s"}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

function AlbumsView({ onDetail }: { onDetail: (detail: MusicDetail) => void }) {
  return (
    <div>
      {heading("Albums")}
      <p className="mt-1 text-[13px] text-white/45">{ALBUMS.length} albums</p>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-7">
        {ALBUMS.map((album) => (
          <AlbumCard
            key={album.id}
            title={album.name}
            subtitle={album.artist}
            src={album.cover}
            onOpen={() => onDetail({ kind: "album", id: album.id })}
          />
        ))}
      </div>
    </div>
  );
}

function FavouritesView({
  onDetail,
  onView,
}: {
  onDetail: (detail: MusicDetail) => void;
  onView: (view: MusicView) => void;
}) {
  const { favourites } = useSpatial();
  const tracks = tracksByIds(favourites);

  return (
    <div>
      {heading("Favourite Songs")}
      <p className="mt-1 text-[13px] text-white/45">
        {tracks.length} song{tracks.length === 1 ? "" : "s"}
      </p>

      {tracks.length ? (
        <>
          <PlayRow ids={tracks.map((track) => track.id)} className="mt-5" />
          <ul className="mt-5">
            {tracks.map((track, i) => (
              <TrackRow
                key={track.id}
                track={track}
                index={i}
                onDetail={onDetail}
              />
            ))}
          </ul>
        </>
      ) : (
        <div className="mt-10 flex flex-col items-center text-center">
          <Star className="size-8 text-white/20" />
          <p className="mt-3 text-[14px] text-white/60">No favourites yet</p>
          <p className="mt-1 text-[13px] text-white/35">
            Tap the star on any song, or press F while it plays.
          </p>
          <button
            type="button"
            onClick={() => onView("songs")}
            className="mt-4 text-[13px] text-[var(--am-red)]"
          >
            Browse Songs
          </button>
        </div>
      )}
    </div>
  );
}

function RecentView({
  onDetail,
  onView,
}: {
  onDetail: (detail: MusicDetail) => void;
  onView: (view: MusicView) => void;
}) {
  const { history } = useSpatial();
  const tracks = tracksByIds(history);

  return (
    <div>
      {heading("Recently Played")}
      <p className="mt-1 text-[13px] text-white/45">This session</p>

      {tracks.length ? (
        <ul className="mt-5">
          {tracks.map((track, i) => (
            <TrackRow
              key={track.id}
              track={track}
              index={i}
              onDetail={onDetail}
            />
          ))}
        </ul>
      ) : (
        <div className="mt-10 flex flex-col items-center text-center">
          <p className="text-[14px] text-white/60">Nothing played yet</p>
          <button
            type="button"
            onClick={() => onView("music")}
            className="mt-3 text-[13px] text-[var(--am-red)]"
          >
            Open Soft Tunes
          </button>
        </div>
      )}
    </div>
  );
}

function ProjectsView({ onDetail }: { onDetail: (detail: MusicDetail) => void }) {
  return (
    <div>
      {heading("Projects")}
      <p className="mt-1 text-[13px] text-white/45">
        {DATA.projects.length} projects
      </p>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-7">
        {DATA.projects.map((project) => (
          <AlbumCard
            key={project.title}
            title={project.title}
            subtitle={project.technologies.slice(0, 2).join(", ")}
            src={project.image}
            fit={project.imageFit}
            onOpen={() => onDetail({ kind: "project", id: slug(project.title) })}
          />
        ))}
      </div>
    </div>
  );
}

function ExperienceView({ onDetail }: { onDetail: (detail: MusicDetail) => void }) {
  return (
    <div>
      {heading("Experience")}
      <ul className="mt-5">
        {DATA.work.map((job) => (
          <li key={job.company}>
            <button
              type="button"
              onClick={() => onDetail({ kind: "job", id: slug(job.company) })}
              className="flex w-full items-center gap-3 rounded-md px-1 py-2 text-left hover:bg-white/[0.05]"
            >
              <Cover
                src={job.logoUrl}
                alt=""
                fit="contain"
                className="size-11 rounded"
              />
              <span className="min-w-0 flex-1 border-b border-white/[0.07] pb-2">
                <span className="block text-[14px] text-white">{job.company}</span>
                <span className="text-[12px] text-white/45">{job.title}</span>
              </span>
              <span className="shrink-0 text-[12px] text-white/35">
                {job.start} – {job.end}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SkillsView() {
  return (
    <div>
      {heading("Skills")}
      <p className="mt-1 text-[13px] text-white/45">{DATA.skills.length} tools</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {DATA.skills.map((skill) => (
          <span
            key={skill}
            className="am-chip rounded-full px-3.5 py-2 text-[13px] text-white/85"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function EducationView() {
  return (
    <div>
      {heading("Education")}
      <ul className="mt-5">
        {DATA.education.map((item) => (
          <li
            key={`${item.school}-${item.degree}`}
            className="flex items-start justify-between gap-4 border-b border-white/[0.07] px-1 py-3"
          >
            <span>
              <span className="block text-[14px] text-white">{item.degree}</span>
              <span className="text-[12px] text-white/45">{item.school}</span>
            </span>
            <span className="shrink-0 text-[12px] text-white/35">
              {item.start} – {item.end}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MusicList({ onDetail }: { onDetail: (detail: MusicDetail) => void }) {
  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
        <Cover
          src={TRACKS[0].cover}
          alt=""
          className="size-[150px] shrink-0 rounded-lg sm:size-[168px]"
        />
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-white/45">
            Playlist
          </p>
          <h1 className="mt-1 text-[30px] font-bold tracking-tight text-white">
            Soft Tunes
          </h1>
          <p className="mt-1 text-[13px] text-white/50">
            {TRACKS.length} soft tunes · ambient & instrumental
          </p>
          <PlayRow ids={TRACKS.map((track) => track.id)} className="mt-4" />
        </div>
      </div>

      <ul className="mt-7">
        {TRACKS.map((track, i) => (
          <TrackRow
            key={track.id}
            track={track}
            index={i}
            onDetail={onDetail}
          />
        ))}
      </ul>
    </div>
  );
}

function Photos({ onDetail }: { onDetail: (detail: MusicDetail) => void }) {
  return (
    <div>
      {heading("Photos")}
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-7">
        {GALLERY.map((photo) => (
          <AlbumCard
            key={photo.id}
            title={photo.name}
            subtitle="Photo"
            src={photo.src}
            onOpen={() => onDetail({ kind: "photo", id: photo.id })}
          />
        ))}
      </div>
    </div>
  );
}

function ResumeView() {
  return (
    <div>
      {heading("Resume")}
      <p className="mt-1 text-[13px] text-white/45">PDF</p>
      <a
        href={RESUME_FILE.href}
        target="_blank"
        rel="noreferrer"
        className="mt-5 flex w-full max-w-md items-center gap-3 rounded-md px-2 py-2 hover:bg-white/[0.05]"
      >
        <span className="am-card flex size-11 items-center justify-center rounded text-[11px] font-semibold text-[var(--am-red)]">
          PDF
        </span>
        <span>
          <span className="block text-[14px] text-white">{RESUME_FILE.name}</span>
          <span className="text-[12px] text-white/45">Open</span>
        </span>
      </a>
    </div>
  );
}

function BlogView({
  posts,
  onDetail,
}: {
  posts: StationPost[];
  onDetail: (detail: MusicDetail) => void;
}) {
  return (
    <div>
      {heading("Blog")}
      <p className="mt-1 text-[13px] text-white/45">{posts.length} notes</p>
      <ul className="mt-5">
        {posts.map((post) => (
          <li key={post.slug}>
            <button
              type="button"
              onClick={() => onDetail({ kind: "post", id: post.slug })}
              className="flex w-full items-start gap-3 rounded-md px-1 py-2 text-left hover:bg-white/[0.05]"
            >
              <PostArt
                slug={post.slug}
                title={post.title}
                image={post.image}
                className="size-12 shrink-0 rounded"
              />
              <span className="min-w-0 flex-1 border-b border-white/[0.07] pb-2">
                <span className="block text-[14px] text-white">{post.title}</span>
                <span className="mt-0.5 block text-[12px] text-white/40">
                  {post.date}
                </span>
                {post.summary ? (
                  <span className="mt-1 block text-[12px] leading-snug text-white/55">
                    {post.summary}
                  </span>
                ) : null}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const CATEGORIES: {
  label: string;
  view: MusicView;
  color: string;
  src?: string;
}[] = [
  { label: "Soft Tunes", view: "music", color: "#1a3a8f", src: TRACKS[0].cover },
  { label: "Projects", view: "projects", color: "#f5344a", src: "/highpointfurniture-banner.jpg" },
  { label: "Experience", view: "experience", color: "#a97ad8", src: "/psquare-logo.png" },
  { label: "Blog", view: "blog", color: "#7d1f24" },
  { label: "Radio", view: "radio", color: "#f16a9a" },
  { label: "Artists", view: "artists", color: "#4a7dd8", src: TRACKS[2]?.cover },
  { label: "Albums", view: "albums", color: "#c8801f", src: TRACKS[3]?.cover },
  { label: "Skills", view: "skills", color: "#23b04a" },
  { label: "Photos", view: "photos", color: "#8a8f2a", src: "/gallery/cafe.jpg" },
  { label: "Education", view: "education", color: "#ff3b30" },
  { label: "Resume", view: "resume", color: "#7b3fa0" },
  { label: "Favourites", view: "favourites", color: "#6a4a9c" },
];

function SearchView({
  query,
  scope,
  posts,
  onDetail,
  onView,
}: {
  query: string;
  scope: MusicScope;
  posts: StationPost[];
  onDetail: (detail: MusicDetail) => void;
  onView: (view: MusicView) => void;
}) {
  const [recent, setRecent] = useState([
    {
      title: TRACKS[0].title,
      caption: `Song · ${primaryArtist(TRACKS[0].artist)}`,
      src: TRACKS[0].cover,
    },
    { title: "Soft Tunes", caption: "Playlist", src: TRACKS[2].cover },
    {
      title: DATA.projects[0].title,
      caption: `Project · ${DATA.projects[0].technologies[0]}`,
      src: DATA.projects[0].image,
    },
  ]);

  const q = query.trim().toLowerCase();
  const library = scope === "library";
  const { playTrack, favourites } = useSpatial();

  const tracks = (library ? tracksByIds(favourites) : TRACKS).filter((t) =>
    `${t.title} ${t.artist} ${t.album ?? ""}`.toLowerCase().includes(q)
  );
  const albums = ALBUMS.filter((a) =>
    `${a.name} ${a.artist}`.toLowerCase().includes(q)
  );
  const artists = ARTISTS.filter((a) => a.name.toLowerCase().includes(q));
  const projects = DATA.projects.filter((p) =>
    `${p.title} ${p.description}`.toLowerCase().includes(q)
  );
  const jobs = DATA.work.filter((j) =>
    `${j.company} ${j.title}`.toLowerCase().includes(q)
  );
  const notes = posts.filter((p) =>
    `${p.title} ${p.summary ?? ""}`.toLowerCase().includes(q)
  );
  const skills = DATA.skills.filter((s) => s.toLowerCase().includes(q));

  if (!q) {
    return (
      <div>
        {recent.length ? (
          <section className="mt-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-white">
                Recently Searched
              </h2>
              <button
                type="button"
                onClick={() => setRecent([])}
                className="text-[12px] text-[var(--am-red)]"
              >
                Clear
              </button>
            </div>
            <div className="am-row mt-3 flex gap-3 overflow-x-auto pb-1">
              {recent.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => onView("music")}
                  className="am-card flex w-[210px] shrink-0 items-center gap-2 rounded-md p-2 text-left"
                >
                  <Cover src={item.src} alt="" className="size-8 rounded" />
                  <span className="min-w-0">
                    <span className="block truncate text-[12px] text-white">
                      {item.title}
                    </span>
                    <span className="block truncate text-[11px] text-white/45">
                      {item.caption}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-6">
          <h2 className="text-[15px] font-bold text-white">Browse Categories</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 pb-2 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORIES.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onView(item.view)}
                className="relative aspect-[5/3] overflow-hidden rounded-lg text-left"
                style={{ background: item.color }}
              >
                {item.src ? (
                  <img
                    src={encodeURI(item.src)}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-85"
                  />
                ) : null}
                <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2.5 text-[13px] font-bold text-white drop-shadow">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const empty =
    !tracks.length &&
    !albums.length &&
    !artists.length &&
    !projects.length &&
    !jobs.length &&
    !notes.length &&
    !skills.length;

  return (
    <div className="pt-3">
      {empty ? <p className="text-sm text-white/40">No results.</p> : null}

      {tracks.length ? (
        <Shelf title="Songs">
          {tracks.map((track) => (
            <AlbumCard
              key={track.id}
              title={track.title}
              subtitle={track.artist}
              src={track.cover}
              onOpen={() => playTrack(track.id)}
              onPlay={() => playTrack(track.id)}
            />
          ))}
        </Shelf>
      ) : null}

      {albums.length ? (
        <Shelf title="Albums">
          {albums.map((album) => (
            <AlbumCard
              key={album.id}
              title={album.name}
              subtitle={album.artist}
              src={album.cover}
              onOpen={() => onDetail({ kind: "album", id: album.id })}
            />
          ))}
        </Shelf>
      ) : null}

      {artists.length ? (
        <Shelf title="Artists">
          {artists.map((artist) => (
            <button
              key={artist.id}
              type="button"
              onClick={() => onDetail({ kind: "artist", id: artist.id })}
              className="w-[120px] shrink-0"
            >
              <Cover
                src={artist.cover}
                alt=""
                className="size-[120px] rounded-full"
              />
              <p className="mt-2 truncate text-center text-[12px] text-white">
                {artist.name}
              </p>
            </button>
          ))}
        </Shelf>
      ) : null}

      {projects.length ? (
        <Shelf title="Projects">
          {projects.map((project) => (
            <AlbumCard
              key={project.title}
              title={project.title}
              subtitle={project.technologies.slice(0, 2).join(", ")}
              src={project.image}
              fit={project.imageFit}
              onOpen={() => onDetail({ kind: "project", id: slug(project.title) })}
            />
          ))}
        </Shelf>
      ) : null}

      {jobs.length ? (
        <section className="mt-7">
          <h2 className="text-[15px] font-bold text-white">Experience</h2>
          <ul className="mt-2">
            {jobs.map((job) => (
              <li key={job.company}>
                <button
                  type="button"
                  onClick={() => onDetail({ kind: "job", id: slug(job.company) })}
                  className="flex w-full items-center gap-3 rounded-md px-1 py-2 text-left hover:bg-white/[0.05]"
                >
                  <Cover
                    src={job.logoUrl}
                    alt=""
                    fit="contain"
                    className="size-10 rounded"
                  />
                  <span>
                    <span className="block text-[13px] text-white">
                      {job.company}
                    </span>
                    <span className="text-[12px] text-white/45">{job.title}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {notes.length ? (
        <section className="mt-7">
          <h2 className="text-[15px] font-bold text-white">Blog</h2>
          <ul className="mt-2">
            {notes.map((post) => (
              <li key={post.slug}>
                <button
                  type="button"
                  onClick={() => onDetail({ kind: "post", id: post.slug })}
                  className="flex w-full items-center gap-3 px-1 py-1.5 text-left"
                >
                  <PostArt
                    slug={post.slug}
                    title={post.title}
                    image={post.image}
                    className="size-9 shrink-0 rounded"
                  />
                  <span className="text-[13px] text-white">{post.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {skills.length ? (
        <section className="mt-7 pb-4">
          <h2 className="text-[15px] font-bold text-white">Skills</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="am-chip rounded-full px-3 py-1.5 text-[12px] text-white/80"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function Detail({
  detail,
  posts,
  onBack,
  onOpen,
}: {
  detail: Exclude<MusicDetail, null>;
  posts: StationPost[];
  onBack: () => void;
  onOpen: (detail: MusicDetail) => void;
}) {
  const { musicPlaying, toggleMusic, playTrack } = useSpatial();

  if (detail.kind === "album") {
    const album = ALBUMS.find((item) => item.id === detail.id);
    if (!album) return null;
    const tracks = tracksByIds(album.trackIds);
    return (
      <div>
        <Back onBack={onBack} />
        <div className="mt-2 flex flex-col gap-6 md:flex-row md:items-end">
          <Cover
            src={album.cover}
            alt=""
            className="size-[200px] shrink-0 rounded-lg md:size-[220px]"
          />
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-white/45">Album</p>
            <h1 className="mt-1 text-[30px] font-bold leading-tight text-white md:text-[38px]">
              {album.name}
            </h1>
            <button
              type="button"
              onClick={() => onOpen({ kind: "artist", id: slugify(album.artist) })}
              className="mt-1 text-[15px] text-[var(--am-red)]"
            >
              {album.artist}
            </button>
            <PlayRow ids={album.trackIds} className="mt-5" />
          </div>
        </div>
        <ul className="mt-7">
          {tracks.map((track, i) => (
            <TrackRow
              key={track.id}
              track={track}
              index={i}
              showAlbum={false}
              onDetail={onOpen}
            />
          ))}
        </ul>
      </div>
    );
  }

  if (detail.kind === "artist") {
    const artist = ARTISTS.find((item) => item.id === detail.id);
    if (!artist) return null;
    const tracks = tracksByIds(artist.trackIds);
    const albums = ALBUMS.filter((album) => album.artist === artist.name);
    return (
      <div>
        <Back onBack={onBack} />
        <div className="mt-2 flex flex-col items-center gap-4 text-center">
          <Cover
            src={artist.cover}
            alt=""
            className="size-[168px] rounded-full"
          />
          <div>
            <p className="text-[12px] font-semibold text-white/45">Artist</p>
            <h1 className="mt-1 text-[32px] font-bold text-white">
              {artist.name}
            </h1>
          </div>
          <PlayRow ids={artist.trackIds} />
        </div>
        <h2 className="mt-8 text-[15px] font-bold text-white">Top Songs</h2>
        <ul className="mt-2">
          {tracks.map((track, i) => (
            <TrackRow key={track.id} track={track} index={i} onDetail={onOpen} />
          ))}
        </ul>
        {albums.length ? (
          <Shelf title="Albums">
            {albums.map((album) => (
              <AlbumCard
                key={album.id}
                title={album.name}
                subtitle={album.artist}
                src={album.cover}
                onOpen={() => onOpen({ kind: "album", id: album.id })}
              />
            ))}
          </Shelf>
        ) : null}
      </div>
    );
  }

  if (detail.kind === "post") {
    const post = posts.find((item) => item.slug === detail.id);
    if (!post) return null;
    return (
      <div>
        <Back onBack={onBack} />
        <div className="mt-5 flex items-center gap-4">
          <PostArt
            slug={post.slug}
            title={post.title}
            image={post.image}
            className="size-16 shrink-0 rounded-lg"
          />
          <div className="min-w-0">
            <p className="text-[12px] text-white/40">{post.date}</p>
            <h1 className="mt-0.5 text-[26px] font-bold tracking-tight text-white md:text-[32px]">
              {post.title}
            </h1>
          </div>
        </div>
        {post.html ? (
          <article
            className="am-prose mt-6 max-w-2xl"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
        ) : (
          <p className="mt-6 text-[14px] text-white/60">{post.summary}</p>
        )}
      </div>
    );
  }

  if (detail.kind === "photo") {
    const photo = GALLERY.find((item) => item.id === detail.id);
    if (!photo) return null;
    return (
      <div>
        <Back onBack={onBack} />
        <img
          src={photo.src}
          alt={photo.name}
          className="mx-auto mt-4 max-h-[64vh] rounded-lg object-contain"
        />
        <p className="mt-4 text-center text-[15px] font-semibold text-white">
          {photo.name}
        </p>
      </div>
    );
  }

  if (detail.kind === "job") {
    const job = DATA.work.find((item) => slug(item.company) === detail.id);
    if (!job) return null;
    return (
      <div>
        <Back onBack={onBack} />
        <div className="mt-4 flex flex-col items-center text-center">
          <Cover
            src={job.logoUrl}
            alt=""
            fit="contain"
            className="size-32 rounded-full"
          />
          <p className="mt-4 text-[12px] font-semibold text-white/45">Role</p>
          <h1 className="mt-1 text-[26px] font-bold text-white">{job.company}</h1>
          <p className="mt-1 text-[14px] text-white/50">{job.title}</p>
          <p className="mt-1 text-[12px] text-white/40">
            {job.location.split(",")[0]} · {job.start} – {job.end}
          </p>
          <p className="mt-4 max-w-lg text-[14px] leading-relaxed text-white/65">
            {job.description}
          </p>
          {job.href && job.href !== "#" ? (
            <a
              href={job.href}
              target="_blank"
              rel="noreferrer"
              className="mt-4 text-[13px] text-[var(--am-red)]"
            >
              Website
            </a>
          ) : null}
        </div>
      </div>
    );
  }

  if (detail.kind === "profile") {
    return (
      <div>
        <Back onBack={onBack} />
        <div className="mt-2 flex flex-col gap-8 md:flex-row md:items-end">
          <Cover
            src={DATA.avatarUrl}
            alt=""
            className="size-[200px] shrink-0 rounded-full md:size-[220px]"
          />
          <div>
            <p className="text-[12px] font-semibold text-white/45">Developer</p>
            <h1 className="mt-1 text-[40px] font-bold leading-none text-white md:text-[52px]">
              {DATA.name}
            </h1>
            <p className="mt-2 text-[13px] text-white/50">
              {DATA.location} · {DATA.skills.slice(0, 4).join(" · ")}
            </p>
            <div className="mt-5 flex items-center gap-3 text-[13px]">
              <a
                href={DATA.contact.social.GitHub.url}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--am-red)]"
              >
                GitHub
              </a>
              <span className="text-white/20">·</span>
              <a
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--am-red)]"
              >
                LinkedIn
              </a>
              <span className="text-white/20">·</span>
              <a
                href={`mailto:${DATA.contact.email}`}
                className="text-[var(--am-red)]"
              >
                Email
              </a>
            </div>
          </div>
        </div>
        <p className="mt-8 max-w-2xl text-[14px] leading-relaxed text-white/60">
          {`Based in ${DATA.location}. ${DATA.description.replace(/\s*\|\|\s*/g, ". ")}`}
        </p>
        <Shelf title="Projects">
          {DATA.projects.slice(0, 4).map((project) => (
            <AlbumCard
              key={project.title}
              title={project.title}
              subtitle={project.technologies.slice(0, 2).join(", ")}
              src={project.image}
              fit={project.imageFit}
              onOpen={() => onOpen({ kind: "project", id: slug(project.title) })}
            />
          ))}
        </Shelf>
      </div>
    );
  }

  const project = DATA.projects.find((item) => slug(item.title) === detail.id);
  if (!project) return null;

  return (
    <div>
      <Back onBack={onBack} />
      <div className="mt-2 flex flex-col gap-6 md:flex-row md:items-end">
        <Cover
          src={project.image}
          alt=""
          fit={project.imageFit}
          className="size-[200px] shrink-0 rounded-lg md:size-[220px]"
        />
        <div>
          <p className="text-[12px] font-semibold text-white/45">Project</p>
          <h1 className="mt-1 text-[32px] font-bold leading-tight text-white md:text-[42px]">
            {project.title}
          </h1>
          <p className="mt-2 text-[13px] text-white/55">
            {project.technologies.slice(0, 3).join(" · ")}
          </p>
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={() =>
                musicPlaying ? toggleMusic() : playTrack(TRACKS[0].id)
              }
              className="flex items-center gap-2 rounded-md bg-[var(--am-red)] px-4 py-1.5 text-[13px] font-semibold text-white"
            >
              {musicPlaying ? (
                <Pause className="size-3.5 fill-current" />
              ) : (
                <Play className="size-3.5 fill-current pl-0.5" />
              )}
              Play
            </button>
            {project.href && project.href !== "#" ? (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="am-card rounded-md px-4 py-1.5 text-[13px] font-semibold text-white"
              >
                Website
              </a>
            ) : null}
          </div>
        </div>
      </div>
      <h2 className="mt-8 text-[15px] font-bold text-white">Stack</h2>
      <ul className="mt-2 max-w-xl">
        {project.technologies.map((tech, i) => (
          <li
            key={tech}
            className="flex items-center gap-3 border-b border-white/[0.07] px-1 py-2 text-[13px]"
          >
            <span className="w-6 text-white/35">{i + 1}</span>
            <span className="text-white">{tech}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-2xl text-[14px] leading-relaxed text-white/55">
        {project.description}
      </p>
    </div>
  );
}

function Back({ onBack }: { onBack: () => void }) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="text-[13px] text-[var(--am-red)]"
    >
      ‹ Back
    </button>
  );
}
