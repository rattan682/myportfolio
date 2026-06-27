"use client";

import { useCallback, useEffect, useState } from "react";

const CELL_SIZE = 48;

function randomColor() {
  const hue = Math.floor(Math.random() * 360);
  return `hsla(${hue}, 75%, 62%, 0.35)`;
}

type ActiveCell = {
  x: number;
  y: number;
  color: string;
};

export function GridBackground() {
  const [activeCell, setActiveCell] = useState<ActiveCell | null>(null);

  const handleMouseMove = useCallback((event: MouseEvent) => {
    const x = Math.floor(event.clientX / CELL_SIZE);
    const y = Math.floor(event.clientY / CELL_SIZE);

    setActiveCell((prev) => {
      if (prev?.x === x && prev?.y === y) return prev;
      return { x, y, color: randomColor() };
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setActiveCell(null);
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-background" />

      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.15]"
        style={{
          backgroundImage: `
            linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)
          `,
          backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px`,
        }}
      />

      {activeCell && (
        <div
          className="absolute transition-colors duration-300 ease-out"
          style={{
            left: activeCell.x * CELL_SIZE,
            top: activeCell.y * CELL_SIZE,
            width: CELL_SIZE,
            height: CELL_SIZE,
            backgroundColor: activeCell.color,
            boxShadow: `0 0 24px ${activeCell.color}`,
          }}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
    </div>
  );
}
