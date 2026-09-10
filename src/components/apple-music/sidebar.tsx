"use client";

import type { MusicView } from "@/components/apple-music/types";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Briefcase,
  Clock3,
  Disc3,
  Folder,
  GraduationCap,
  Grid2x2,
  Home,
  ImageIcon,
  ListMusic,
  Mic2,
  Music4,
  NotebookPen,
  Radio,
  Search,
  Sparkles,
  Star,
} from "lucide-react";

type Row = { id: MusicView; label: string; icon: typeof Search };

const TOP: Row[] = [
  { id: "search", label: "Search", icon: Search },
  { id: "home", label: "Home", icon: Home },
  { id: "new", label: "New", icon: Grid2x2 },
  { id: "radio", label: "Radio", icon: Radio },
];

const LIBRARY: Row[] = [
  { id: "recent", label: "Recently Played", icon: Clock3 },
  { id: "artists", label: "Artists", icon: Mic2 },
  { id: "albums", label: "Albums", icon: Disc3 },
  { id: "songs", label: "Songs", icon: ListMusic },
  { id: "favourites", label: "Favourite Songs", icon: Star },
];

const PORTFOLIO: Row[] = [
  { id: "projects", label: "Projects", icon: Grid2x2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "blog", label: "Blog", icon: BookOpen },
  { id: "skills", label: "Skills", icon: Sparkles },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "photos", label: "Photos", icon: ImageIcon },
  { id: "resume", label: "Resume", icon: Folder },
];

const PLAYLISTS: Row[] = [
  { id: "music", label: "Soft Tunes", icon: Music4 },
  { id: "blog", label: "Notes", icon: NotebookPen },
];

export function MusicSidebar({
  view,
  onView,
}: {
  view: MusicView;
  onView: (view: MusicView) => void;
}) {
  return (
    <aside className="am-sidebar flex w-[196px] shrink-0 flex-col border-r border-white/[0.07] max-md:hidden">
      <nav className="am-scroll min-h-0 flex-1 overflow-y-auto px-2 py-3">
        <Rows rows={TOP} view={view} onView={onView} />
        <Group label="Library" />
        <Rows rows={LIBRARY} view={view} onView={onView} />
        <Group label="Portfolio" />
        <Rows rows={PORTFOLIO} view={view} onView={onView} />
        <Group label="Playlists" />
        <Rows rows={PLAYLISTS} view={view} onView={onView} matchless />
      </nav>
      <div className="flex items-center gap-2 border-t border-white/[0.07] px-3 py-2.5">
        <img
          src={DATA.avatarUrl}
          alt=""
          className="size-[22px] rounded-full object-cover"
        />
        <span className="truncate text-[12px] text-white/85">
          Rattandeep Singh
        </span>
      </div>
    </aside>
  );
}

function Rows({
  rows,
  view,
  onView,
  matchless,
}: {
  rows: Row[];
  view: MusicView;
  onView: (view: MusicView) => void;
  matchless?: boolean;
}) {
  return (
    <ul className="space-y-px">
      {rows.map((item) => (
        <SideRow
          key={item.label}
          {...item}
          active={!matchless && view === item.id}
          onClick={() => onView(item.id)}
        />
      ))}
    </ul>
  );
}

function Group({ label }: { label: string }) {
  return (
    <p className="mb-1 mt-4 px-2 text-[11px] font-medium text-white/40">
      {label}
    </p>
  );
}

function SideRow({
  label,
  icon: Icon,
  active,
  onClick,
}: {
  label: string;
  icon: typeof Search;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "flex w-full items-center gap-2 rounded-[6px] px-2 py-[5px] text-left text-[13px]",
          active
            ? "bg-white/[0.09] text-white"
            : "text-white/80 hover:bg-white/[0.05]"
        )}
      >
        <Icon
          className={cn(
            "size-[15px] shrink-0",
            active ? "text-[var(--am-red)]" : "text-white/60"
          )}
        />
        <span className="truncate">{label}</span>
      </button>
    </li>
  );
}

export function MusicMobileNav({
  view,
  onView,
}: {
  view: MusicView;
  onView: (view: MusicView) => void;
}) {
  const items = [
    { id: "home" as const, label: "Home", icon: Home },
    { id: "new" as const, label: "New", icon: Grid2x2 },
    { id: "radio" as const, label: "Radio", icon: Radio },
    { id: "songs" as const, label: "Library", icon: ListMusic },
    { id: "search" as const, label: "Search", icon: Search },
  ];
  return (
    <nav className="am-sidebar flex border-t border-white/10 px-1 pb-1 pt-1.5 md:hidden">
      {items.map((item) => {
        const Icon = item.icon;
        const active = view === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onView(item.id)}
            className={cn(
              "flex flex-1 flex-col items-center gap-0.5 py-1 text-[10px]",
              active ? "text-[var(--am-red)]" : "text-white/55"
            )}
          >
            <Icon className="size-5" />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
