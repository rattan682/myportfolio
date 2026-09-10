import { TRACKS } from "@/data/spatial-media";

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** "AP Dhillon, Gminxr & Shinda Kahlon" -> "AP Dhillon" */
export function primaryArtist(name: string) {
  return name.split(/,| & | feat\.?| with /i)[0].trim();
}

export function albumName(raw?: string) {
  return (raw ?? "Single").replace(/ - Single$/, "");
}

export type MusicAlbum = {
  id: string;
  name: string;
  artist: string;
  cover: string;
  trackIds: string[];
};

export const ALBUMS: MusicAlbum[] = (() => {
  const map = new Map<string, MusicAlbum>();
  for (const track of TRACKS) {
    const name = albumName(track.album);
    const id = slugify(name);
    const existing = map.get(id);
    if (existing) existing.trackIds.push(track.id);
    else
      map.set(id, {
        id,
        name,
        artist: primaryArtist(track.artist),
        cover: track.cover,
        trackIds: [track.id],
      });
  }
  return Array.from(map.values());
})();

export type MusicArtist = {
  id: string;
  name: string;
  cover: string;
  trackIds: string[];
};

export const ARTISTS: MusicArtist[] = (() => {
  const map = new Map<string, MusicArtist>();
  for (const track of TRACKS) {
    const name = primaryArtist(track.artist);
    const id = slugify(name);
    const existing = map.get(id);
    if (existing) existing.trackIds.push(track.id);
    else map.set(id, { id, name, cover: track.cover, trackIds: [track.id] });
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
})();

export function tracksByIds(ids: string[]) {
  return ids
    .map((id) => TRACKS.find((track) => track.id === id))
    .filter((track): track is (typeof TRACKS)[number] => Boolean(track));
}
