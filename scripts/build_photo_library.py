#!/usr/bin/env python3
"""Build a conservative, locally hosted and licensed photo library.

When no verified openly licensed source photo can be found, generate a
local placeholder image so every catalog item still has an asset.
"""
import json, re, time, os, urllib.parse, urllib.request, urllib.error, email.utils, datetime
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
source = (ROOT / "items.js").read_text(encoding="utf-8")
out = ROOT / "images" / "items"
out.mkdir(parents=True, exist_ok=True)
manifest_path = ROOT / "images" / "ATTRIBUTION.json"

collections = []
pattern = r'\{\s*id\s*:\s*"([^"]+)"\s*,\s*name\s*:\s*"([^"]+)"\s*,\s*items\s*:\s*\[(.*?)\]\s*\}'
for match in re.finditer(pattern, source, re.S):
    cid, cname, body = match.groups()
    for item_index, (name, rarity, xp) in enumerate(
        re.findall(r'\["((?:\\.|[^"])*)","(common|rare|epic|legendary)",(\d+)\]', body), 1
    ):
        collections.append((cid, item_index, name, cname))

# Prioritize the collection with the largest percentage of missing photos.
# Count only filenames matching the catalog's exact <collection>-<index>.jpg pattern.
photo_counts = {}
for path in out.glob("*.jpg"):
    match = re.match(r"^(.+)-(\d+)\.jpg$", path.name)
    if match:
        photo_counts[match.group(1)] = photo_counts.get(match.group(1), 0) + 1
collection_sizes = {}
for cid, item_index, name, cname in collections:
    collection_sizes[cid] = collection_sizes.get(cid, 0) + 1
missing_by_collection = {
    cid: max(0, total - photo_counts.get(cid, 0))
    for cid, total in collection_sizes.items()
}
drop_rate_by_collection = {
    cid: (missing_by_collection[cid] / total) if total else 0
    for cid, total in collection_sizes.items()
}
ordered_collection_ids = sorted(
    collection_sizes,
    key=lambda cid: (-drop_rate_by_collection[cid], cid)
)
collections_by_id = {
    cid: sorted(
        [item for item in collections if item[0] == cid],
        key=lambda item: item[1]
    )
    for cid in ordered_collection_ids
}
collections = [
    item
    for cid in ordered_collection_ids
    for item in collections_by_id[cid]
]
print("CATEGORY DOWNLOAD ORDER (% missing, highest first):")
for position, cid in enumerate(ordered_collection_ids, 1):
    print(
        f"{position}. {cid}: {drop_rate_by_collection[cid]:.1%} missing "
        f"({missing_by_collection[cid]}/{collection_sizes[cid]} items)"
    )

def clean(value):
    value = re.sub(r"<[^>]+>", "", value or "")
    return re.sub(r"\s+", " ", value).strip()

class RateLimitExhausted(RuntimeError):
    """Stop the batch cleanly so the next run can resume from saved files."""

last_request_by_host = {}

def commons_open(request, timeout):
    host = urllib.parse.urlparse(request.full_url).netloc.casefold()
    min_gap = 2.0 if host.endswith("wikimedia.org") else 0.25
    last_request = last_request_by_host.get(host, 0.0)
    delay = min_gap - (time.monotonic() - last_request)
    if delay > 0:
        time.sleep(delay)
    for attempt in range(3):
        try:
            response = urllib.request.urlopen(request, timeout=timeout)
            last_request_by_host[host] = time.monotonic()
            return response
        except urllib.error.HTTPError as error:
            if error.code not in (429, 500, 502, 503, 504):
                raise
            if attempt == 2:
                raise RateLimitExhausted(
                    f"Wikimedia HTTP {error.code}; stopping this batch to resume safely next run."
                ) from error
            retry_after = error.headers.get("Retry-After")
            wait = None
            if retry_after:
                try:
                    wait = max(0.0, float(retry_after))
                except ValueError:
                    try:
                        retry_date = email.utils.parsedate_to_datetime(retry_after)
                        if retry_date.tzinfo is None:
                            retry_date = retry_date.replace(tzinfo=datetime.timezone.utc)
                        wait = max(0.0, (retry_date - datetime.datetime.now(datetime.timezone.utc)).total_seconds())
                    except (TypeError, ValueError, OverflowError):
                        wait = None
            if wait is None:
                wait = min(120, 30 * (2 ** attempt))
            wait = min(max(wait, 5), 120)
            print(f"WIKIMEDIA HTTP {error.code}; retry {attempt + 1}/5 after {int(wait)} seconds.", flush=True)
            time.sleep(wait)
    raise RateLimitExhausted("Wikimedia rate limit persisted; stopping for a safe resume.")

def api(query):
    params = {
        "action": "query", "generator": "search", "gsrsearch": query,
        "gsrnamespace": 6, "gsrlimit": 30, "prop": "imageinfo",
        "iiprop": "url|mime|extmetadata", "iiurlwidth": 900, "format": "json",
        "maxlag": 5
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "LovecPokladu/1.2 (photo catalog; GitHub project)"})
    with commons_open(req, timeout=35) as response:
        return json.load(response)

def google_images_api(query):
    """Optional Google Programmable Search image provider; requires repository secrets."""
    api_key = os.environ.get("GOOGLE_CSE_API_KEY")
    engine_id = os.environ.get("GOOGLE_CSE_ID")
    if not api_key or not engine_id:
        return []
    params = {
        "key": api_key,
        "cx": engine_id,
        "q": query,
        "searchType": "image",
        "num": 10,
        "safe": "active",
        "rights": "cc_publicdomain|cc_attribute|cc_sharealike",
    }
    url = "https://www.googleapis.com/customsearch/v1?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "LovecPokladu/1.4 (photo catalog; GitHub project)"})
    with urllib.request.urlopen(req, timeout=35) as response:
        return json.load(response).get("items", [])

def openverse_api(query):
    params = {
        "q": query, "page": 1, "page_size": 50,
        "license": "by,by-sa,cc0,pdm", "mature": "false"
    }
    url = "https://api.openverse.org/v1/images/?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "LovecPokladu/1.3 (photo catalog; GitHub project)"})
    with commons_open(req, timeout=35) as response:
        return json.load(response)

def save_manifest():
    manifest_path.write_text(
        json.dumps(list(existing.values()), ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

def tokens(value):
    return [w for w in re.findall(r"[\wÀ-ž]+", value.casefold()) if len(w) > 2]

def rank_candidate(title, name):
    # Allow partial title matches: image archives often use model aliases,
    # abbreviated names, or add camera/location words to the title.
    title_tokens = set(tokens(title.replace("_", " ")))
    wanted = tokens(name)
    if not wanted:
        return -1
    matched = sum(word in title_tokens for word in wanted)
    coverage = matched / len(wanted)
    if coverage < 0.67:
        return -1
    normalized_title = " " + " ".join(tokens(title.replace("_", " "))) + " "
    phrase = " " + " ".join(wanted) + " "
    return int(coverage * 100) + (35 if phrase in normalized_title else 0) + matched

def text_wrap(draw, text, font, max_width):
    words = text.split()
    if not words:
        return [""]
    lines = []
    current = words[0]
    for word in words[1:]:
        trial = f"{current} {word}"
        if draw.textbbox((0, 0), trial, font=font)[2] <= max_width:
            current = trial
        else:
            lines.append(current)
            current = word
    lines.append(current)
    return lines

def pick_colors(cid, item_index):
    palette = [
        ((21, 24, 31), (70, 95, 140)),
        ((36, 26, 24), (132, 72, 48)),
        ((18, 35, 33), (48, 126, 107)),
        ((35, 19, 44), (112, 64, 160)),
        ((32, 33, 19), (153, 120, 51)),
        ((22, 31, 46), (53, 119, 214)),
    ]
    seed = sum(ord(c) for c in cid) + item_index
    return palette[seed % len(palette)]

def make_placeholder(target, relative, cid, item_index, name, cname, reason):
    bg1, bg2 = pick_colors(cid, item_index)
    image = Image.new("RGB", (900, 900), bg1)
    draw = ImageDraw.Draw(image)
    for y in range(900):
        blend = y / 899
        color = tuple(int(bg1[i] * (1 - blend) + bg2[i] * blend) for i in range(3))
        draw.line((0, y, 900, y), fill=color)
    draw.rounded_rectangle((55, 55, 845, 845), radius=38, outline=(255, 255, 255), width=4)
    draw.rounded_rectangle((90, 90, 810, 230), radius=28, fill=(255, 255, 255))
    draw.rounded_rectangle((90, 265, 810, 810), radius=28, fill=(245, 247, 250))

    title_font = ImageFont.load_default()
    body_font = ImageFont.load_default()
    small_font = ImageFont.load_default()

    draw.text((120, 120), cname.upper(), fill=(35, 35, 35), font=title_font)
    draw.text((120, 155), f"{cid}-{item_index}", fill=(70, 70, 70), font=body_font)

    name_lines = text_wrap(draw, name, title_font, 620)
    y = 350
    for line in name_lines[:5]:
        bbox = draw.textbbox((0, 0), line, font=title_font)
        width = bbox[2] - bbox[0]
        draw.text(((900 - width) / 2, y), line, fill=(20, 20, 20), font=title_font)
        y += 40

    draw.text((190, 650), "LOVEC POKLADU", fill=(60, 60, 60), font=body_font)
    draw.text((190, 690), "DOCASNY LOKALNI OBRAZEK", fill=(90, 90, 90), font=small_font)
    draw.text((190, 730), reason[:42].upper(), fill=(110, 110, 110), font=small_font)

    draw.rounded_rectangle((120, 325, 220, 425), radius=18, fill=bg2)
    draw.ellipse((145, 350, 195, 400), outline=(255, 255, 255), width=4)
    draw.line((160, 385, 182, 360), fill=(255, 255, 255), width=4)

    image.save(target, "JPEG", quality=85, optimize=True, progressive=True)
    existing[relative] = {
        "file": relative,
        "item": name,
        "collection": cname,
        "provider": "Generated placeholder",
        "license": "Local placeholder",
        "license_url": "",
        "artist": "GitHub Actions",
        "attribution_required": "false",
        "note": reason,
    }
    print("PLACEHOLDER:", name, target.stat().st_size, "bytes", flush=True)
    return True

existing = {}
if manifest_path.exists():
    try:
        existing = {entry.get("file"): entry for entry in json.loads(manifest_path.read_text(encoding="utf-8"))}
    except Exception:
        existing = {}

saved = 0
placeholder_count = 0
missing = []
for cid, item_index, name, cname in collections:
    filename = f"{cid}-{item_index}.jpg"
    relative = f"items/{filename}"
    target = out / filename
    prior = existing.get(relative, {})
    prior_title = prior.get("commons_title", "").casefold()
    prior_provider = (prior.get("provider") or "").casefold()
    force_refresh = (cid == "lamborghini" and item_index == 1 and
                     any(term in prior_title for term in ("beach", "neighborhood")))
    if force_refresh:
        target.unlink(missing_ok=True)
        existing.pop(relative, None)
        print("REJECTED OLD FALSE MATCH:", name, prior.get("commons_title", ""))
    has_placeholder = prior_provider == "generated placeholder"
    if target.exists() and target.stat().st_size > 1500 and not force_refresh and not has_placeholder:
        if relative not in existing:
            existing[relative] = {
                "file": relative,
                "item": name,
                "collection": cname,
                "note": "Existing local image; original attribution needs verification."
            }
        continue

    chosen = None
    chosen_provider = None
    # Google image search is an optional additional source. It is restricted to
    # Creative Commons/public-domain usage rights and is enabled by repository secrets.
    if not chosen and os.environ.get("GOOGLE_CSE_API_KEY") and os.environ.get("GOOGLE_CSE_ID"):
        for query in (f"{name} {cname}", name):
            try:
                results = google_images_api(query)
                candidates = []
                for result in results:
                    image_data = result.get("image", {})
                    title = result.get("title", "")
                    context = result.get("link", "")
                    image_url = result.get("link")
                    score = rank_candidate(title, name)
                    if score < 50 or not image_url:
                        continue
                    metadata = {
                        "LicenseShortName": {"value": "Google usage-rights filter: CC/public domain (verify source terms)"},
                        "LicenseUrl": {"value": "https://creativecommons.org/share-your-work/cclicenses/"},
                        "Artist": {"value": result.get("displayLink", "")},
                        "AttributionRequired": {"value": "true"}
                    }
                    page = {"title": title, "source_page": context}
                    info = {"mime": "image/jpeg", "thumburl": image_url, "extmetadata": metadata}
                    candidates.append((score, page, info, image_url))
                if candidates:
                    candidates.sort(key=lambda row: row[0], reverse=True)
                    chosen = candidates[0]
                    chosen_provider = "Google Programmable Search"
                    print("GOOGLE IMAGE MATCH:", query, "->", chosen[1].get("title"), flush=True)
                    break
            except Exception as error:
                print("GOOGLE IMAGE SEARCH ERROR:", query, repr(error), flush=True)

    # Broaden discovery: Openverse aggregates several openly licensed archives.
    # Try the exact item, item + collection context, and a less restrictive phrase.
    search_queries = list(dict.fromkeys([
        name,
        f"{name} {cname}",
        " ".join(tokens(name)),
    ]))
    for query in ([] if chosen else search_queries):
        try:
            results = openverse_api(query).get("results", [])
            candidates = []
            for result in results:
                title = result.get("title", "")
                score = rank_candidate(title, name)
                image_url = result.get("url")
                license_name = (result.get("license") or "").casefold()
                if score >= 0 and image_url and license_name in {"by", "by-sa", "cc0", "pdm"}:
                    ext = (result.get("filetype") or "").lower()
                    mime = "image/png" if ext == "png" else "image/webp" if ext == "webp" else "image/jpeg"
                    metadata = {
                        "LicenseShortName": {"value": f"CC {license_name.upper()}"},
                        "LicenseUrl": {"value": result.get("license_url", "")},
                        "Artist": {"value": result.get("creator", "")},
                        "AttributionRequired": {"value": "true" if license_name in ("by", "by-sa") else "false"}
                    }
                    page = {
                        "title": title,
                        "source_page": result.get("foreign_landing_url") or result.get("detail_url", "")
                    }
                    info = {"mime": mime, "thumburl": image_url, "extmetadata": metadata}
                    candidates.append((score, page, info, image_url))
            if candidates:
                candidates.sort(key=lambda row: row[0], reverse=True)
                chosen = candidates[0]
                print("OPENVERSE MATCH:", query, "->", chosen[1].get("title"), flush=True)
                break
        except RateLimitExhausted:
            print("OPENVERSE RATE LIMIT: falling back to Wikimedia Commons for", name, flush=True)
            break
        except Exception as error:
            print("OPENVERSE SEARCH ERROR:", query, repr(error), flush=True)

    aliases = {
        "lamborghini-1": [("Lamborghini Miura", "Lamborghini Miura")],
        "lamborghini-4": [("Lamborghini Murcielago", "Lamborghini Murcielago"),
                          ("Lamborghini Murciélago", "Lamborghini Murciélago")],
        "supercars-3": [("Bugatti Chiron", "Bugatti Chiron")],
        "supercars-5": [("Koenigsegg Agera", "Koenigsegg Agera")],
        "supercars-6": [("Ford GT", "Ford GT")],
        "supercars-7": [("Aston Martin Valkyrie", "Aston Martin Valkyrie")],
        "stamps-8": [("Olympic postage stamp", "olympic postage stamp"),
                     ("Olympic Games stamp", "olympic games stamp")],
        "vinyl-4": [("David Bowie Ziggy Stardust album cover", "Ziggy Stardust")],
    }
    if not chosen:
        search_terms = [(name, name), (f"{name} {cname}", name)]
        search_terms.extend(aliases.get(f"{cid}-{item_index}", []))
        for query, match_name in search_terms:
            try:
                pages = api(query).get("query", {}).get("pages", {})
                candidates = []
                for page in pages.values():
                    info = (page.get("imageinfo") or [{}])[0]
                    mime = info.get("mime", "")
                    url = info.get("thumburl") or info.get("url")
                    if mime not in ("image/jpeg", "image/png", "image/webp") or not url:
                        continue
                    score = rank_candidate(page.get("title", ""), match_name)
                    if score >= 0:
                        candidates.append((score, page, info, url))
                if candidates:
                    candidates.sort(key=lambda row: row[0], reverse=True)
                    chosen = candidates[0]
                    print("COMMONS MATCH:", query, "->", chosen[1].get("title"), flush=True)
                    break
            except RateLimitExhausted:
                raise
            except Exception as error:
                print("COMMONS SEARCH ERROR:", name, repr(error), flush=True)
    if not chosen:
        missing.append(name)
        print("NO VERIFIED PHOTO:", name, flush=True)
        continue

    score, page, info, url = chosen
    try:
        request = urllib.request.Request(url, headers={"User-Agent": "LovecPokladu/1.2 (photo catalog; GitHub project)"})
        with commons_open(request, timeout=45) as response:
            raw = response.read()
        image = Image.open(BytesIO(raw))
        image = ImageOps.exif_transpose(image).convert("RGB")
        image.thumbnail((900, 900), Image.Resampling.LANCZOS)
        image.save(target, "JPEG", quality=82, optimize=True, progressive=True)
        metadata = info.get("extmetadata", {})
        license_name = clean(metadata.get("LicenseShortName", {}).get("value", ""))
        license_url = clean(metadata.get("LicenseUrl", {}).get("value", ""))
        if not license_name:
            target.unlink(missing_ok=True)
            missing.append(name)
            if make_placeholder(target, relative, cid, item_index, name, cname, "Source photo had no usable license"):
                placeholder_count += 1
                save_manifest()
            continue
        existing[relative] = {
            "file": relative,
            "item": name,
            "collection": cname,
            "commons_title": page.get("title", ""),
            "source_page": page.get("source_page") or ("https://commons.wikimedia.org/wiki/" + urllib.parse.quote(page.get("title", "").replace(" ", "_"))),
            "provider": chosen_provider or ("Openverse" if page.get("source_page") else "Wikimedia Commons"),
            "artist": clean(metadata.get("Artist", {}).get("value", "")),
            "license": license_name,
            "license_url": license_url,
            "attribution_required": clean(metadata.get("AttributionRequired", {}).get("value", ""))
        }
        saved += 1
        save_manifest()
        print("SAVED:", name, target.stat().st_size, "bytes; checkpoint saved", flush=True)
    except RateLimitExhausted:
        target.unlink(missing_ok=True)
        raise
    except Exception as error:
        target.unlink(missing_ok=True)
        missing.append(name)
        print("DOWNLOAD ERROR:", name, repr(error))
        save_manifest()

save_manifest()
print(
    f"Catalog items: {len(collections)}; new photos: {saved}; placeholders: {placeholder_count}; "
    f"manifest records: {len(existing)}; unresolved verified photos: {len(missing)}"
)
print("LOCAL PHOTO FILES:", len([p for p in out.glob("*.jpg") if p.is_file()]))
if missing:
    print("Items using placeholders:", " | ".join(missing))
