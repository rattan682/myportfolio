"use client";

import * as React from "react";
import {
  AUTO,
  HELIX,
  PHASE,
  autoProgress,
  clamp01,
  gridCard,
  gridScroll,
  headline,
  helix,
  seg,
} from "@/components/ui/helix-ribbon-motion";
import {
  helixCardFilter,
  helixSliceFilter,
} from "@/components/ui/helix-ribbon-grade";
import { HELIX_RIBBON_CSS } from "@/components/ui/helix-ribbon-styles";

/**
 * HelixRibbonHero — portfolio hero on a flat colour field. Scrolling pulls
 * the name apart while a ribbon of project screenshots rises on a helix.
 */

export type HelixProject = {
  /** Texture on the helix ribbon (banner or logo). */
  src: string;
  /** Caption under the card in the closing grid. */
  title: string;
  /** How the ribbon slices sample `src`. */
  fit?: "cover" | "contain";
  /** Closing grid image (defaults to `src`). */
  cardSrc?: string;
  cardFit?: "cover" | "contain";
  cardFrame?: "mark" | "photo";
};

export interface HelixRibbonHeroProps {
  height?: string;
  screens?: number;
  greeting?: string;
  name?: string;
  /** Omit or pass null to use the procedural shader inset instead of a photo. */
  portrait?: string | null;
  portraitAlt?: string;
  projects?: HelixProject[];
  brand?: string;
  links?: { label: string; href: string }[];
  cta?: { label: string; href: string };
  count?: string;
  bio?: string;
  scrollHint?: string;
  background?: string;
  foreground?: string;
  autoPlay?: boolean;
  fontHref?: string | null;
  className?: string;
}

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@500;600;700&display=swap";
const IMG = "https://kedhar-components.pages.dev/helix-ribbon-hero/";

const DEFAULT_PROJECTS: HelixProject[] = [
  { src: IMG + "client-01.webp", title: "Client 01" },
  { src: IMG + "client-02.webp", title: "Client 02" },
  { src: IMG + "client-03.webp", title: "Client 03" },
  { src: IMG + "client-04.webp", title: "Client 04" },
  { src: IMG + "client-05.webp", title: "Client 05" },
  { src: IMG + "client-06.webp", title: "Client 06" },
  { src: IMG + "client-07.webp", title: "Client 07" },
  { src: IMG + "client-08.webp", title: "Client 08" },
  { src: IMG + "client-09.webp", title: "Index" },
  { src: IMG + "client-10.webp", title: "Journal" },
  { src: IMG + "client-11.webp", title: "Studio" },
  { src: IMG + "client-12.webp", title: "Archive" },
];

const DEFAULT_LINKS = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#" },
  { label: "About", href: "#" },
  { label: "Contact", href: "mailto:hello@example.com" },
];

const px = (v: number) => v.toFixed(2) + "px";

function prefersReduced() {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function HelixRibbonHero({
  height = "100svh",
  screens = 5,
  greeting = "Hey, I'm",
  name = "Rattan",
  portrait = null,
  portraitAlt = "Portrait",
  projects = DEFAULT_PROJECTS,
  brand = "Rattan",
  links = DEFAULT_LINKS,
  cta = { label: "Book a call", href: "mailto:hello@example.com" },
  count = "( 12 projects )",
  bio = "Designer and front-end developer making interfaces, identities and motion.",
  scrollHint = "Scroll down",
  background = "#f2140c",
  foreground = "#f7f3ee",
  autoPlay = false,
  fontHref = FONT_HREF,
  className,
}: HelixRibbonHeroProps) {
  const rootRef = React.useRef<HTMLElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const viewRef = React.useRef<HTMLDivElement | null>(null);
  const groupRef = React.useRef<HTMLDivElement | null>(null);
  const screwRef = React.useRef<HTMLDivElement | null>(null);
  const l1Ref = React.useRef<HTMLDivElement | null>(null);
  const l2Ref = React.useRef<HTMLDivElement | null>(null);
  const portRef = React.useRef<HTMLDivElement | null>(null);
  const countRef = React.useRef<HTMLDivElement | null>(null);
  const footRef = React.useRef<HTMLDivElement | null>(null);
  const gridRef = React.useRef<HTMLDivElement | null>(null);

  const ribbon = [...projects].reverse();
  const ribbonSrcKey = ribbon.map((r) => r.src).join("\0");
  const tiles = React.useMemo(() => {
    const seen = new Set<string>();
    const out: HelixProject[] = [];
    for (const p of projects) {
      const key = p.cardSrc ?? p.src;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(p);
      if (out.length >= 6) break;
    }
    return out;
  }, [projects]);
  const [ready, setReady] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    setReduced(prefersReduced());
    let live = true;
    const go = () => live && setReady(true);
    const fonts = typeof document !== "undefined" ? document.fonts : undefined;
    const t = window.setTimeout(go, 2500);
    if (fonts) {
      Promise.all([
        fonts.load("400 100px Anton"),
        fonts.load("700 13px 'Inter Tight'"),
      ])
        .catch(() => undefined)
        .then(go);
    } else go();
    return () => {
      live = false;
      window.clearTimeout(t);
    };
  }, []);

  React.useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const view = viewRef.current;
    const group = groupRef.current;
    const screw = screwRef.current;
    const l1 = l1Ref.current;
    const l2 = l2Ref.current;
    const port = portRef.current;
    const countEl = countRef.current;
    const foot = footRef.current;
    const grid = gridRef.current;
    const needsPort = Boolean(portrait);
    if (
      !ready ||
      !root ||
      !stage ||
      !view ||
      !group ||
      !screw ||
      !l1 ||
      !l2 ||
      (needsPort && !port) ||
      !countEl ||
      !foot ||
      !grid
    )
      return;

    const slices = Array.from(screw.children) as HTMLDivElement[];
    const cards = Array.from(grid.children) as HTMLDivElement[];
    const n = ribbon.length;
    const S = HELIX.slices;
    const F = HELIX.faces;
    const perCard = S * F;
    const imageMetrics = new Map<string, { w: number; h: number }>();

    const L = {
      W: 0,
      H: 0,
      R: 0,
      cw: 0,
      ch: 0,
      pitch: 0,
      dTheta: 0,
      persp: 0,
      zHead: 0,
      l1x: 0,
      l2x: 0,
      cols: 3,
      slot: [] as { x: number; y: number }[],
      tw: 0,
      th: 0,
      gridH: 0,
      top: 0,
      g: 0,
    };

    let cur = 0;
    let goal = 0;
    const shade = new Float32Array(slices.length).fill(-1);

    const draw = (force?: boolean) => {
      const p = cur;
      const { W, H } = L;
      if (!W) return;
      const calm = reduced;

      const hd = headline(p);
      const out = calm ? 1 - seg(p, PHASE.calmOut[0], PHASE.calmOut[1]) : 1;
      const shift = W * 0.95;
      const z = L.zHead;
      const s = L.persp / (L.persp - z);
      const setHead = (el: HTMLElement, dx: number) => {
        const x = Number(el.dataset.x) + dx / s;
        const y = Number(el.dataset.y);
        el.style.transform =
          "translate3d(" + px(x) + "," + px(y) + "," + px(z) + ")";
        el.style.opacity = calm ? String(out) : hd.gone ? "0" : "1";
      };
      setHead(l1, calm ? 0 : hd.l1 * shift);
      if (needsPort && port) setHead(port, calm ? 0 : hd.l1 * shift);
      setHead(l2, calm ? 0 : hd.l2 * shift);
      const bioT = calm ? 1 - out : seg(p, PHASE.bio[0], PHASE.bio[1]);
      foot.style.opacity = String(1 - bioT);
      foot.style.transform = "translateY(" + px(bioT * 40) + ")";
      const cT = calm
        ? 1 - out
        : seg(p, PHASE.split[0], PHASE.split[0] + 0.08);
      countEl.style.opacity = String(1 - cT);
      countEl.style.transform = "translateX(" + px(-cT * 30) + ")";

      const hx = helix(p);
      if (calm || hx.t <= 0 || hx.t >= 1) {
        group.style.visibility = "hidden";
      } else {
        group.style.visibility = "visible";
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2);
        const reach = H / 2 + span / 2 + L.ch * 1.6;
        const rise = reach - hx.rise * 2 * reach;
        const phi = hx.spin;
        const screwY = -(L.pitch * phi) / (Math.PI * 2);
        const centre = -(span / 2) + screwY;
        group.style.transform =
          "translate3d(" +
          px(-W * 0.04) +
          "," +
          px(rise - centre) +
          "," +
          px(-L.R) +
          ") rotateZ(" +
          HELIX.tiltZ +
          "deg) rotateX(" +
          HELIX.tiltX +
          "deg)";
        screw.style.transform =
          "rotateY(" +
          ((phi * 180) / Math.PI).toFixed(3) +
          "deg) translateY(" +
          px(screwY) +
          ")";
        for (let k = 0; k < slices.length; k++) {
          const back = k % F === 1;
          const i = Math.floor(k / perCard);
          const j = Math.floor(k / F) % S;
          const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi;
          const c = back ? -Math.cos(a) : Math.cos(a);
          if (c < -0.05) continue;
          const b = 0.66 + 0.34 * Math.max(0, c);
          if (force || Math.abs(b - shade[k]) > 0.015) {
            shade[k] = b;
            slices[k].style.filter = helixSliceFilter(b);
          }
        }
      }

      const scrollY = gridScroll(p);
      const avail = H - L.top - L.g;
      const landY = H * 0.4;
      const endY =
        L.gridH <= avail ? L.top + (avail - L.gridH) / 2 : H - L.g - L.gridH;
      const baseY = landY + (endY - landY) * scrollY;
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i];
        const slot = L.slot[i];
        const t = calm
          ? seg(p, PHASE.calmIn[0], PHASE.calmIn[1])
          : gridCard(p, i);
        if (t <= 0) {
          el.style.opacity = "0";
          continue;
        }
        const frame = el.firstElementChild as HTMLElement;
        const cap = el.lastElementChild as HTMLElement;
        const isMark = frame.classList.contains("hrh-card-img--mark");
        if (calm) {
          el.style.opacity = String(t);
          el.style.transform =
            "translate(" + px(slot.x) + "," + px(baseY + slot.y) + ")";
          frame.style.width = px(L.tw);
          frame.style.height = px(L.th);
          frame.style.filter = helixCardFilter(0, isMark);
          cap.style.opacity = "1";
          continue;
        }
        const k = 1 - t;
        const grow = 1 + 0.4 * k;
        const w = L.tw * grow;
        const h = L.th * grow;
        const row = Math.floor(i / L.cols);
        const col = i % L.cols;
        const sx = slot.x - (w - L.tw) / 2;
        const sy = baseY + slot.y;
        let fromX = sx;
        let fromY = sy;
        if (row > 0) fromY = H + h * 0.1;
        else if (col === 0) fromX = -w * 1.05;
        else if (col === L.cols - 1) fromX = W + w * 0.05;
        else fromY = -h * 1.05;
        const x = sx + (fromX - sx) * k;
        const y = sy + (fromY - sy) * k;
        frame.style.width = px(w);
        frame.style.height = px(h);
        el.style.width = px(w);
        el.style.opacity = String(Math.min(1, t * 3));
        frame.style.filter = helixCardFilter(k * 7, isMark);
        el.style.transform =
          "translate(" +
          px(x) +
          "," +
          px(y) +
          ") perspective(" +
          px(L.persp) +
          ") rotateX(" +
          (k * 16).toFixed(2) +
          "deg)";
        cap.style.opacity = String(seg(t, 0.8, 1));
      }
    };

    const layout = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (!W || !H) return;
      L.W = W;
      L.H = H;
      const mobile = W < 720;
      const g = parseFloat(getComputedStyle(foot).paddingLeft) || 24;
      L.g = g;

      const U = Math.max(Math.min(W, H * 1.6), H * 0.62);
      L.cw = U * 0.4;
      L.ch = L.cw / 1.5;
      L.dTheta = (Math.PI * 2) / HELIX.perTurn;
      L.R = L.cw / L.dTheta;
      L.pitch = L.ch * HELIX.pitch;
      L.persp = U * 1.05;
      view.style.perspective = px(L.persp);
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2);
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2);
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI;
      for (let k = 0; k < slices.length; k++) {
        const back = k % F === 1;
        const i = Math.floor(k / perCard);
        const j = Math.floor(k / F) % S;
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S);
        const y = -(L.pitch * a) / (Math.PI * 2);
        const el = slices[k];
        const sliceIndex = back ? S - 1 - j : j;
        const texW = L.cw;
        const texStep = L.cw / S;
        el.style.width = px(sw + 2);
        el.style.height = px(L.ch);
        el.style.backgroundSize = px(texW) + " " + px(L.ch);
        el.style.backgroundPosition = px(1 - sliceIndex * texStep) + " 0px";
        el.style.transform =
          "rotateY(" +
          ((a * 180) / Math.PI).toFixed(3) +
          "deg) translate3d(" +
          px(-sw / 2 - 1) +
          "," +
          px(y - L.ch / 2 + dy / 2) +
          "," +
          px(L.R) +
          ") skewY(" +
          (-skew).toFixed(3) +
          "deg)" +
          (back
            ? " translateX(" + px(sw + 2) + ") rotateY(180deg)"
            : "");
      }

      L.zHead = -L.R * 0.45;
      const s = L.persp / (L.persp - L.zHead);
      l1.style.fontSize = "100px";
      l2.style.fontSize = "100px";
      const w1 = l1.offsetWidth;
      const cap = 0.86;
      const base = 0.925;
      const lead1 = l1.querySelector("[data-lead]") as HTMLElement | null;
      const o2 = lead1 ? lead1.offsetWidth / 100 : 0.5;
      const pw = needsPort ? cap * 0.8 : 0;
      const gap = needsPort ? 0.06 : 0.04;
      const lg = cap * 0.1;
      const bw = needsPort
        ? Math.max(w1 / 100 + gap + pw, o2 + l2.offsetWidth / 100)
        : Math.max(w1 / 100 + gap, o2 + l2.offsetWidth / 100);
      const bh = needsPort ? cap * 2 + lg : cap + lg;
      const f = Math.min(
        ((mobile ? 0.9 : 0.8) * W) / bw,
        ((mobile ? 0.36 : 0.47) * H) / bh
      );
      const capH = cap * f;
      const left = -(bw * f) / 2 + (mobile ? 0 : W * 0.015);
      const topY = H * (mobile ? -0.08 : -0.06) - (bh * f) / 2;
      const place = (el: HTMLElement, x: number, capTop: number) => {
        el.style.fontSize = px(f / s);
        el.dataset.x = String(x / s);
        el.dataset.y = String((capTop - base * f + capH) / s);
      };
      place(l1, left, topY);
      place(
        l2,
        left + o2 * f,
        topY + (needsPort ? capH + lg * f : capH + lg * f * 0.35)
      );
      L.l1x = left;
      L.l2x = left + o2 * f;
      if (needsPort && port) {
        port.style.width = px((pw * f) / s);
        port.style.height = px(capH / s);
        port.dataset.x = String((left + (w1 / 100 + gap) * f) / s);
        port.dataset.y = String(topY / s);
      }
      const ch = countEl.offsetHeight;
      const baseline2 = needsPort
        ? topY + capH * 2 + lg * f
        : topY + capH + lg * f + capH * 0.15;
      if (mobile) {
        countEl.style.left = px(W / 2 + left);
        countEl.style.top = px(H / 2 + baseline2 + 22);
      } else {
        countEl.style.left = px(W / 2 + left);
        countEl.style.top = px(H / 2 + baseline2 - ch);
      }

      const cols = mobile ? 2 : 3;
      const gx = mobile ? 12 : Math.round(g * 0.9);
      const gy = mobile ? 22 : Math.round(g * 1.2);
      const navH = (stage.querySelector(".hrh-nav") as HTMLElement)
        .offsetHeight;
      L.cols = cols;
      L.tw = (W - 2 * g - (cols - 1) * gx) / cols;
      L.th = L.tw / 1.5;
      const capRow = 22;
      const rows = Math.ceil(tiles.length / cols);
      L.gridH = rows * (L.th + capRow) + (rows - 1) * gy;
      L.top = navH + (mobile ? 12 : g * 0.6);
      L.slot = tiles.map((_, i) => ({
        x: g + (i % cols) * (L.tw + gx),
        y: Math.floor(i / cols) * (L.th + capRow + gy),
      }));
      cards.forEach((c) => {
        const img = c.firstElementChild as HTMLElement;
        img.style.width = px(L.tw);
        img.style.height = px(L.th);
        c.style.width = px(L.tw);
      });
      draw(true);
    };

    const target = () => {
      const r = root.getBoundingClientRect();
      const run = r.height - stage.offsetHeight;
      return run > 0 ? clamp01(-r.top / run) : 0;
    };

    let auto = autoPlay && !reduced && target() < 0.002;
    let autoT0 = -1;
    const INTRO = 1400;
    const stop = () => {
      if (!auto) return;
      auto = false;
      goal = target();
    };
    let raf = 0;
    let last = performance.now();
    const start = last;
    let visible = true;

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (auto) {
        if (now - start > INTRO) {
          if (autoT0 < 0) autoT0 = now;
          goal = autoProgress(now - autoT0);
        } else goal = 0;
      } else goal = target();
      if (reduced) cur = goal;
      else {
        const k = 1 - Math.exp(-dt / (auto ? 40 : 110));
        cur += (goal - cur) * k;
        if (Math.abs(goal - cur) < 0.00005) cur = goal;
      }
      draw();
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(root);
    const onUser = () => stop();
    const onScroll = () => {
      if (auto && Math.abs(target() - 0) > 0.002) stop();
    };
    window.addEventListener("wheel", onUser, { passive: true });
    window.addEventListener("touchstart", onUser, { passive: true });
    window.addEventListener("keydown", onUser);
    window.addEventListener("scroll", onScroll, { passive: true });

    const preloadRibbonImages = () => {
      const srcs = [...new Set(ribbon.map((r) => r.src))];
      srcs.forEach((src) => {
        if (imageMetrics.has(src)) return;
        const im = new Image();
        im.onload = () => {
          imageMetrics.set(src, {
            w: im.naturalWidth || 1600,
            h: im.naturalHeight || 1000,
          });
          layout();
          draw(true);
        };
        im.onerror = () => {
          imageMetrics.set(src, { w: 1600, h: 1000 });
          layout();
          draw(true);
        };
        im.src = src;
      });
    };

    const ro = new ResizeObserver(() => layout());
    ro.observe(stage);
    layout();
    preloadRibbonImages();
    cur = auto ? 0 : target();
    draw(true);
    root.setAttribute("data-ready", "true");
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("wheel", onUser);
      window.removeEventListener("touchstart", onUser);
      window.removeEventListener("keydown", onUser);
      window.removeEventListener("scroll", onScroll);
    };
  }, [
    ready,
    reduced,
    autoPlay,
    greeting,
    name,
    ribbon.length,
    ribbonSrcKey,
    tiles.length,
    portrait,
  ]);

  const letters = (text: string, delay0: number) =>
    Array.from(text).map((c, i) => (
      <span
        key={i}
        className="hrh-ch"
        style={{ animationDelay: delay0 + i * 0.045 + "s" }}
      >
        {c === " " ? (
          <span style={{ display: "inline-block", width: "0.12em" }} />
        ) : (
          c
        )}
      </span>
    ));
  const firstWord = greeting.split(" ")[0];
  const restWords = greeting.slice(firstWord.length);

  return (
    <section
      ref={rootRef}
      className={"hrh-root" + (className ? " " + className : "")}
      style={
        {
          height: "calc(" + height + " * " + (screens + 1) + ")",
          ["--hrh-bg" as string]: background,
          ["--hrh-fg" as string]: foreground,
        } as React.CSSProperties
      }
      aria-label={greeting + " " + name}
    >
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      <style>{HELIX_RIBBON_CSS}</style>
      <div ref={stageRef} className="hrh-stage" style={{ height, width: "100%" }}>
        <div ref={viewRef} className="hrh-view">
          <div className="hrh-scene">
            <h1
              ref={l1Ref}
              className="hrh-line"
              style={{ margin: 0 }}
              aria-label={greeting + " " + name}
            >
              <span data-lead="" style={{ display: "inline-block" }}>
                {letters(firstWord + " ", 0.08)}
              </span>
              {letters(restWords.trimStart(), 0.08 + (firstWord.length + 1) * 0.045)}
            </h1>
            {portrait ? (
              <div
                ref={portRef}
                className="hrh-port"
                style={{ borderRadius: 0, overflow: "hidden" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={portrait}
                  alt={portraitAlt}
                  width={480}
                  height={600}
                  style={{ maxWidth: "none", borderRadius: 0, display: "block" }}
                  draggable={false}
                />
              </div>
            ) : null}
            <div ref={l2Ref} className="hrh-line" aria-hidden="true">
              {letters(name, 0.3)}
            </div>
            <div
              ref={groupRef}
              className="hrh-group"
              aria-hidden="true"
              style={{ visibility: "hidden" }}
            >
              <div ref={screwRef} className="hrh-screw">
                {ribbon.flatMap((pr, i) =>
                  Array.from({ length: HELIX.slices * HELIX.faces }, (_, j) => (
                    <div
                      key={i + "-" + j}
                      className="hrh-slice"
                      style={{
                        backgroundImage: 'url("' + pr.src + '")',
                      }}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={countRef} className="hrh-count">
          <span className="hrh-fade" style={{ display: "block" }}>
            {count}
          </span>
        </div>

        <div ref={gridRef} className="hrh-grid">
          {tiles.map((pr, i) => {
            const cardSrc = pr.cardSrc ?? pr.src;
            const cardFit = pr.cardFit ?? "cover";
            const cardFrame = pr.cardFrame ?? "photo";
            return (
            <div key={i} className="hrh-card">
              <div
                className={
                  "hrh-card-img" +
                  (cardFrame === "mark" ? " hrh-card-img--mark" : " hrh-card-img--photo")
                }
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cardSrc}
                  alt={pr.title}
                  width={720}
                  height={480}
                  className={cardFit === "contain" ? "hrh-card-img-el is-contain" : "hrh-card-img-el"}
                  style={{ maxWidth: "none" }}
                  loading="lazy"
                  draggable={false}
                />
              </div>
              <div className="hrh-cap" style={{ opacity: 0 }}>
                <span>{pr.title}</span>
                <span>
                  {i + 1}/{tiles.length}
                </span>
              </div>
            </div>
          );
          })}
        </div>

        <div ref={footRef} className="hrh-foot">
          <p className="hrh-bio hrh-fade">{bio}</p>
          <span className="hrh-hint hrh-fade">{scrollHint}</span>
        </div>

        <nav className="hrh-nav hrh-fade" aria-label="Main">
          <a href="/" className="hrh-brand">
            {brand}
          </a>
          <div className="hrh-links">
            {links.map((l, i) => (
              <React.Fragment key={l.label}>
                {i > 0 && <span aria-hidden="true">/</span>}
                <a href={l.href}>{l.label}</a>
              </React.Fragment>
            ))}
          </div>
          <a href={cta.href} className="hrh-cta">
            {cta.label}
          </a>
        </nav>
      </div>
    </section>
  );
}

// Re-export motion helpers for demos / tests
export {
  clamp01,
  seg,
  PHASE,
  HELIX,
  headline,
  helix,
  gridCard,
  gridScroll,
  AUTO,
  autoProgress,
} from "@/components/ui/helix-ribbon-motion";
