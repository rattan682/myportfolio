"use client";

import { musicEl, musicPause, musicPlay, musicSet } from "@/components/spatial/music-engine";
import {
  FALLBACK_WEATHER,
  MOHALI,
  TRACKS,
  fetchWeather,
  type WeatherSnap,
} from "@/data/spatial-media";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type EnvironmentId = "lounge" | "dusk" | "void";
export type OverlayId =
  | null
  | "search"
  | "env"
  | "share"
  | "control"
  | "switcher"
  | "help"
  | "notify";
export type FloatKind =
  | "contact"
  | "project"
  | "orb"
  | "clock"
  | "notes"
  | "calc"
  | "settings"
  | "breathe"
  | "draw"
  | "photos"
  | "weather"
  | "music"
  | "remind"
  | "files"
  | "level";

export type SpatialNote = {
  id: string;
  text: string;
  at: number;
};

export type FloatWindow = {
  id: string;
  kind: FloatKind;
  title: string;
  x: number;
  y: number;
  z: number;
  w?: number;
  h?: number;
  minimized?: boolean;
  image?: string;
  imageFit?: "cover" | "contain";
  href?: string;
  body?: string;
};

type SpatialContextValue = {
  env: EnvironmentId;
  setEnv: (env: EnvironmentId) => void;
  overlay: OverlayId;
  setOverlay: (overlay: OverlayId) => void;
  offset: { x: number; y: number };
  setOffset: (offset: { x: number; y: number }) => void;
  scale: number;
  setScale: (scale: number | ((value: number) => number)) => void;
  immersive: boolean;
  setImmersive: (value: boolean) => void;
  passthrough: number;
  setPassthrough: (value: number) => void;
  travelMode: boolean;
  setTravelMode: (value: boolean) => void;
  brightness: number;
  setBrightness: (value: number) => void;
  locked: boolean;
  setLocked: (value: boolean) => void;
  silent: boolean;
  setSilent: (value: boolean) => void;
  hour24: boolean;
  setHour24: (value: boolean) => void;
  nightShift: boolean;
  setNightShift: (value: boolean) => void;
  airplane: boolean;
  setAirplane: (value: boolean) => void;
  contrast: boolean;
  setContrast: (value: boolean) => void;
  hidePointer: boolean;
  setHidePointer: (value: boolean) => void;
  flashlight: boolean;
  setFlashlight: (value: boolean) => void;
  asleep: boolean;
  setAsleep: (value: boolean) => void;
  recording: boolean;
  setRecording: (value: boolean) => void;
  recordingAt: number | null;
  volume: number;
  setVolume: (value: number) => void;
  captureFlash: boolean;
  capture: () => void;
  timerEndsAt: number | null;
  timerHold: number | null;
  startTimer: (ms: number) => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  clearTimer: () => void;
  noteText: string;
  setNoteText: (value: string) => void;
  jiggle: boolean;
  setJiggle: (value: boolean) => void;
  appOrder: string[];
  moveApp: (id: string, overId: string) => void;
  mainMinimized: boolean;
  setMainMinimized: (value: boolean) => void;
  dragging: boolean;
  setDragging: (value: boolean) => void;
  windows: FloatWindow[];
  openWindow: (
    window: Omit<FloatWindow, "id" | "z" | "x" | "y"> &
      Partial<Pick<FloatWindow, "id" | "x" | "y" | "w" | "h">>
  ) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, w: number, h: number) => void;
  closeWindow: (id: string) => void;
  closeTopWindow: () => boolean;
  minimizeWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  recenter: () => void;
  copied: boolean;
  shareUrl: () => Promise<void>;
  toast: string | null;
  pushToast: (text: string) => void;
  notes: SpatialNote[];
  unread: number;
  clearUnread: () => void;
  focusItemId: string | null;
  requestFocusItem: (id: string) => void;
  consumeFocusItem: () => void;
  weather: WeatherSnap | null;
  musicId: string;
  musicPlaying: boolean;
  toggleMusic: () => void;
  pauseMusic: () => void;
  playTrack: (id: string) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  shuffle: boolean;
  toggleShuffle: () => void;
  repeat: RepeatMode;
  cycleRepeat: () => void;
  queue: string[];
  playNext: (id: string) => void;
  addToQueue: (id: string) => void;
  clearQueue: () => void;
  history: string[];
  favourites: string[];
  toggleFavourite: (id: string) => void;
};

export type RepeatMode = "off" | "all" | "one";

const PREFS_KEY = "spatial-prefs";
const PLAYER_KEY = "am-player";
export const DEFAULT_APP_ORDER = [
  "work",
  "mail",
  "clock",
  "notes",
  "calc",
  "settings",
  "breathe",
  "draw",
  "photos",
  "weather",
  "music",
  "remind",
  "files",
  "level",
  "orb",
  "rooms",
  "blog",
  "github",
];

type Prefs = {
  env?: EnvironmentId;
  passthrough?: number;
  brightness?: number;
  travelMode?: boolean;
  silent?: boolean;
  hour24?: boolean;
  nightShift?: boolean;
  airplane?: boolean;
  contrast?: boolean;
  hidePointer?: boolean;
  volume?: number;
  noteText?: string;
  appOrder?: string[];
};

const SpatialContext = createContext<SpatialContextValue | null>(null);

export function SpatialProvider({ children }: { children: ReactNode }) {
  const [env, setEnvState] = useState<EnvironmentId>("lounge");
  const [overlay, setOverlayState] = useState<OverlayId>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [immersive, setImmersive] = useState(false);
  const [passthrough, setPassthrough] = useState(0.72);
  const [travelMode, setTravelMode] = useState(false);
  const [brightness, setBrightness] = useState(1);
  const [locked, setLocked] = useState(false);
  const [silent, setSilent] = useState(false);
  const [hour24, setHour24] = useState(false);
  const [nightShift, setNightShift] = useState(false);
  const [airplane, setAirplane] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [hidePointer, setHidePointer] = useState(false);
  const [flashlight, setFlashlight] = useState(false);
  const [asleep, setAsleep] = useState(false);
  const [recording, setRecordingState] = useState(false);
  const [recordingAt, setRecordingAt] = useState<number | null>(null);
  const [volume, setVolume] = useState(0.7);
  const [captureFlash, setCaptureFlash] = useState(false);
  const [timerEndsAt, setTimerEndsAt] = useState<number | null>(null);
  const [timerHold, setTimerHold] = useState<number | null>(null);
  const [noteText, setNoteText] = useState("");
  const [jiggle, setJiggle] = useState(false);
  const [appOrder, setAppOrder] = useState<string[]>(DEFAULT_APP_ORDER);
  const [mainMinimized, setMainMinimized] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [windows, setWindows] = useState<FloatWindow[]>([]);
  const [zCounter, setZCounter] = useState(10);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [notes, setNotes] = useState<SpatialNote[]>([]);
  const [unread, setUnread] = useState(0);
  const [focusItemId, setFocusItemId] = useState<string | null>(null);
  const [weather, setWeather] = useState<WeatherSnap | null>(null);
  const [musicId, setMusicId] = useState(TRACKS[0].id);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("off");
  const [queue, setQueue] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [favourites, setFavourites] = useState<string[]>([]);
  const musicIdRef = useRef(TRACKS[0].id);
  const playingRef = useRef(false);
  const shuffleRef = useRef(false);
  const repeatRef = useRef<RepeatMode>("off");
  const queueRef = useRef<string[]>([]);
  const toastTimer = useRef<number>(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PREFS_KEY);
      if (raw) {
        const prefs = JSON.parse(raw) as Prefs;
        if (prefs.env) setEnvState(prefs.env);
        if (typeof prefs.passthrough === "number") setPassthrough(prefs.passthrough);
        if (typeof prefs.brightness === "number") setBrightness(prefs.brightness);
        if (typeof prefs.travelMode === "boolean") setTravelMode(prefs.travelMode);
        if (typeof prefs.silent === "boolean") setSilent(prefs.silent);
        if (typeof prefs.hour24 === "boolean") setHour24(prefs.hour24);
        if (typeof prefs.nightShift === "boolean") setNightShift(prefs.nightShift);
        if (typeof prefs.airplane === "boolean") setAirplane(prefs.airplane);
        if (typeof prefs.contrast === "boolean") setContrast(prefs.contrast);
        if (typeof prefs.hidePointer === "boolean") setHidePointer(prefs.hidePointer);
        if (typeof prefs.volume === "number") setVolume(prefs.volume);
        if (typeof prefs.noteText === "string") setNoteText(prefs.noteText);
        if (Array.isArray(prefs.appOrder) && prefs.appOrder.length) {
          const extra = DEFAULT_APP_ORDER.filter((id) => !prefs.appOrder!.includes(id));
          setAppOrder([...prefs.appOrder.filter((id) => DEFAULT_APP_ORDER.includes(id)), ...extra]);
        }
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    let gone = false;
    try {
      const raw = window.localStorage.getItem("spatial-weather");
      if (raw) {
        const snap = JSON.parse(raw) as Partial<WeatherSnap>;
        setWeather({ ...FALLBACK_WEATHER, ...snap });
      } else {
        setWeather(FALLBACK_WEATHER);
      }
    } catch {
      setWeather(FALLBACK_WEATHER);
    }

    if (airplane) return;

    const apply = async (lat: number, lon: number, place: string) => {
      try {
        const snap = await fetchWeather(lat, lon, place);
        if (gone) return;
        setWeather(snap);
        try {
          window.localStorage.setItem("spatial-weather", JSON.stringify(snap));
        } catch {
          /* ignore */
        }
      } catch {
        if (!gone) {
          setWeather((current) => current ?? FALLBACK_WEATHER);
        }
      }
    };

    void apply(MOHALI.lat, MOHALI.lon, MOHALI.place);

    if (!navigator.geolocation) return () => {
      gone = true;
    };

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        void apply(pos.coords.latitude, pos.coords.longitude, "Here");
      },
      () => {
        /* keep Mohali */
      },
      { timeout: 2200, maximumAge: 600000, enableHighAccuracy: false }
    );

    return () => {
      gone = true;
    };
  }, [airplane]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          env,
          passthrough,
          brightness,
          travelMode,
          silent,
          hour24,
          nightShift,
          airplane,
          contrast,
          hidePointer,
          volume,
          noteText,
          appOrder,
        })
      );
    } catch {
      /* ignore */
    }
  }, [hydrated, env, passthrough, brightness, travelMode, silent, hour24, nightShift, airplane, contrast, hidePointer, volume, noteText, appOrder]);

  const pushNote = useCallback((text: string) => {
    setNotes((current) =>
      [{ id: `${Date.now()}`, text, at: Date.now() }, ...current].slice(0, 7)
    );
    setUnread((n) => n + 1);
  }, []);

  const pushToast = useCallback(
    (text: string) => {
      if (!silent) {
        window.clearTimeout(toastTimer.current);
        setToast(text);
        toastTimer.current = window.setTimeout(() => setToast(null), 1700);
      }
      pushNote(text);
    },
    [pushNote, silent]
  );

  const setEnv = useCallback((next: EnvironmentId) => {
    setEnvState(next);
  }, []);

  const setOverlay = useCallback((next: OverlayId) => {
    setOverlayState(next);
    if (next === "notify") setUnread(0);
  }, []);

  const clearUnread = useCallback(() => setUnread(0), []);

  const recenter = useCallback(() => {
    setOffset({ x: 0, y: 0 });
    setScale(1);
    setImmersive(false);
    setMainMinimized(false);
  }, []);

  const openWindow = useCallback(
    (
      next: Omit<FloatWindow, "id" | "z" | "x" | "y"> &
        Partial<Pick<FloatWindow, "id" | "x" | "y" | "w" | "h">>
    ) => {
      const id = next.id ?? `${next.kind}-${Date.now()}`;
      setWindows((current) => {
        const existing = current.find((item) => item.id === id);
        if (existing) {
          return current.map((item) =>
            item.id === id
              ? { ...item, z: zCounter + 1, minimized: false }
              : item
          );
        }
        const count = current.length;
        return [
          ...current,
          {
            ...next,
            id,
            x: next.x ?? 160 + count * 28,
            y: next.y ?? -48 + count * 24,
            z: zCounter + 1,
            minimized: false,
          },
        ];
      });
      setZCounter((z) => z + 1);
      setOverlayState(null);
    },
    [zCounter]
  );

  const moveWindow = useCallback((id: string, x: number, y: number) => {
    setWindows((current) =>
      current.map((item) => (item.id === id ? { ...item, x, y } : item))
    );
  }, []);

  const resizeWindow = useCallback((id: string, w: number, h: number) => {
    setWindows((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              w: Math.min(520, Math.max(280, w)),
              h: Math.min(640, Math.max(220, h)),
            }
          : item
      )
    );
  }, []);

  const closeWindow = useCallback((id: string) => {
    setWindows((current) => current.filter((item) => item.id !== id));
  }, []);

  const closeTopWindow = useCallback(() => {
    const open = windows.filter((item) => !item.minimized);
    if (open.length === 0) return false;
    const top = open.reduce((a, b) => (a.z > b.z ? a : b));
    setWindows((current) => current.filter((item) => item.id !== top.id));
    return true;
  }, [windows]);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((current) =>
      current.map((item) =>
        item.id === id ? { ...item, minimized: true } : item
      )
    );
  }, []);

  const restoreWindow = useCallback(
    (id: string) => {
      setWindows((current) =>
        current.map((item) =>
          item.id === id ? { ...item, minimized: false, z: zCounter + 1 } : item
        )
      );
      setZCounter((z) => z + 1);
      if (id === "main") setMainMinimized(false);
    },
    [zCounter]
  );

  const focusWindow = useCallback((id: string) => {
    setZCounter((z) => {
      const next = z + 1;
      setWindows((current) =>
        current.map((item) => (item.id === id ? { ...item, z: next } : item))
      );
      return next;
    });
  }, []);

  const shareUrl = useCallback(async () => {
    const url = window.location.origin;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      pushToast("Copied");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link", url);
    }
  }, [pushToast]);

  const requestFocusItem = useCallback((id: string) => {
    setFocusItemId(id);
    setOverlayState(null);
  }, []);

  const consumeFocusItem = useCallback(() => {
    setFocusItemId(null);
  }, []);

  const capture = useCallback(() => {
    setCaptureFlash(true);
    window.setTimeout(() => setCaptureFlash(false), 160);
    try {
      const raw = window.localStorage.getItem("spatial-files");
      const files = raw
        ? (JSON.parse(raw) as { id: string; name: string }[])
        : [];
      const stamp = new Intl.DateTimeFormat(undefined, {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      }).format(new Date());
      files.unshift({ id: `${Date.now()}`, name: `Capture ${stamp}` });
      window.localStorage.setItem(
        "spatial-files",
        JSON.stringify(files.slice(0, 24))
      );
      window.dispatchEvent(new Event("spatial-files"));
    } catch {
      /* ignore */
    }
    pushToast("Saved");
  }, [pushToast]);

  const setRecording = useCallback((value: boolean) => {
    setRecordingState(value);
    setRecordingAt(value ? Date.now() : null);
  }, []);

  const startTimer = useCallback((ms: number) => {
    setTimerHold(null);
    setTimerEndsAt(Date.now() + ms);
  }, []);

  const pauseTimer = useCallback(() => {
    setTimerEndsAt((ends) => {
      if (ends) setTimerHold(Math.max(0, ends - Date.now()));
      return null;
    });
  }, []);

  const resumeTimer = useCallback(() => {
    setTimerHold((left) => {
      if (left != null) setTimerEndsAt(Date.now() + left);
      return null;
    });
  }, []);

  const clearTimer = useCallback(() => {
    setTimerEndsAt(null);
    setTimerHold(null);
  }, []);

  const moveApp = useCallback((id: string, overId: string) => {
    if (id === overId) return;
    setAppOrder((current) => {
      const next = [...current];
      const from = next.indexOf(id);
      const to = next.indexOf(overId);
      if (from < 0 || to < 0) return current;
      next.splice(from, 1);
      next.splice(to, 0, id);
      return next;
    });
  }, []);

  useEffect(() => {
    musicIdRef.current = musicId;
  }, [musicId]);

  useEffect(() => {
    playingRef.current = musicPlaying;
  }, [musicPlaying]);

  useEffect(() => {
    const track = TRACKS.find((item) => item.id === musicId) ?? TRACKS[0];
    musicSet(track.src, silent ? 0 : volume);
    if (!musicPlaying) musicPause();
  }, [musicId, musicPlaying, silent, volume]);

  const toggleMusic = useCallback(() => {
    setMusicPlaying((on) => {
      const next = !on;
      if (next) void musicPlay(musicIdRef.current, silent ? 0 : volume);
      else musicPause();
      return next;
    });
  }, [silent, volume]);

  const pauseMusic = useCallback(() => {
    musicPause();
    setMusicPlaying(false);
  }, []);

  useEffect(() => {
    shuffleRef.current = shuffle;
  }, [shuffle]);

  useEffect(() => {
    repeatRef.current = repeat;
  }, [repeat]);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PLAYER_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as {
        shuffle?: boolean;
        repeat?: RepeatMode;
        favourites?: string[];
      };
      if (typeof saved.shuffle === "boolean") setShuffle(saved.shuffle);
      if (saved.repeat) setRepeat(saved.repeat);
      if (Array.isArray(saved.favourites)) setFavourites(saved.favourites);
    } catch {
      /* first visit */
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        PLAYER_KEY,
        JSON.stringify({ shuffle, repeat, favourites })
      );
    } catch {
      /* storage full or blocked */
    }
  }, [hydrated, shuffle, repeat, favourites]);

  const start = useCallback(
    (id: string) => {
      setMusicId(id);
      setHistory((current) => [id, ...current.filter((x) => x !== id)].slice(0, 40));
      if (playingRef.current) void musicPlay(id, silent ? 0 : volume);
      else musicSet(TRACKS.find((t) => t.id === id)?.src ?? "", silent ? 0 : volume);
    },
    [silent, volume]
  );

  const playTrack = useCallback(
    (id: string) => {
      setMusicId(id);
      setMusicPlaying(true);
      setHistory((current) => [id, ...current.filter((x) => x !== id)].slice(0, 40));
      void musicPlay(id, silent ? 0 : volume);
    },
    [silent, volume]
  );

  // queue wins, then repeat-one on auto-advance, then shuffle, then in order
  const advance = useCallback(
    (auto: boolean) => {
      const queued = queueRef.current;
      if (queued.length) {
        const [head, ...rest] = queued;
        setQueue(rest);
        start(head);
        return;
      }
      if (auto && repeatRef.current === "one") {
        const el = musicEl();
        if (el) {
          el.currentTime = 0;
          void el.play();
        }
        return;
      }
      const current = musicIdRef.current;
      if (shuffleRef.current && TRACKS.length > 1) {
        const pool = TRACKS.filter((track) => track.id !== current);
        start(pool[Math.floor(Math.random() * pool.length)].id);
        return;
      }
      const i = TRACKS.findIndex((track) => track.id === current);
      const last = i === TRACKS.length - 1;
      if (auto && last && repeatRef.current === "off") {
        musicPause();
        setMusicPlaying(false);
        return;
      }
      start(TRACKS[(i + 1) % TRACKS.length].id);
    },
    [start]
  );

  const nextTrack = useCallback(() => advance(false), [advance]);

  const prevTrack = useCallback(() => {
    const el = musicEl();
    if (el && el.currentTime > 3) {
      el.currentTime = 0;
      return;
    }
    const i = TRACKS.findIndex((track) => track.id === musicIdRef.current);
    start(TRACKS[(i - 1 + TRACKS.length) % TRACKS.length].id);
  }, [start]);

  const toggleShuffle = useCallback(() => setShuffle((on) => !on), []);

  const cycleRepeat = useCallback(() => {
    setRepeat((mode) =>
      mode === "off" ? "all" : mode === "all" ? "one" : "off"
    );
  }, []);

  const playNext = useCallback((id: string) => {
    setQueue((current) => [id, ...current.filter((x) => x !== id)]);
  }, []);

  const addToQueue = useCallback((id: string) => {
    setQueue((current) => [...current.filter((x) => x !== id), id]);
  }, []);

  const clearQueue = useCallback(() => setQueue([]), []);

  const toggleFavourite = useCallback((id: string) => {
    setFavourites((current) =>
      current.includes(id)
        ? current.filter((x) => x !== id)
        : [...current, id]
    );
  }, []);

  useEffect(() => {
    const el = musicEl();
    if (!el) return;
    const onEnded = () => advance(true);
    el.addEventListener("ended", onEnded);
    return () => el.removeEventListener("ended", onEnded);
  }, [advance]);

  useEffect(() => {
    if (!timerEndsAt) return;
    const id = window.setInterval(() => {
      if (Date.now() < timerEndsAt) return;
      setTimerEndsAt(null);
      setTimerHold(null);
      pushToast("Timer");
      if (!silent) {
        try {
          const audio = new AudioContext();
          const osc = audio.createOscillator();
          const gain = audio.createGain();
          osc.connect(gain);
          gain.connect(audio.destination);
          osc.frequency.value = 880;
          gain.gain.value = Math.max(0.02, volume * 0.08);
          osc.start();
          osc.stop(audio.currentTime + 0.22);
        } catch {
          /* ignore */
        }
      }
    }, 200);
    return () => window.clearInterval(id);
  }, [timerEndsAt, pushToast, silent, volume]);

  const value = useMemo(
    () => ({
      env,
      setEnv,
      overlay,
      setOverlay,
      offset,
      setOffset,
      scale,
      setScale,
      immersive,
      setImmersive,
      passthrough,
      setPassthrough,
      travelMode,
      setTravelMode,
      brightness,
      setBrightness,
      locked,
      setLocked,
      silent,
      setSilent,
      hour24,
      setHour24,
      nightShift,
      setNightShift,
      airplane,
      setAirplane,
      contrast,
      setContrast,
      hidePointer,
      setHidePointer,
      flashlight,
      setFlashlight,
      asleep,
      setAsleep,
      recording,
      setRecording,
      recordingAt,
      volume,
      setVolume,
      captureFlash,
      capture,
      timerEndsAt,
      timerHold,
      startTimer,
      pauseTimer,
      resumeTimer,
      clearTimer,
      noteText,
      setNoteText,
      jiggle,
      setJiggle,
      appOrder,
      moveApp,
      mainMinimized,
      setMainMinimized,
      dragging,
      setDragging,
      windows,
      openWindow,
      moveWindow,
      resizeWindow,
      closeWindow,
      closeTopWindow,
      minimizeWindow,
      restoreWindow,
      focusWindow,
      recenter,
      copied,
      shareUrl,
      toast,
      pushToast,
      notes,
      unread,
      clearUnread,
      focusItemId,
      requestFocusItem,
      consumeFocusItem,
      weather,
      musicId,
      musicPlaying,
      toggleMusic,
      pauseMusic,
      playTrack,
      nextTrack,
      prevTrack,
      shuffle,
      toggleShuffle,
      repeat,
      cycleRepeat,
      queue,
      playNext,
      addToQueue,
      clearQueue,
      history,
      favourites,
      toggleFavourite,
    }),
    [
      env,
      setEnv,
      overlay,
      setOverlay,
      offset,
      scale,
      immersive,
      passthrough,
      travelMode,
      brightness,
      locked,
      silent,
      hour24,
      nightShift,
      airplane,
      contrast,
      hidePointer,
      flashlight,
      asleep,
      recording,
      recordingAt,
      volume,
      captureFlash,
      capture,
      timerEndsAt,
      timerHold,
      startTimer,
      pauseTimer,
      resumeTimer,
      clearTimer,
      noteText,
      jiggle,
      appOrder,
      moveApp,
      mainMinimized,
      dragging,
      windows,
      openWindow,
      moveWindow,
      resizeWindow,
      closeWindow,
      closeTopWindow,
      minimizeWindow,
      restoreWindow,
      focusWindow,
      recenter,
      copied,
      shareUrl,
      toast,
      pushToast,
      notes,
      unread,
      clearUnread,
      focusItemId,
      requestFocusItem,
      consumeFocusItem,
      weather,
      musicId,
      musicPlaying,
      toggleMusic,
      pauseMusic,
      playTrack,
      nextTrack,
      prevTrack,
      shuffle,
      toggleShuffle,
      repeat,
      cycleRepeat,
      queue,
      playNext,
      addToQueue,
      clearQueue,
      history,
      favourites,
      toggleFavourite,
    ]
  );

  return (
    <SpatialContext.Provider value={value}>{children}</SpatialContext.Provider>
  );
}

export function useSpatial() {
  const ctx = useContext(SpatialContext);
  if (!ctx) {
    throw new Error("useSpatial must be used within SpatialProvider");
  }
  return ctx;
}
