"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type HeroPortShaderProps = {
  ink?: string;
  accent?: string;
};

/**
 * Procedural square inset in the headline — no photo, pure shader motion.
 */
export function HeroPortShader({
  ink = "#f7f3ee",
  accent = "#f2140c",
}: HeroPortShaderProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let disposed = false;
    let raf = 0;
    let ro: ResizeObserver | null = null;
    let renderer: THREE.WebGLRenderer | null = null;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const uniforms = {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uInk: { value: new THREE.Color(ink) },
      uAccent: { value: new THREE.Color(accent) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uRes;
        uniform vec3 uInk;
        uniform vec3 uAccent;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(41.7, 289.1))) * 83472.23);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        void main() {
          vec2 uv = vUv;
          float aspect = uRes.x / max(uRes.y, 1.0);
          vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

          float t = uTime;

          float bands = sin((p.x * 8.0 + p.y * 3.5) - t * 1.4) * 0.5 + 0.5;
          float n = noise(p * 5.0 + vec2(t * 0.35, -t * 0.22));
          float n2 = noise(p * 11.0 - t * 0.5);
          float core = smoothstep(0.62, 0.28, length(p * vec2(0.9, 1.1)));
          float pulse = 0.55 + 0.45 * sin(t * 2.1 + n * 6.28);

          vec3 base = mix(uAccent * 0.35, vec3(0.04), core);
          vec3 hi = uInk * (bands * 0.22 + n * 0.18 + n2 * 0.08) * pulse;
          vec3 col = base + hi;

          float frame = max(
            smoothstep(0.02, 0.0, abs(uv.x - 0.5) - 0.48),
            smoothstep(0.02, 0.0, abs(uv.y - 0.5) - 0.48)
          );
          col = mix(col, uInk, frame * 0.85);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const canvas = document.createElement("canvas");
    canvas.className = "hrh-port-canvas";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const paint = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      uniforms.uRes.value.set(w, h);
      renderer?.setSize(w, h, false);
    };
    paint();
    ro = new ResizeObserver(paint);
    ro.observe(host);

    const tick = (now: number) => {
      if (disposed || !renderer) return;
      if (!reduced) uniforms.uTime.value = now * 0.001;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro?.disconnect();
      material.dispose();
      mesh.geometry.dispose();
      renderer?.dispose();
      canvas.remove();
    };
  }, [ink, accent]);

  return (
    <div
      ref={hostRef}
      className="hrh-port-shader-host"
      role="presentation"
      aria-hidden
    />
  );
}