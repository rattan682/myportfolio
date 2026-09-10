export type MusicView =
  | "home"
  | "new"
  | "radio"
  | "songs"
  | "artists"
  | "albums"
  | "favourites"
  | "recent"
  | "projects"
  | "experience"
  | "blog"
  | "skills"
  | "education"
  | "photos"
  | "resume"
  | "music"
  | "search";

export type MusicScope = "music" | "library";

export type StationPost = {
  slug: string;
  title: string;
  date: string;
  summary?: string;
  html?: string;
  image?: string;
};

export type MusicDetail =
  | { kind: "profile" }
  | { kind: "project"; id: string }
  | { kind: "job"; id: string }
  | { kind: "photo"; id: string }
  | { kind: "post"; id: string }
  | { kind: "album"; id: string }
  | { kind: "artist"; id: string }
  | null;
