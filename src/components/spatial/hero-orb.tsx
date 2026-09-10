"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, type CSSProperties } from "react";

function envMap(
  THREE: typeof import("three"),
  renderer: import("three").WebGLRenderer
) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const sky = ctx.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0, "#e8eef8");
  sky.addColorStop(0.38, "#8a90a4");
  sky.addColorStop(0.62, "#2a2c34");
  sky.addColorStop(1, "#0c0d10");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.fillRect(36, 18, 92, 54);
  ctx.fillRect(168, 28, 38, 78);
  ctx.fillRect(320, 16, 110, 42);
  ctx.fillStyle = "rgba(255,214,168,0.38)";
  ctx.fillRect(240, 150, 140, 48);
  ctx.fillStyle = "rgba(160,190,255,0.22)";
  ctx.fillRect(70, 120, 70, 36);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(6, 32, 24),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide })
  );
  scene.add(ball);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(scene, 0.03);
  pmrem.dispose();
  tex.dispose();
  ball.geometry.dispose();
  (ball.material as import("three").MeshBasicMaterial).dispose();
  return rt;
}

export function HeroOrb({
  className,
  spin = { x: -8, y: 18 },
  zoom = 1,
  hue = 220,
  auto = true,
}: {
  className?: string;
  spin?: { x: number; y: number };
  zoom?: number;
  hue?: number;
  auto?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef(spin);
  const zoomRef = useRef(zoom);
  const hueRef = useRef(hue);
  const autoRef = useRef(auto);
  spinRef.current = spin;
  zoomRef.current = zoom;
  hueRef.current = hue;
  autoRef.current = auto;

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let dead = false;
    let raf = 0;
    let renderer: import("three").WebGLRenderer | null = null;
    let resizeObs: ResizeObserver | null = null;
    const trash: Array<{ dispose: () => void }> = [];

    const run = async () => {
      let THREE: typeof import("three");
      try {
        THREE = await import("three");
      } catch {
        return;
      }
      if (dead || !wrapRef.current) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
      camera.position.set(0, 0.06, 2.55);

      const webgl = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      webgl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      webgl.outputColorSpace = THREE.SRGBColorSpace;
      webgl.toneMapping = THREE.ACESFilmicToneMapping;
      webgl.toneMappingExposure = 1.12;
      webgl.domElement.style.width = "100%";
      webgl.domElement.style.height = "100%";
      webgl.domElement.style.position = "absolute";
      webgl.domElement.style.inset = "0";
      wrap.appendChild(webgl.domElement);
      renderer = webgl;

      const env = envMap(THREE, webgl);
      if (env) {
        scene.environment = env.texture;
        trash.push(env);
      }

      const group = new THREE.Group();
      scene.add(group);

      const shellGeo = new THREE.SphereGeometry(1, 96, 96);
      const shellMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color().setHSL(hueRef.current / 360, 0.28, 0.86),
        metalness: 0.02,
        roughness: 0.06,
        transmission: 1,
        thickness: 1.15,
        ior: 1.48,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        iridescence: 0.45,
        iridescenceIOR: 1.3,
        iridescenceThicknessRange: [120, 380],
        attenuationColor: new THREE.Color().setHSL(
          hueRef.current / 360,
          0.55,
          0.55
        ),
        attenuationDistance: 1.15,
        envMapIntensity: 1.35,
        transparent: true,
      });
      const shell = new THREE.Mesh(shellGeo, shellMat);
      group.add(shell);

      const coreGeo = new THREE.SphereGeometry(0.52, 48, 48);
      const coreMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(hueRef.current / 360, 0.45, 0.42),
        roughness: 0.55,
        metalness: 0.12,
        emissive: new THREE.Color().setHSL(hueRef.current / 360, 0.7, 0.28),
        emissiveIntensity: 0.85,
      });
      group.add(new THREE.Mesh(coreGeo, coreMat));

      const key = new THREE.DirectionalLight(0xfff4ea, 2.4);
      key.position.set(2.4, 2.2, 2.6);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x9ec5ff, 1.4);
      rim.position.set(-2.6, 0.4, -1.8);
      scene.add(rim);
      const fill = new THREE.PointLight(0xffffff, 6, 8);
      fill.position.set(-1.2, 1.4, 2.2);
      scene.add(fill);
      scene.add(new THREE.HemisphereLight(0xdde7ff, 0x1a1410, 0.55));
      const spark = new THREE.PointLight(0xffffff, 2.2, 4);
      group.add(spark);

      trash.push(shellGeo, shellMat, coreGeo, coreMat);

      const fit = () => {
        const w = Math.max(8, wrap.clientWidth);
        const h = Math.max(8, wrap.clientHeight);
        webgl.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      fit();
      resizeObs = new ResizeObserver(fit);
      resizeObs.observe(wrap);

      let extra = 0;
      let t = 0;
      const tick = () => {
        if (dead) return;
        t += 0.016;
        const hue = hueRef.current / 360;
        shellMat.color.setHSL(hue, 0.22, 0.88);
        shellMat.attenuationColor.setHSL(hue, 0.58, 0.52);
        coreMat.color.setHSL(hue, 0.48, 0.4);
        coreMat.emissive.setHSL(hue, 0.72, 0.26);
        if (autoRef.current) extra += 0.0055;
        group.rotation.x = (spinRef.current.x * Math.PI) / 180;
        group.rotation.y = (spinRef.current.y * Math.PI) / 180 + extra;
        const z = Math.max(0.7, zoomRef.current);
        group.scale.setScalar(0.82 * z);
        group.position.y = Math.sin(t * 0.9) * 0.028;
        spark.position.set(Math.cos(t * 0.7) * 0.7, 0.35, Math.sin(t * 0.7) * 0.7);
        webgl.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      tick();
    };

    void run();

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      resizeObs?.disconnect();
      trash.forEach((item) => item.dispose());
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={cn("spatial-orb-stage relative overflow-hidden", className)}
      aria-hidden
    >
      <span
        className="spatial-orb-ball absolute left-1/2 top-[46%]"
        style={
          {
            "--orb-hue": hue,
            transform: `translate(-50%, -50%) rotateX(${spin.x}deg) rotateY(${spin.y}deg) scale(${zoom})`,
          } as CSSProperties
        }
      />
    </div>
  );
}
