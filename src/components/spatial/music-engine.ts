import { TRACKS } from "@/data/spatial-media";

let node: HTMLAudioElement | null = null;

export function musicEl() {
  if (typeof window === "undefined") return null;
  if (!node) {
    node = new Audio();
    node.loop = false;
    node.preload = "auto";
  }
  return node;
}

export function musicSet(src: string, volume: number) {
  const el = musicEl();
  if (!el) return null;
  const abs = new URL(src, window.location.origin).href;
  if (el.src !== abs) el.src = src;
  el.volume = Math.max(0, Math.min(1, volume));
  return el;
}

export function musicPlay(id: string, volume: number) {
  const track = TRACKS.find((item) => item.id === id) ?? TRACKS[0];
  const el = musicSet(track.src, volume);
  return el?.play() ?? Promise.resolve();
}

export function musicPause() {
  musicEl()?.pause();
}
