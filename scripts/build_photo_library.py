#!/usr/bin/env python3
"""Build a locally hosted photo library from openly licensed sources.
Missing photos are reported for manual review; no fake placeholders are created.
"""
import json, re, time, urllib.parse, urllib.request, urllib.error, email.utils, datetime, subprocess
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

class ItemTimeout(RuntimeError):
    """Skip one item when its five-minute search budget expires."""

class ProviderDisabled(RuntimeError):
    """A provider returned HTTP 429 and is skipped for the rest of this run."""

ITEM_TIMEOUT_SECONDS = 300
current_item_deadline = None

def check_item_deadline():
    if current_item_deadline is not None and time.monotonic() >= current_item_deadline:
        raise ItemTimeout("five-minute item search limit reached")

last_request_by_host = {}
disabled_hosts = set()
openverse_disabled = False

def commons_open(request, timeout):
    check_item_deadline()
    host = urllib.parse.urlparse(request.full_url).netloc.casefold()
    if host in disabled_hosts:
        raise ProviderDisabled(f"{host} disabled after an earlier HTTP 429")
    if host.endswith("wikimedia.org"):
        min_gap = 12.0       # 5 requests/minute, well below the compliant 200/min ceiling
    elif host == "www.loc.gov":
        min_gap = 5.0        # 12 requests/minute, below LoC's 20/minute limit
    elif host == "api.openverse.org":
        min_gap = 10.0       # conservative anonymous use; inspect rate-limit headers
    else:
        min_gap = 3.0        # The Met permits up to 80 requests/second
    last_request = last_request_by_host.get(host, 0.0)
    delay = min_gap - (time.monotonic() - last_request)
    if delay > 0:
        if current_item_deadline is not None:
            remaining = current_item_deadline - time.monotonic()
            if delay >= remaining:
                time.sleep(max(0, remaining))
                check_item_deadline()
        time.sleep(delay)
    for attempt in range(4):
        check_item_deadline()
        try:
            remaining = current_item_deadline - time.monotonic() if current_item_deadline is not None else timeout
            response = urllib.request.urlopen(request, timeout=max(1, min(timeout, remaining)))
            last_request_by_host[host] = time.monotonic()
            check_item_deadline()
            return response
        except urllib.error.HTTPError as error:
            if error.code == 429:
                disabled_hosts.add(host)
                print(f"HTTP 429 from {host}: disabling this provider for the rest of the run; respecting Retry-After without retrying.", flush=True)
                raise ProviderDisabled(f"{host} returned HTTP 429") from error
            if error.code not in (500, 502, 503, 504):
                raise
            if attempt == 3:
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
                wait = min(300, 30 * (2 ** attempt))
            wait = max(wait, 5)  # never retry earlier than Retry-After requests
            print(f"API HTTP {error.code}; retry {attempt + 1}/4 after {int(wait)} seconds.", flush=True)
            if current_item_deadline is not None:
                remaining = current_item_deadline - time.monotonic()
                if wait >= remaining:
                    time.sleep(max(0, remaining))
                    check_item_deadline()
            time.sleep(wait)
            check_item_deadline()
    raise RateLimitExhausted("Wikimedia rate limit persisted; stopping for a safe resume.")

def api(query):
    params = {
        "action": "query", "generator": "search", "gsrsearch": query,
        "gsrnamespace": 6, "gsrlimit": 30, "prop": "imageinfo",
        "iiprop": "url|mime|extmetadata", "iiurlwidth": 900, "format": "json",
        "maxlag": 5
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "LovecPokladuBot/1.1 (https://github.com/mirekfrank28-creator/Lovec-poklad-2)"})
    with commons_open(req, timeout=35) as response:
        return json.load(response)

def openverse_api(query):
    params = {
        "q": query, "page": 1, "page_size": 20,
        "license": "by,by-sa,cc0,pdm", "mature": "false"
    }
    url = "https://api.openverse.org/v1/images/?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "LovecPokladuBot/1.1 (https://github.com/mirekfrank28-creator/Lovec-poklad-2)"})
    with commons_open(req, timeout=35) as response:
        return json.load(response)

def loc_search(query):
    params = {"q": query, "fo": "json", "c": 20}
    url = "https://www.loc.gov/photos/?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "LovecPokladuBot/1.1 (https://github.com/mirekfrank28-creator/Lovec-poklad-2)"})
    with commons_open(req, timeout=35) as response:
        return json.load(response).get("results", [])

def met_search(query):
    params = {"q": query, "hasImages": "true", "isPublicDomain": "true", "offset": 0, "limit": 20}
    url = "https://collectionapi.metmuseum.org/public/collection/v1.1/search?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "LovecPokladuBot/1.1 (https://github.com/mirekfrank28-creator/Lovec-poklad-2)"})
    with commons_open(req, timeout=35) as response:
        ids = json.load(response).get("objectIDs") or []
    results = []
    for object_id in ids[:8]:
        detail_url = f"https://collectionapi.metmuseum.org/public/collection/v1/objects/{object_id}"
        detail_req = urllib.request.Request(detail_url, headers={"User-Agent": "LovecPokladuBot/1.1 (https://github.com/mirekfrank28-creator/Lovec-poklad-2)"})
        with commons_open(detail_req, timeout=35) as response:
            obj = json.load(response)
        if obj.get("isPublicDomain") and obj.get("primaryImage"):
            results.append(obj)
    return results

def gbif_search(query):
    params = {"q": query, "mediaType": "StillImage", "limit": 25}
    url = "https://api.gbif.org/v1/occurrence/search?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "LovecPokladuBot/1.1"})
    with commons_open(req, timeout=35) as response:
        records = json.load(response).get("results", [])
    found = []
    for record in records:
        for media in record.get("media", []) or []:
            image_url = media.get("identifier")
            license_url = str(media.get("license") or record.get("license") or "")
            license_lower = license_url.casefold()
            if "publicdomain/zero" in license_lower or license_lower == "cc0":
                license_key = "cc0"
            elif "/licenses/by-sa/" in license_lower or license_lower.endswith("/by-sa"):
                license_key = "by-sa"
            elif "/licenses/by/" in license_lower or license_lower.endswith("/by"):
                license_key = "by"
            else:
                license_key = ""
            if image_url and license_key in {"cc0", "by", "by-sa"}:
                found.append({"title": media.get("title") or record.get("scientificName") or query,
                              "image": image_url, "source_page": record.get("references") or record.get("occurrenceID") or "",
                              "license": license_key, "license_url": license_url, "artist": media.get("creator") or ""})
    return found

def inaturalist_search(query):
    params = {"q": query, "photos": "true", "per_page": 30, "order": "desc", "order_by": "quality"}
    url = "https://api.inaturalist.org/v1/observations?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "LovecPokladuBot/1.1"})
    with commons_open(req, timeout=35) as response:
        records = json.load(response).get("results", [])
    found = []
    for record in records:
        taxon = record.get("taxon") or {}
        title = taxon.get("preferred_common_name") or taxon.get("name") or query
        for photo in record.get("photos", []) or []:
            license_key = str(photo.get("license_code") or "").casefold()
            if license_key in {"cc0", "cc-by", "cc-by-sa"}:
                image_url = photo.get("url") or ""
                image_url = re.sub(r"/(square|small|thumb|medium)\\.", "/large.", image_url)
                found.append({"title": title, "image": image_url, "source_page": record.get("uri") or "",
                              "license": license_key,
                              "license_url": ("https://creativecommons.org/publicdomain/zero/1.0/" if license_key == "cc0" else "https://creativecommons.org/licenses/" + license_key.replace("cc-", "") + "/4.0/"),
                              "artist": photo.get("attribution") or ""})
    return found

def save_manifest():
    manifest_path.write_text(
        json.dumps(list(existing.values()), ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

def publish_checkpoint():
    """Publish each successful photo and its attribution immediately."""
    subprocess.run(["git", "config", "user.name", "github-actions[bot]"], cwd=ROOT, check=True)
    subprocess.run(["git", "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"], cwd=ROOT, check=True)
    subprocess.run(["git", "add", "images/"], cwd=ROOT, check=True)
    changed = subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=ROOT)
    if changed.returncode == 0:
        return
    subprocess.run(["git", "commit", "-m", "Checkpoint catalog photo"], cwd=ROOT, check=True)
    for attempt in range(5):
        subprocess.run(["git", "fetch", "origin", "main"], cwd=ROOT, check=True)
        rebase = subprocess.run(["git", "rebase", "origin/main"], cwd=ROOT)
        if rebase.returncode != 0:
            subprocess.run(["git", "rebase", "--abort"], cwd=ROOT)
            if attempt == 4:
                raise RuntimeError("Could not rebase photo checkpoint after 5 attempts")
            time.sleep(2 * (attempt + 1))
            continue
        pushed = subprocess.run(["git", "push", "origin", "HEAD:main"], cwd=ROOT)
        if pushed.returncode == 0:
            print("GITHUB CHECKPOINT: photo and attribution published.", flush=True)
            return
        subprocess.run(["git", "rebase", "--abort"], cwd=ROOT)
        if attempt == 4:
            raise RuntimeError("Could not publish photo checkpoint after 5 attempts")
        time.sleep(2 * (attempt + 1))

def tokens(value):
    return [w for w in re.findall(r"[\wÀ-ž]+", value.casefold()) if len(w) > 2 or w.isdigit() or w in {"kč", "km", "gb", "mb", "tv", "pc"}]

SEARCH_ALIASES = {
    # English-first search terms. Czech display names in items.js remain unchanged.
    "birds-1": ["great tit", "great tit bird Parus major"],
    "birds-2": ["common blackbird", "Eurasian blackbird Turdus merula"],
    "birds-3": ["white stork", "Ciconia ciconia"],
    "birds-4": ["common kingfisher", "Eurasian kingfisher Alcedo atthis"],
    "birds-5": ["peregrine falcon", "Falco peregrinus"],
    "birds-6": ["white-tailed eagle", "Haliaeetus albicilla"],
    "birds-7": ["Eurasian eagle-owl", "Bubo bubo"],
    "birds-8": ["greater flamingo", "Phoenicopterus roseus"],
    "birds-9": ["Andean condor", "Vultur gryphus"],
    "birds-10": ["wandering albatross", "Diomedea exulans"],
    "classic-cars-1": ["Volkswagen Beetle", "VW Type 1", "Volkswagen Käfer"],
    "classic-cars-2": ["Citroen 2CV", "Citroen deux chevaux"],
    "classic-cars-3": ["classic Mini Cooper 1960s"],
    "classic-cars-4": ["Skoda 1000 MB", "Škoda 1000 MB classic car"],
    "classic-cars-5": ["Tatra 603 classic car"],
    "classic-cars-6": ["Jaguar E-Type"],
    "classic-cars-7": ["Mercedes-Benz 300 SL Gullwing"],
    "classic-cars-8": ["1967 Ford Mustang"],
    "classic-cars-9": ["Chevrolet Corvette C2"],
    "classic-cars-10": ["BMW 2002 Turbo"],
    "coins-1": ["Czech 1 koruna coin", "Czech one-koruna coin"],
    "coins-2": ["Czech 2 koruna coin", "Czech two-koruna coin"],
    "coins-3": ["Czech 5 koruna coin", "Czech five-koruna coin", "Czech Republic 5 koruna coin"],
    "coins-4": ["Czechoslovak 1 koruna coin", "Czechoslovakia 1 koruna coin"],
    "coins-5": ["Austro-Hungarian krone coin"],
    "coins-6": ["American Morgan silver dollar coin"],
    "coins-7": ["British gold sovereign coin"],
    "coins-8": ["ancient Roman denarius coin"],
    "coins-9": ["Maria Theresa thaler coin"],
    "coins-10": ["South African Krugerrand gold coin"],
    "stamps-1": ["Czechoslovakia Hradcany 1918 postage stamp"],
    "stamps-4": ["Czech postage stamp with president"],
    "stamps-5": ["Austria-Hungary imperial postage stamp"],
    "stamps-6": ["United Nations postage stamp"],
    "stamps-7": ["steam locomotive postage stamp"],
    "stamps-8": ["Olympic Games postage stamp"],
    "stamps-9": ["butterfly postage stamp"],
    "stamps-10": ["Czech landmark postage stamp"],
    "mammals-1": ["European hedgehog"],
    "mammals-2": ["red fox"],
    "mammals-3": ["Eurasian otter"],
    "mammals-4": ["Eurasian lynx"],
    "mammals-5": ["gray wolf"],
    "mammals-6": ["brown bear"],
    "birds-1": ["great tit bird"],
    "birds-2": ["common blackbird"],
    "birds-3": ["white stork"],
    "dogs-1": ["Bohemian Wirehaired Pointing Griffon Czech Fousek"],
    "dogs-2": ["Cesky Terrier Czech Terrier"],
    "cats-1": ["British Shorthair cat"],
    "cats-2": ["Maine Coon cat"],
    "cats-4": ["Siamese cat"],
    "trains-1": ["Czech steam locomotive class 434.2"],
    "trains-2": ["Czech locomotive class 475.1 Slechtična"],
    "trains-3": ["Czech locomotive class 498.0 Albatros"],
    "trains-6": ["Czech Railways class 680 Pendolino"],
    "trains-7": ["Czech electric locomotive class 363"],
    "ships-8": ["Czech sailing ship La Grace"],
    "instruments-1": ["Stradivarius violin"],
    "instruments-4": ["Steinway concert grand piano"],
    "instruments-5": ["Czech violin"],
    "instruments-6": ["Yamaha saxophone"],
    "technology-8": ["Rubik's Cube"],
    "technology-10": ["first Apple iPhone"],
    "technology-12": ["LEGO astronaut minifigure"],
    "actors-11": ["Jiří Menzel portrait"],
};
def best_score(title, name, aliases=None):
    aliases = aliases or []
    return max([rank_candidate(title, name)] + [rank_candidate(title, alias) for alias in aliases])

def rank_candidate(title, name):
    # Deliberately permissive: accept a single meaningful word match so that
    # alternate model names and loosely titled archive photos can be reviewed
    # manually later. Exact/full matches still rank highest.
    title_tokens = set(tokens((title or "").replace("_", " ")))
    wanted = tokens(name)
    if not wanted:
        return -1
    matched = sum(word in title_tokens for word in wanted)
    if matched == 0:
        return -1
    # Numbers and short model/currency tokens are identity-critical. Never
    # accept a candidate that drops them (e.g. 2 Kč matching 1,000,000,000 Kč).
    critical = [word for word in wanted if word.isdigit() or word in {"kč", "km", "gb", "mb"}]
    if any(word not in title_tokens for word in critical):
        return -1
    coverage = matched / len(wanted)
    if len(wanted) > 1 and coverage < 0.67:
        return -1
    normalized_title = " " + " ".join(tokens((title or "").replace("_", " "))) + " "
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

existing = {}
if manifest_path.exists():
    try:
        existing = {entry.get("file"): entry for entry in json.loads(manifest_path.read_text(encoding="utf-8"))}
    except Exception:
        existing = {}

saved = 0
missing = []
for cid, item_index, name, cname in collections:
    current_item_deadline = time.monotonic() + ITEM_TIMEOUT_SECONDS
    try:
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
        # Broaden discovery: Openverse aggregates several openly licensed archives.
        # Try the exact item, item + collection context, and a less restrictive phrase.
        english_aliases = SEARCH_ALIASES.get(f"{cid}-{item_index}", [])
        search_queries = list(dict.fromkeys([
            *english_aliases,
            name,
            f"{name} {cname}",
            *[f"{alias} photo" for alias in english_aliases],
            f"{name} photo",
            f"{name} image",
            " ".join(tokens(name)),
        ]))
        for query in ([] if chosen or openverse_disabled else search_queries):
            try:
                results = openverse_api(query).get("results", [])
                candidates = []
                for result in results:
                    title = result.get("title", "")
                    searchable_text = " ".join([title, result.get("description", "") or "", " ".join(str(tag.get("name", "")) for tag in (result.get("tags") or []) if isinstance(tag, dict))])
                    score = best_score(searchable_text, name, english_aliases)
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
                    chosen_provider = "Openverse"
                    print("OPENVERSE MATCH:", query, "->", chosen[1].get("title"), flush=True)
                    break
            except urllib.error.HTTPError as error:
                if error.code in (401, 403):
                    openverse_disabled = True
                    print(f"OPENVERSE HTTP {error.code}: disabling Openverse for this run; using Wikimedia Commons.", flush=True)
                    break
                if error.code == 429:
                    print("OPENVERSE HTTP 429: skipping Openverse for this item.", flush=True)
                    break
                print("OPENVERSE SEARCH ERROR:", query, repr(error), flush=True)
            except ProviderDisabled:
                openverse_disabled = True
                print("OPENVERSE DISABLED FOR THIS RUN.", flush=True)
                break
            except RateLimitExhausted:
                print("OPENVERSE RATE LIMIT: skipping Openverse for this item.", flush=True)
                break
            except Exception as error:
                print("OPENVERSE SEARCH ERROR:", query, repr(error), flush=True)

        # Wildlife-specific open archives are particularly useful for mammals and birds.
        if not chosen and cid in {"mammals", "birds", "cats", "dogs"}:
            for provider_name, search_fn in (("iNaturalist", inaturalist_search), ("GBIF", gbif_search)):
                try:
                    records = []
                    for query in (*english_aliases, name):
                        records = search_fn(query)
                        if records:
                            break
                    candidates = []
                    for record in records:
                        title = record.get("title", "")
                        score = best_score(title, name, english_aliases)
                        if score >= 1:
                            license_key = record["license"]
                            license_label = {"cc0": "CC0", "by": "CC BY", "cc-by": "CC BY", "by-sa": "CC BY-SA", "cc-by-sa": "CC BY-SA"}[license_key]
                            page = {"title": title, "source_page": record.get("source_page", "")}
                            metadata = {"LicenseShortName": {"value": license_label},
                                        "LicenseUrl": {"value": record.get("license_url", "")},
                                        "Artist": {"value": record.get("artist", "")},
                                        "AttributionRequired": {"value": "false" if license_key == "cc0" else "true"}
                                       }
                            info = {"mime": "image/jpeg", "extmetadata": metadata}
                            candidates.append((score, page, info, record["image"]))
                    if candidates:
                        candidates.sort(key=lambda row: row[0], reverse=True)
                        chosen = candidates[0]
                        chosen_provider = provider_name
                        print(provider_name.upper() + " MATCH:", name, "->", chosen[1].get("title"), flush=True)
                        break
                except ProviderDisabled:
                    print(provider_name.upper() + " DISABLED FOR THIS RUN.", flush=True)
                except Exception as error:
                    print(provider_name.upper() + " SEARCH ERROR:", name, repr(error), flush=True)

        # Additional public archives with no registration or API key:
        # Library of Congress (public catalog endpoint) and The Met Open Access.
        if not chosen:
            for query in (*english_aliases, name, f"{name} {cname}"):
                try:
                    records = loc_search(query)
                    candidates = []
                    for record in records:
                        title = record.get("title", "")
                        image_url = record.get("image") or record.get("image_url")
                        if not image_url:
                            resources = record.get("resources") or []
                            if resources:
                                image_url = resources[0].get("image")
                        score = best_score(title, name, english_aliases)
                        if score >= 1 and image_url:
                            rights = str(record.get("rights", "") or record.get("description", ""))
                            page = {"title": title, "source_page": record.get("id", "")}
                            metadata = {
                                "LicenseShortName": {"value": "Library of Congress – rights review required"},
                                "LicenseUrl": {"value": record.get("id", "")},
                                "Artist": {"value": record.get("contributor", "")},
                                "AttributionRequired": {"value": "unknown"}
                            }
                            info = {"mime": "image/jpeg", "extmetadata": metadata}
                            candidates.append((score, page, info, image_url))
                    if candidates:
                        candidates.sort(key=lambda row: row[0], reverse=True)
                        chosen = candidates[0]
                        chosen_provider = "Library of Congress"
                        print("LOC MATCH:", query, "->", chosen[1].get("title"), flush=True)
                        break
                except ProviderDisabled:
                    print("LIBRARY OF CONGRESS DISABLED FOR THIS RUN.", flush=True)
                    break
                except Exception as error:
                    print("LOC SEARCH ERROR:", query, repr(error), flush=True)

        if not chosen:
            for query in (*english_aliases, name, f"{name} {cname}"):
                try:
                    records = met_search(query)
                    candidates = []
                    for obj in records:
                        title = obj.get("title", "")
                        score = best_score(title, name, english_aliases)
                        if score >= 1:
                            page = {"title": title, "source_page": obj.get("objectURL", "")}
                            metadata = {
                                "LicenseShortName": {"value": "CC0 – The Met Open Access public domain"},
                                "LicenseUrl": {"value": "https://creativecommons.org/publicdomain/zero/1.0/"},
                                "Artist": {"value": obj.get("artistDisplay", "")},
                                "AttributionRequired": {"value": "false"}
                            }
                            info = {"mime": "image/jpeg", "extmetadata": metadata}
                            candidates.append((score, page, info, obj["primaryImage"]))
                    if candidates:
                        candidates.sort(key=lambda row: row[0], reverse=True)
                        chosen = candidates[0]
                        chosen_provider = "The Metropolitan Museum of Art"
                        print("MET MATCH:", query, "->", chosen[1].get("title"), flush=True)
                        break
                except ProviderDisabled:
                    print("THE MET DISABLED FOR THIS RUN.", flush=True)
                    break
                except Exception as error:
                    print("MET SEARCH ERROR:", query, repr(error), flush=True)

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
            search_terms = [*((alias, alias) for alias in english_aliases), (name, name), (f"{name} {cname}", name)]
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
                        if score >= 1:
                            candidates.append((score, page, info, url))
                    if candidates:
                        candidates.sort(key=lambda row: row[0], reverse=True)
                        chosen = candidates[0]
                        print("COMMONS MATCH:", query, "->", chosen[1].get("title"), flush=True)
                        break
                except ProviderDisabled:
                    print("WIKIMEDIA COMMONS DISABLED FOR THIS RUN; continuing without it.", flush=True)
                    break
                except RateLimitExhausted:
                    raise
                except urllib.error.HTTPError as error:
                    if error.code == 429:
                        raise RateLimitExhausted("Wikimedia rate limited this batch; stopping cleanly for a later resume.") from error
                    print("COMMONS SEARCH ERROR:", name, repr(error), flush=True)
                except Exception as error:
                    print("COMMONS SEARCH ERROR:", name, repr(error), flush=True)
        if not chosen:
            missing.append(name)
            print("NO VERIFIED PHOTO:", name, flush=True)
            continue

        score, page, info, url = chosen
        try:
            request = urllib.request.Request(url, headers={"User-Agent": "LovecPokladuBot/1.1 (https://github.com/mirekfrank28-creator/Lovec-poklad-2)"})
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
                print("REJECTED: source photo has no usable license:", name, flush=True)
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
            publish_checkpoint()
            print("SAVED AND PUBLISHED:", name, target.stat().st_size, "bytes; GitHub checkpoint complete", flush=True)
        except ProviderDisabled as error:
            target.unlink(missing_ok=True)
            missing.append(name)
            print("DOWNLOAD PROVIDER DISABLED:", name, str(error), flush=True)
            save_manifest()
        except RateLimitExhausted:
            target.unlink(missing_ok=True)
            raise
        except Exception as error:
            target.unlink(missing_ok=True)
            if (isinstance(error, urllib.error.HTTPError)
                    and error.code == 403
                    and chosen_provider == "Openverse"):
                # Openverse found a candidate but its file host denied the download.
                # Disable Openverse for this run and retry this item through other archives.
                openverse_disabled = True
                current_position = collections.index((cid, item_index, name, cname))
                collections.insert(current_position + 1, (cid, item_index, name, cname))
                print("OPENVERSE DOWNLOAD HTTP 403: disabling Openverse for this run; retrying " + name + " through other public archives.", flush=True)
            else:
                missing.append(name)
                print("DOWNLOAD ERROR:", name, repr(error), flush=True)
            save_manifest()

    except ItemTimeout as error:
        missing.append(name)
        print(f"SKIPPED ITEM AFTER 5 MINUTES: {name} ({error})", flush=True)
        save_manifest()
        continue
save_manifest()
print(
    f"Catalog items: {len(collections)}; new photos: {saved}; "
    f"manifest records: {len(existing)}; missing photos: {len(missing)}"
)
print("LOCAL PHOTO FILES:", len([p for p in out.glob("*.jpg") if p.is_file()]))
if missing:
    print("Items still missing photos (no placeholder created):", " | ".join(missing))
