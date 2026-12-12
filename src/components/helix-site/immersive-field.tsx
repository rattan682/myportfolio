"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  createSiteBackgroundMaterial,
  createSiteBackgroundUniforms,
} from "@/components/helix-site/site-background-shader";

/**
 * Fixed full-viewport red caustic background — hero + all scroll sections.
 */
export function ImmersiveField() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let disposed = false;
    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;
    let resizeObs: ResizeObserver | null = null;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const uniforms = createSiteBackgroundUniforms();
    const material = createSiteBackgroundMaterial(uniforms);

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const canvas = document.createElement("canvas");
    canvas.className = "hx-site-bg-canvas";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0xf2140c, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

    const setSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      uniforms.uRes.value.set(w, h);
      renderer?.setSize(w, h, false);
    };
    setSize();
    resizeObs = new ResizeObserver(setSize);
    resizeObs.observe(document.documentElement);

    const onMove = (e: PointerEvent) => {
      uniforms.uMouse.value.set(
        e.clientX / window.innerWidth,
        1 - e.clientY / window.innerHeight
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = (t: number) => {
      if (disposed || !renderer) return;
      if (!reduced) uniforms.uTime.value = t * 0.001;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      uniforms.uScroll.value = max > 0 ? window.scrollY / max : 0;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      resizeObs?.disconnect();
      material.dispose();
      mesh.geometry.dispose();
      renderer?.dispose();
      canvas.remove();
    };
  }, []);

  return <div ref={hostRef} className="hx-immersive-field" aria-hidden />;
}