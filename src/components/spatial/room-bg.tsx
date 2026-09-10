"use client";

import { useSpatial } from "@/components/spatial/spatial-context";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function RoomBackground() {
  const { env, immersive, passthrough, travelMode, brightness, nightShift } =
    useSpatial();
  const reduce = useReducedMotion();
  const dim = (1 - passthrough) * 0.7 + (immersive ? 0.18 : 0);
  const dusk = env === "dusk";
  const [fade, setFade] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (reduce) return;
    if (first.current) {
      first.current = false;
      return;
    }
    setFade(true);
    const id = window.setTimeout(() => setFade(false), 520);
    return () => window.clearTimeout(id);
  }, [env, reduce]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      {env === "void" ? (
        <div className="spatial-parallax absolute inset-0 bg-[#05060a]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(90,130,220,0.22),transparent_42%),radial-gradient(circle_at_80%_70%,rgba(160,90,220,0.12),transparent_46%)]" />
          {!reduce && !travelMode
            ? Array.from({ length: 36 }).map((_, i) => (
                <span
                  key={i}
                  className="absolute size-1 rounded-full bg-white/70"
                  style={{
                    left: `${(i * 37) % 100}%`,
                    top: `${(i * 53) % 100}%`,
                    opacity: 0.15 + ((i * 7) % 40) / 100,
                    transform: `scale(${0.4 + (i % 5) * 0.2})`,
                  }}
                />
              ))
            : null}
        </div>
      ) : (
        <img
          src="/spatial-room.jpg"
          alt=""
          className={
            reduce || travelMode
              ? "absolute inset-0 h-full w-full object-cover"
              : "spatial-parallax absolute inset-0 h-[112%] w-[112%] object-cover"
          }
          style={{
            filter: dusk
              ? `brightness(${1.28 * brightness}) saturate(1.15) hue-rotate(-14deg)`
              : nightShift
                ? `brightness(${brightness * 0.92}) saturate(1.2) hue-rotate(-18deg) sepia(0.25)`
                : `brightness(${brightness})`,
          }}
        />
      )}
      <div
        className="absolute inset-0 bg-black transition-opacity duration-500"
        style={{ opacity: Math.min(0.72, 0.12 + dim) }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
      {nightShift ? (
        <div className="absolute inset-0 bg-[#c45a12]/20 mix-blend-multiply" />
      ) : null}
      {fade ? (
        <div className="spatial-env-fade absolute inset-0 bg-black" />
      ) : null}
    </div>
  );
}
