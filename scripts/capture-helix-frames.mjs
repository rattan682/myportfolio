#!/usr/bin/env node
/**
 * Capture live site hero frames for the helix ribbon (1440×900 → center crop 1200×800).
 */
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const OUT = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../public/projects/helix"
);

function resolveChromium() {
  const roots = [];
  const home = process.env.CODEGPT_HOME || join(homedir(), ".codegpt");
  try {
    roots.push(
      JSON.parse(readFileSync(join(home, "runtime.json"), "utf8"))?.modulesRoot
    );
  } catch {}
  roots.push(process.cwd());
  for (const root of roots) {
    if (!root || !existsSync(root)) continue;
    try {
      const mod = createRequire(root.endsWith("/") ? root : root + "/")(
        "patchright"
      );
      const chromium = mod?.chromium ?? mod?.default?.chromium;
      if (chromium) return chromium;
    } catch {}
  }
  return null;
}

const chromium = resolveChromium();
if (!chromium) {
  console.error("patchright not found — use browser.mjs or install patchright");
  process.exit(1);
}

const SHOTS = [
  {
    url: "https://highpointfurniture.ca/",
    out: "highpoint-store.jpg",
    scrollY: 0,
  },
  {
    url: "https://allbrosclipping.com/",
    out: "allbros-hero.jpg",
    scrollY: 0,
  },
  {
    url: "https://allbrosclipping.com/",
    out: "allbros-faq.jpg",
    scrollY: 2200,
  },
  {
    url: "https://bindasslearning.in/download",
    out: "bindass-app.jpg",
    scrollY: 0,
  },
  {
    url: "https://www.mainlandfurniture.com/",
    out: "mainland-hero.jpg",
    scrollY: 0,
  },
  {
    url: "https://www.mainlandfurniture.com/",
    out: "mainland-why-choose.jpg",
    scrollY: 900,
  },
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });

for (const shot of SHOTS) {
  const png = join(OUT, shot.out.replace(/\.jpg$/, ".png"));
  try {
    await page.goto(shot.url, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(1500);
    if (shot.scrollY) await page.evaluate((y) => window.scrollTo(0, y), shot.scrollY);
    await page.waitForTimeout(800);
    await page.screenshot({ path: png, fullPage: false });
    const jpg = join(OUT, shot.out);
    const r = spawnSync(
      "sips",
      [
        "-s",
        "format",
        "jpeg",
        "-s",
        "formatOptions",
        "95",
        png,
        "--out",
        jpg,
      ],
      { stdio: "inherit" }
    );
    if (r.status === 0) {
      spawnSync(
        "sips",
        [
          "-c",
          "800",
          "1200",
          "--cropOffset",
          "120",
          "50",
          jpg,
          "--out",
          jpg,
        ],
        { stdio: "inherit" }
      );
      console.log("ok", shot.out);
    }
  } catch (e) {
    console.error("fail", shot.url, e.message);
  }
}

await browser.close();