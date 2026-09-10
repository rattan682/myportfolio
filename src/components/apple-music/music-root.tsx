"use client";

import { SpatialProvider } from "@/components/spatial/spatial-context";
import type { ReactNode } from "react";

export function MusicRoot({ children }: { children: ReactNode }) {
  return <SpatialProvider>{children}</SpatialProvider>;
}