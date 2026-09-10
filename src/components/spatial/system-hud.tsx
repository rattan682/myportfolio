"use client";

import { fmtMs } from "@/components/spatial/system-apps";
import { useSpatial } from "@/components/spatial/spatial-context";
import { useEffect, useState } from "react";

export function SystemHud() {
  return (
    <>
      <SleepScreen />
      <Flashlight />
      <CaptureFlash />
      <StatusPills />
    </>
  );
}

function SleepScreen() {
  const { asleep, setAsleep, hour24, setFlashlight } = useSpatial();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    if (!asleep) return;
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [asleep]);

  if (!asleep || !now) return null;

  const time = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
    hourCycle: hour24 ? "h23" : "h12",
  }).format(now);
  const date = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(now);

  return (
    <button
      type="button"
      onClick={() => {
        setAsleep(false);
        setFlashlight(false);
      }}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black/80"
    >
      <p className="text-[13px] text-white/50">{date}</p>
      <p className="mt-2 text-7xl font-medium tabular-nums tracking-tight text-white sm:text-8xl">
        {time}
      </p>
      <p className="mt-8 text-sm text-white/35">Tap to wake</p>
    </button>
  );
}

function Flashlight() {
  const { flashlight, setFlashlight } = useSpatial();
  if (!flashlight) return null;
  return (
    <button
      type="button"
      aria-label="Turn off flashlight"
      onClick={() => setFlashlight(false)}
      className="fixed inset-0 z-[85] bg-white"
    />
  );
}

function CaptureFlash() {
  const { captureFlash } = useSpatial();
  if (!captureFlash) return null;
  return <div className="pointer-events-none fixed inset-0 z-[88] bg-white/80" />;
}

function StatusPills() {
  const {
    timerEndsAt,
    airplane,
    recording,
    recordingAt,
    openWindow,
    restoreWindow,
    windows,
  } = useSpatial();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (!timerEndsAt && !recordingAt) return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [timerEndsAt, recordingAt]);

  const recMs = recordingAt ? now - recordingAt : 0;

  return (
    <div className="pointer-events-none fixed left-4 top-5 z-40 flex flex-col items-start gap-1.5">
      {airplane ? (
        <span className="glass-sidebar pointer-events-auto rounded-full px-2.5 py-1 text-[11px] text-white/70">
          Airplane
        </span>
      ) : null}
      {recording ? (
        <span className="pointer-events-auto rounded-full bg-[#c43b3b] px-2.5 py-1 text-[11px] tabular-nums text-white">
          Rec {fmtMs(recMs)}
        </span>
      ) : null}
      {timerEndsAt ? (
        <button
          type="button"
          onClick={() => {
            const existing = windows.find((w) => w.id === "clock");
            if (existing) restoreWindow("clock");
            else
              openWindow({
                id: "clock",
                kind: "clock",
                title: "Clock",
                w: 320,
              });
          }}
          className="glass-sidebar pointer-events-auto rounded-full px-2.5 py-1 text-[11px] tabular-nums text-white"
        >
          {fmtMs(timerEndsAt - now)}
        </button>
      ) : null}
    </div>
  );
}
