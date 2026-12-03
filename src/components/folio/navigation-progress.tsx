"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

function isInternalNav(href: string, origin: string) {
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return false;
  }
  if (href.startsWith("/")) return true;
  try {
    const url = new URL(href, origin);
    return url.origin === origin;
  } catch {
    return false;
  }
}

function NavigationProgressBar() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const trickleRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const completeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(false);

  const stopTrickle = () => {
    if (trickleRef.current) {
      clearInterval(trickleRef.current);
      trickleRef.current = null;
    }
  };

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    stopTrickle();
    setProgress(100);
    completeRef.current = setTimeout(() => {
      setActive(false);
      setProgress(0);
    }, 380);
    return () => {
      if (completeRef.current) clearTimeout(completeRef.current);
    };
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const el = event.target as HTMLElement | null;
      const anchor = el?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || !isInternalNav(href, window.location.origin)) return;

      const nextPath = href.split(/[?#]/)[0];
      if (nextPath === pathname) return;

      stopTrickle();
      if (completeRef.current) clearTimeout(completeRef.current);

      setActive(true);
      setProgress(12);
      trickleRef.current = setInterval(() => {
        setProgress((value) => {
          if (value >= 88) return value;
          return value + 6 + Math.random() * 10;
        });
      }, 160);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      stopTrickle();
    };
  }, [pathname]);

  if (!active && progress === 0) return null;

  return (
    <div
      className="folio-route-progress"
      role="progressbar"
      aria-hidden={!active}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
    >
      <div
        className="folio-route-progress-bar"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}

/** Avoid router hooks until client mount (prevents dev/HMR white-screen crashes). */
export function NavigationProgress() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <NavigationProgressBar />;
}