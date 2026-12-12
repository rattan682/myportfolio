"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Sparse 3D depth lines that drift with scroll and pointer — sits behind content.
 */
export function ImmersiveRibbons() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let disposed = false;
    let raf = 0;
    let renderer: THREE.WebGLRenderer | null = null;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
    camera.position.z = 6;

    const count = 48;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      speeds[i] = 0.2 + Math.random() * 0.8;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: new THREE.Color("#f7f3ee"),
      size: 0.06,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    const points = new THREE.Points(geom, mat);
    scene.add(points);

    const lineMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#f7f3ee"),
      transparent: true,
      opacity: 0.12,
    });
    const lines: THREE.Line[] = [];
    for (let i = 0; i < 12; i++) {
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-8, (i - 6) * 0.7, -2 - i * 0.15),
        new THREE.Vector3(8, (i - 6) * 0.55 + 0.4, -2 - i * 0.15),
      ]);
      const line = new THREE.Line(g, lineMat);
      lines.push(line);
      scene.add(line);
    }

    const canvas = document.createElement("canvas");
    canvas.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;";
    host.appendChild(canvas);

    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);

    let scroll = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      scroll = max > 0 ? window.scrollY / max : 0;
    };
    const onMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    onScroll();

    const setSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer?.setSize(w, h, false);
      renderer?.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    };
    setSize();
    window.addEventListener("resize", setSize);

    let t0 = performance.now();
    const tick = (t: number) => {
      if (disposed || !renderer) return;
      const dt = Math.min(0.05, (t - t0) * 0.001);
      t0 = t;

      const attr = geom.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        let y = attr.getY(i) + speeds[i] * dt * 0.35;
        if (y > 5) y = -5;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;

      points.rotation.z = scroll * 0.35 + mouseX * 0.08;
      points.rotation.x = mouseY * 0.06;
      scene.rotation.y = scroll * 0.5 + t * 0.00005;

      lines.forEach((line, i) => {
        line.position.y = Math.sin(t * 0.0004 + i) * 0.15 - scroll * 0.8;
      });

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", setSize);
      geom.dispose();
      mat.dispose();
      lineMat.dispose();
      lines.forEach((l) => l.geometry.dispose());
      renderer?.dispose();
      canvas.remove();
    };
  }, []);

  return <div ref={hostRef} className="hx-immersive-ribbons" aria-hidden />;
}