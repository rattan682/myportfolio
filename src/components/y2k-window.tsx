import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Accent = "pink" | "cyan" | "lime" | "purple";

export function HudPanel({
  title,
  children,
  className,
  accent = "cyan",
  bodyClassName,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
  accent?: Accent;
  bodyClassName?: string;
}) {
  return (
    <div className={cn("hud-panel", `hud-${accent}`, className)}>
      <span className="hud-corner hud-corner-tl" aria-hidden />
      <span className="hud-corner hud-corner-tr" aria-hidden />
      <span className="hud-corner hud-corner-bl" aria-hidden />
      <span className="hud-corner hud-corner-br" aria-hidden />
      {title ? <p className="hud-kicker">{`// ${title}`}</p> : null}
      <div className={cn("hud-body", bodyClassName)}>{children}</div>
    </div>
  );
}

export const ClayPanel = HudPanel;
export const PixelWindow = HudPanel;
export const Y2kWindow = HudPanel;
