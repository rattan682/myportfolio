"use client";

import { GlassTip } from "@/components/spatial/micro";
import { useSpatial } from "@/components/spatial/spatial-context";
import { cn } from "@/lib/utils";
import {
  Crosshair,
  Lock,
  Maximize2,
  Minus,
  Plus,
  Share,
  SunMoon,
} from "lucide-react";

export function SpatialOrnament() {
  const {
    overlay,
    setOverlay,
    recenter,
    immersive,
    setImmersive,
    scale,
    setScale,
    locked,
    setLocked,
  } = useSpatial();

  return (
    <div className="mt-3 flex flex-col items-center gap-2">
      <div className="glass-sidebar flex items-center gap-0.5 rounded-full px-1.5 py-1">
        <OrnamentButton
          label="Recenter"
          onClick={recenter}
        >
          <Crosshair className="size-4" />
        </OrnamentButton>
        <OrnamentButton
          label="Closer"
          onClick={() => setScale((s) => Math.min(1.28, s + 0.08))}
        >
          <Plus className="size-4" />
        </OrnamentButton>
        <OrnamentButton
          label="Farther"
          onClick={() => setScale((s) => Math.max(0.72, s - 0.08))}
        >
          <Minus className="size-4" />
        </OrnamentButton>
        <OrnamentButton
          label="Environments"
          active={overlay === "env"}
          onClick={() => setOverlay(overlay === "env" ? null : "env")}
        >
          <SunMoon className="size-4" />
        </OrnamentButton>
        <OrnamentButton
          label="Share"
          active={overlay === "share"}
          onClick={() => setOverlay(overlay === "share" ? null : "share")}
        >
          <Share className="size-4" />
        </OrnamentButton>
        <OrnamentButton
          label={locked ? "Unlock" : "Lock"}
          active={locked}
          onClick={() => setLocked(!locked)}
        >
          <Lock className="size-4" />
        </OrnamentButton>
        <OrnamentButton
          label={immersive ? "Exit expand" : "Expand"}
          active={immersive}
          onClick={() => setImmersive(!immersive)}
        >
          <Maximize2 className="size-4" />
        </OrnamentButton>
      </div>
      <p className="hidden text-[10px] tracking-wide text-white/35 sm:block">
        {locked ? "Locked" : `${Math.round(scale * 100)}%`}
      </p>
    </div>
  );
}

function OrnamentButton({
  children,
  label,
  onClick,
  active,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <GlassTip label={label}>
      <button
        type="button"
        aria-label={label}
        onClick={onClick}
        className={cn(
          "spatial-look flex size-9 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white",
          active && "glass-recessed text-white"
        )}
      >
        {children}
      </button>
    </GlassTip>
  );
}
