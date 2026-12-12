"use client";

import * as React from "react";
import {
  AUTO,
  PHASE,
  autoProgress,
  clamp01,
  headline,
  seg,
} from "@/components/ui/helix-ribbon-motion";
import { HELIX_RIBBON_CSS } from "@/components/ui/helix-ribbon-styles";

/**
 * HelixRibbonHero — portfolio hero on a flat colour field. Scrolling pulls
 * the name apart, then scrubs a horizontal row of project logo cards.
 */

export type HelixProject = {
  /** Texture on the helix ribbon (banner or logo). */
  src: string;
  /** Caption under the card in the closing grid. */
  title: string;
  /** How the ribbon slices sample `src`. */
  fit?: "cover" | "contain";
  /** Gap color between sliced quads (seams). */
  ribbonBg?: string;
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
  const l1Ref = React.useRef<HTMLDivElement | null>(null);
  const l2Ref = React.useRef<HTMLDivElement | null>(null);
  const portRef = React.useRef<HTMLDivElement | null>(null);
  const countRef = React.useRef<HTMLDivElement | null>(null);
  const footRef = React.useRef<HTMLDivElement | null>(null);
  const gridRef = React.useRef<HTMLDivElement | null>(null);

  const tiles = React.useMemo(() => projects.slice(0, 8), [projects]);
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
      !l1 ||
      !l2 ||
      (needsPort && !port) ||
      !countEl ||
      !foot ||
      !grid
    )
      return;

    const cards = Array.from(grid.children) as HTMLDivElement[];

    const L = {
      W: 0,
      H: 0,
      persp: 0,
      zHead: 0,
      tw: 0,
      th: 0,
      gap: 0,
      centerY: 0,
      g: 0,
    };

    let cur = 0;
    let goal = 0;

    const draw = () => {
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

      const enter = calm
        ? seg(p, PHASE.calmIn[0], PHASE.calmIn[1])
        : seg(p, PHASE.showcaseIn[0], PHASE.showcaseIn[1]);
      const scrub = calm ? 0.45 : seg(p, PHASE.showcase[0], PHASE.showcase[1]);
      const focus = scrub * Math.max(0, cards.length - 1);
      const step = L.tw + L.gap;

      for (let i = 0; i < cards.length; i++) {
        const el = cards[i];
        const dist = i - focus;
        const ad = Math.abs(dist);
        const img = el.firstElementChild as HTMLElement;
        const cap = el.lastElementChild as HTMLElement;

        if (enter <= 0 && scrub <= 0) {
          el.style.opacity = "0";
          continue;
        }

        const scale = 1.1 - Math.min(0.32, ad * 0.15);
        const w = L.tw * scale;
        const h = L.th * scale;
        const x = W / 2 + dist * step - w / 2;
        const y =
          L.centerY + ad * (W < 720 ? 16 : 24) - (ad < 0.5 ? 32 : 0);

        const fadeIn = Math.min(1, enter * 1.35);
        const edgeFade =
          ad < 2.6 ? 1 : Math.max(0, 1 - (ad - 2.6) * 0.55);
        el.style.opacity = String(fadeIn * edgeFade);
        el.style.zIndex = String(120 - Math.round(ad * 12));
        img.style.width = px(w);
        img.style.height = px(h);
        el.style.width = px(w);
        img.style.filter =
          ad > 0.75 ? "blur(" + ((ad - 0.75) * 3.5).toFixed(2) + "px)" : "none";
        cap.style.opacity = ad < 0.6 ? "1" : "0.72";
        el.style.transform = "translate(" + px(x) + "," + px(y) + ")";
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
      L.persp = U * 1.05;
      view.style.perspective = px(L.persp);
      L.zHead = -U * 0.08;
      L.tw = Math.min(W * (mobile ? 0.42 : 0.3), mobile ? 280 : 360);
      L.th = L.tw / 1.5;
      L.gap = mobile ? 12 : 26;
      L.centerY = H * (mobile ? 0.54 : 0.52);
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

      cards.forEach((c) => {
        const img = c.firstElementChild as HTMLElement;
        img.style.width = px(L.tw);
        img.style.height = px(L.th);
        c.style.width = px(L.tw);
      });
      draw();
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

    const ro = new ResizeObserver(() => layout());
    ro.observe(stage);
    layout();
    cur = auto ? 0 : target();
    draw();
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
    tiles.length,
    projects,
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
