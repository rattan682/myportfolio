/** Color grade for ribbon slices + grid cards — matches hx-site red / cream field */

const SLICE_STATIC =
  "saturate(0.72) contrast(1.14) sepia(0.2) hue-rotate(-14deg)";

const CARD_STATIC =
  "saturate(0.76) contrast(1.1) brightness(0.93) sepia(0.14) hue-rotate(-10deg)";

const CARD_MARK_STATIC =
  "saturate(0.88) contrast(1.06) brightness(0.98) sepia(0.06)";

export function helixSliceFilter(brightness: number) {
  const b = (0.58 + 0.36 * brightness).toFixed(3);
  return `${SLICE_STATIC} brightness(${b})`;
}

export function helixCardFilter(blurPx: number, isMark: boolean) {
  const base = isMark ? CARD_MARK_STATIC : CARD_STATIC;
  if (blurPx <= 0.01) return base;
  return `${base} blur(${blurPx.toFixed(2)}px)`;
}