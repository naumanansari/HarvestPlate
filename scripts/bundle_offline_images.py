#!/usr/bin/env python3
"""
Download one real food photo per food from Wikimedia Commons and bundle it into the APK.

Runs in GitHub Actions before `./gradlew assembleDebug` (it needs internet).
For each food in scripts/photo_sources.json it:
  1. looks up the lead photo of the food's Wikipedia article(s) (free-licensed images only),
  2. if missing, or already used by another food, searches Wikimedia Commons with a phrase,
  3. downloads it, centre-crops to 4:3, resizes to 800x600 JPEG (~60-90 KB),
  4. records file name, author and licence for the in-app credit line.

Outputs:
  app/src/main/assets/foods/<id>.jpg
  app/src/main/assets/foods/manifest.js   (window.BUNDLED = {...})
  photo-check.jpg                          (contact sheet of every photo, to review at a glance)
  photo-report.txt                         (which photo each food got, from where, licence)

It never fails the build: foods without a photo fall back to online loading in the app.
Usage: python3 scripts/bundle_offline_images.py
"""
import io, json, os, re, sys, time, urllib.parse, urllib.request

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    print("Pillow missing: pip install pillow"); sys.exit(0)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "app", "src", "main", "assets", "foods")
SOURCES = os.path.join(ROOT, "scripts", "photo_sources.json")
UA = "HarvestPlateBuild/2.1 (GitHub Actions; food education app)"
os.makedirs(OUT, exist_ok=True)


def get_json(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except Exception as e:
            print("  retry", i + 1, e); time.sleep(2 * (i + 1))
    return {}


def get_bytes(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except Exception as e:
            print("  retry", i + 1, e); time.sleep(2 * (i + 1))
    return None


def strip_html(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s or "")).strip()


def wiki_lead_images(titles):
    """title -> pageimage file name (free images only), following redirects."""
    out = {}
    for i in range(0, len(titles), 40):
        chunk = titles[i:i + 40]
        q = urllib.parse.urlencode({"action": "query", "format": "json", "prop": "pageimages",
                                    "piprop": "name", "redirects": 1, "titles": "|".join(chunk)})
        j = get_json("https://en.wikipedia.org/w/api.php?" + q)
        qq = j.get("query", {})
        m = {}
        for n in qq.get("normalized", []) + qq.get("redirects", []):
            m[n["from"]] = n["to"]
        pages = {p.get("title"): p for p in qq.get("pages", {}).values()}
        for t in chunk:
            tt = t
            for _ in range(3):
                tt = m.get(tt, tt)
            p = pages.get(tt, {})
            if p.get("pageimage"):
                out[t] = p["pageimage"]
        time.sleep(0.3)
    return out


def commons_search(query, limit=12):
    q = urllib.parse.urlencode({"action": "query", "format": "json", "generator": "search",
                                "gsrnamespace": 6, "gsrlimit": limit,
                                "gsrsearch": query + " filetype:bitmap", "prop": "imageinfo", "iiprop": "mime"})
    j = get_json("https://commons.wikimedia.org/w/api.php?" + q)
    pages = sorted(j.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 0))
    return [p["title"].replace("File:", "", 1) for p in pages
            if p.get("imageinfo") and p["imageinfo"][0].get("mime") in ("image/jpeg", "image/png", "image/webp")]


def file_info(name):
    q = urllib.parse.urlencode({"action": "query", "format": "json", "titles": "File:" + name,
                                "prop": "imageinfo", "iiprop": "url|extmetadata|mime", "iiurlwidth": 1000})
    j = get_json("https://commons.wikimedia.org/w/api.php?" + q)
    for p in j.get("query", {}).get("pages", {}).values():
        ii = (p.get("imageinfo") or [{}])[0]
        md = ii.get("extmetadata", {})
        return {"url": ii.get("thumburl") or ii.get("url"), "mime": ii.get("mime", ""),
                "author": strip_html(md.get("Artist", {}).get("value", ""))[:80],
                "license": strip_html(md.get("LicenseShortName", {}).get("value", ""))[:40]}
    return {}


def save_photo(data, path):
    im = Image.open(io.BytesIO(data)).convert("RGB")
    w, h = im.size
    tw, th = (w, int(w * 3 / 4)) if w * 3 / 4 <= h else (int(h * 4 / 3), h)
    left, top = (w - tw) // 2, (h - th) // 2
    im = im.crop((left, top, left + tw, top + th)).resize((800, 600), Image.LANCZOS)
    im.save(path, "JPEG", quality=78, optimize=True, progressive=True)
    return im


def main():
    src = json.load(open(SOURCES, encoding="utf-8"))
    all_titles = sorted({t for v in src.values() for t in v["titles"]})
    print(f"Looking up {len(all_titles)} Wikipedia articles…")
    lead = wiki_lead_images(all_titles)

    used, manifest, report, thumbs = set(), {}, [], []
    for fid, v in src.items():
        chosen, how = None, ""
        for t in v["titles"]:
            f = lead.get(t)
            if f and f not in used:
                chosen, how = f, f"article: {t}"; break
        if not chosen:
            for f in commons_search(v["query"]):
                if f not in used:
                    chosen, how = f, f"search: {v['query']}"; break
            time.sleep(0.3)
        if not chosen:
            report.append(f"{fid:10} MISSING (will load online)"); print(fid, "MISSING"); continue
        info = file_info(chosen)
        data = get_bytes(info.get("url", "")) if info.get("url") else None
        if not data:
            report.append(f"{fid:10} DOWNLOAD FAILED {chosen}"); continue
        try:
            im = save_photo(data, os.path.join(OUT, fid + ".jpg"))
        except Exception as e:
            report.append(f"{fid:10} BAD IMAGE {chosen} {e}"); continue
        used.add(chosen)
        manifest[fid] = {"f": fid + ".jpg", "src": chosen, "author": info.get("author", ""), "license": info.get("license", "")}
        report.append(f"{fid:10} {how:40} {chosen}  [{info.get('license','?')}] {info.get('author','')}")
        thumbs.append((fid, v["name"], im.resize((240, 180))))
        print("ok", fid, "<-", chosen)
        time.sleep(0.2)

    with open(os.path.join(OUT, "manifest.js"), "w", encoding="utf-8") as fh:
        fh.write("/* Generated by scripts/bundle_offline_images.py */\nwindow.BUNDLED=" +
                 json.dumps(manifest, ensure_ascii=False) + ";\n")
    with open(os.path.join(ROOT, "photo-report.txt"), "w", encoding="utf-8") as fh:
        fh.write(f"{len(manifest)}/{len(src)} foods have bundled photos\n\n" + "\n".join(report) + "\n")

    # contact sheet: check every photo in one image
    if thumbs:
        cols, cw, ch = 8, 240, 214
        rows = (len(thumbs) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * cw, rows * ch), "white")
        d = ImageDraw.Draw(sheet)
        try:
            font = ImageFont.truetype("DejaVuSans.ttf", 15)
        except Exception:
            font = ImageFont.load_default()
        for i, (fid, name, th) in enumerate(thumbs):
            x, y = (i % cols) * cw, (i // cols) * ch
            sheet.paste(th, (x, y))
            d.text((x + 6, y + 186), f"{name[:26]}", fill="black", font=font)
        sheet.save(os.path.join(ROOT, "photo-check.jpg"), "JPEG", quality=80)
    print(f"Done: {len(manifest)}/{len(src)} photos bundled.")


if __name__ == "__main__":
    try:
        main()
    except Exception as e:  # never break the APK build
        print("Photo bundling stopped:", e)
    sys.exit(0)
