#!/usr/bin/env python3
"""Export helix ribbon JPEGs — center cover crop only, no color grading."""
from __future__ import annotations

import base64
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "public"
HELIX = ROOT / "projects" / "helix"
TW, TH = 1200, 800
LOGS = Path.home() / ".cursor/browser-logs"


def cover_crop(src: Path, dst: Path) -> None:
    im = Image.open(src).convert("RGB")
    scale = max(TW / im.width, TH / im.height)
    nw, nh = int(im.width * scale + 0.5), int(im.height * scale + 0.5)
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - TW) // 2
    top = (nh - TH) // 2
    im = im.crop((left, top, left + TW, top + TH))
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, format="JPEG", quality=98, subsampling=0, optimize=True)
    print("ok", dst.relative_to(ROOT.parent))


def logo_on_white(logo: Path, dst: Path, *, bg=(255, 255, 255), scale_w=0.52) -> None:
    canvas = Image.new("RGB", (TW, TH), bg)
    mark = Image.open(logo).convert("RGBA")
    sw = int(TW * scale_w)
    sh = int(mark.height * (sw / mark.width))
    if sh > TH * 0.55:
        sh = int(TH * 0.55)
        sw = int(mark.width * (sh / mark.height))
    mark = mark.resize((sw, sh), Image.Resampling.LANCZOS)
    canvas.paste(mark, ((TW - sw) // 2, (TH - sh) // 2), mark)
    canvas.save(dst, format="JPEG", quality=98, subsampling=0, optimize=True)
    print("ok", dst.relative_to(ROOT.parent))


def decode_cdp(path: Path, out: Path) -> None:
    data = json.loads(path.read_text())
    raw = data.get("data") or data.get("result", {}).get("data")
    if not raw:
        raise SystemExit(f"no image data in {path}")
    out.write_bytes(base64.b64decode(raw))


if __name__ == "__main__":
    HELIX.mkdir(parents=True, exist_ok=True)

    logo_on_white(ROOT / "highpointfurniture-logo.png", HELIX / "highpoint-logo.jpg")

    cover_crop(ROOT / "projects" / "massaed-ui-top.png", HELIX / "massaed-login.jpg")

    live = [
        (
            LOGS / "cdp-response-Page.captureScreenshot-2026-12-12T10-14-01-678Z.json",
            HELIX / "allbros-hero.jpg",
        ),
        (
            LOGS / "cdp-response-Page.captureScreenshot-2026-12-12T10-14-09-848Z.json",
            HELIX / "allbros-faq.jpg",
        ),
        (
            LOGS / "cdp-response-Page.captureScreenshot-2026-12-12T10-14-25-728Z.json",
            HELIX / "bindass-app.jpg",
        ),
        (
            LOGS / "cdp-response-Page.captureScreenshot-2026-12-12T10-14-27-784Z.json",
            HELIX / "mainland-hero.jpg",
        ),
        (
            LOGS / "cdp-response-Page.captureScreenshot-2026-12-12T10-14-44-799Z.json",
            HELIX / "bindass-ui-right.jpg",
        ),
    ]

    for src_json, dst_jpg in live:
        if not src_json.exists():
            print("skip missing", src_json.name)
            continue
        tmp = Path("/tmp") / (dst_jpg.stem + ".png")
        decode_cdp(src_json, tmp)
        if tmp.stat().st_size < 40_000:
            print("warn small capture", dst_jpg.name, tmp.stat().st_size)
        cover_crop(tmp, dst_jpg)

    why_json = LOGS / "cdp-response-Page.captureScreenshot-2026-12-12T10-14-37-269Z.json"
    if why_json.exists() and why_json.stat().st_size > 30_000:
        tmp = Path("/tmp/mainland-why.png")
        decode_cdp(why_json, tmp)
        if tmp.stat().st_size >= 40_000:
            cover_crop(tmp, HELIX / "mainland-why-choose.jpg")
        else:
            cover_crop(ROOT / "projects" / "mainland-ui-mid.png", HELIX / "mainland-why-choose.jpg")
    else:
        cover_crop(ROOT / "projects" / "mainland-ui-mid.png", HELIX / "mainland-why-choose.jpg")