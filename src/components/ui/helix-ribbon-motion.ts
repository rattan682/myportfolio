/** Scroll / helix math for HelixRibbonHero */

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** 0 before a, 1 after b, linear between. */
export const seg = (p: number, a: number, b: number) =>
  clamp01((p - a) / (b - a));

export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);

/** Scroll windows of the story, 0 to 1 over the pin. */
export const PHASE = {
  bio: [0, 0.06] as const,
  split: [0.08, 0.34] as const,
  /** Project logo row fades in */
  showcaseIn: [0.26, 0.42] as const,
  /** Scroll scrubs focused card across the row */
  showcase: [0.32, 0.94] as const,
  /** @deprecated helix removed — kept for demos */
  helix: [0, 0] as const,
  grid: [0.62, 0.76] as const,
  gridStagger: 0.02,
  gridScroll: [0.88, 1] as const,
  calmOut: [0.04, 0.2] as const,
  calmIn: [0.42, 0.58] as const,
};

/** Cards per helix turn, and the turn's rise in card heights. */
export const HELIX = {
  perTurn: 5,
  /** More slices = smoother cylindrical bend (less vertical faceting). */
  slices: 24,
  pitch: 1.62,
  tiltZ: -14,
  tiltX: -6,
  /** 2 = inner + outer readable faces (mirrored strip on back). */
  faces: 2 as const,
};

/** Headline lines slide apart: line one right, line two left. */
export function headline(p: number) {
  const t = easeInOut(seg(p, PHASE.split[0], PHASE.split[1]));
  return { l1: t, l2: -t, gone: t >= 1 };
}

/** Where the ribbon is: rise 0 = hidden below, 1 = gone above; spin in radians. */
export function helix(p: number) {
  const t = seg(p, PHASE.helix[0], PHASE.helix[1]);
  const glide = easeInOut(t);
  return {
    rise: easeSine(t) * 0.32 + glide * 0.68,
    spin: -0.85 * Math.PI + glide * 2.05 * Math.PI,
    t,
  };
}

/** Landing progress of grid card i. */
export function gridCard(p: number, i: number) {
  const a = PHASE.grid[0] + i * PHASE.gridStagger;
  return easeOut(seg(p, a, a + (PHASE.grid[1] - PHASE.grid[0])));
}

export function gridScroll(p: number) {
  return easeInOut(seg(p, PHASE.gridScroll[0], PHASE.gridScroll[1]));
}

/** Autoplay: play forward, hold on the grid, rewind, rest on the hero, repeat. */
export const AUTO = { play: 10000, hold: 2400, rewind: 3400, rest: 1600 };

export function autoProgress(ms: number) {
  const cycle = AUTO.play + AUTO.hold + AUTO.rewind + AUTO.rest;
  const m = ((ms % cycle) + cycle) % cycle;
  if (m < AUTO.play) return easeSine(m / AUTO.play);
  if (m < AUTO.play + AUTO.hold) return 1;
  if (m < AUTO.play + AUTO.hold + AUTO.rewind)
    return 1 - easeSine((m - AUTO.play - AUTO.hold) / AUTO.rewind);
  return 0;
}
