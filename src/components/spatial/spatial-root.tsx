"use client";

import { SpatialClock, SpatialShortcuts, SnapGuide } from "@/components/spatial/chrome";
import { DigitalCrown, WindowDock } from "@/components/spatial/dock";
import { FloatingWindows } from "@/components/spatial/floating-windows";
import { SpatialOverlays } from "@/components/spatial/overlays";
import { SpatialContextMenu } from "@/components/spatial/micro";
import { GazeTracker, SpatialPointer, SpatialToast } from "@/components/spatial/pointer";
import { RoomBackground } from "@/components/spatial/room-bg";
import { SpatialProvider, useSpatial } from "@/components/spatial/spatial-context";
import { SystemHud } from "@/components/spatial/system-hud";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

function SpatialStage({ children }: { children: ReactNode }) {
  const { env, travelMode, nightShift, contrast, airplane, asleep } = useSpatial();

  return (
    <div
      className={cn(
        "min-h-dvh",
        env === "void" && "spatial-cool",
        env === "dusk" && "spatial-warm",
        travelMode && "spatial-travel",
        nightShift && "spatial-night",
        contrast && "spatial-contrast",
        airplane && "spatial-air",
        asleep && "spatial-asleep"
      )}
    >
      <RoomBackground />
      <GazeTracker />
      <SpatialPointer />
      {!asleep ? <SpatialClock /> : null}
      <SnapGuide />
      <SpatialShortcuts />
      {children}
      <FloatingWindows />
      <WindowDock />
      <DigitalCrown />
      <SpatialToast />
      <SpatialContextMenu />
      <SpatialOverlays />
      <SystemHud />
    </div>
  );
}

export function SpatialRoot({ children }: { children: ReactNode }) {
  return (
    <SpatialProvider>
      <SpatialStage>{children}</SpatialStage>
    </SpatialProvider>
  );
}
