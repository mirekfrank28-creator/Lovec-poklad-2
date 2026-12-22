#!/usr/bin/env python3
"""Build a local, licensed photo library for every Lovec pokladu catalog item."""
import json, os, re, time, urllib.parse, urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageOps

ROOT=Path(__file__).resolve().parents[1]
source=(ROOT/"items.js").read_text(encoding="utf-8")
out=ROOT/"images"/"items"
out.mkdir(parents=True,exist_ok=True)
# Parse catalog collection blocks and their [name, rarity, xp] entries.
collections=[]
for match in re.finditer(r'\{\s*id\s*:\s*"([^"]+)"\s*,\s*name\s*:\s*"([^"]+)"\s*,\s*items\s*:\s*\[(.*?)\]\s*\}',source,re.S):
    cid,cname,body=match.groups()
    for item_index,(name,rarity,xp) in enumerate(re.findall(r'\["((?:\\.|[^"])*)","(common|rare|epic|legendary)",(\d+)\]',body):
        name=bytes(name,"utf-8").decode("unicode_escape")
        collections.append((cid,name,cname))
manifest=[]
def api(query):
    params={"action":"query","generator":"search","gsrsearch":query,"gsrnamespace":6,"gsrlimit":18,
            "prop":"imageinfo","iiprop":"url|mime|extmetadata","iiurlwidth":900,"format":"json"}
    url="https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(params)
    req=urllib.request.Request(url,headers={"User-Agent":"LovecPokladu/1.0 (photo catalog; contact via GitHub repository)"})
    with urllib.request.urlopen(req,timeout=30) as r: return json.load(r)
def score(title,name):
    t=title.lower().replace("_"," ")
    words=[w for w in re.findall(r"[\wÀ-ž]+",name.lower()) if len(w)>2]
    return (5 if name.lower() in t else 0)+sum(1 for w in words if w in t)
for n,(cid,item_index,name,cname) in enumerate(collections,1):
    filename=cid+"-"+str(item_index)+".jpg"
    target=out/filename
    if target.exists() and target.stat().st_size>1500: continue
    queries=[f'"{name}"',name]
    chosen=None
    for query in queries:
        try:
            pages=api(query).get("query",{}).get("pages",{})
            candidates=[]
            for p in pages.values():
                info=(p.get("imageinfo") or [{}])[0]
                mime=info.get("mime","")
                url=info.get("thumburl") or info.get("url")
                if mime not in ("image/jpeg","image/png","image/webp") or not url: continue
                candidates.append((score(p.get("title",""),name),p,info,url))
            if candidates:
                candidates.sort(key=lambda x:x[0],reverse=True)
                # Avoid attaching a plainly unrelated image to a collectible.
                if candidates[0][0]>=1:
                    chosen=candidates[0]; break
        except Exception as e:
            print("Search failed",name,repr(e))
        time.sleep(.15)
    if not chosen:
        print("NO MATCH:",name); continue
    points,page,info,url=chosen
    try:
        req=urllib.request.Request(url,headers={"User-Agent":"LovecPokladu/1.0"})
        with urllib.request.urlopen(req,timeout=45) as r: raw=r.read()
        im=Image.open(BytesIO(raw)).convert("RGB")
        im.thumbnail((900,900),Image.Resampling.LANCZOS)
        im.save(target,"JPEG",quality=82,optimize=True,progressive=True)
        meta=info.get("extmetadata",{})
        def val(key): return re.sub("<[^>]+>","",meta.get(key,{}).get("value","")).strip()
        manifest.append({"file":"items/"+filename,"item":name,"collection":cname,
          "commons_title":page.get("title",""),"source_page":"https://commons.wikimedia.org/wiki/"+urllib.parse.quote(page.get("title","").replace(" ","_")),
          "artist":val("Artist"),"license":val("LicenseShortName"),"license_url":val("LicenseUrl"),
          "attribution_required":val("AttributionRequired")})
        print("SAVED",name,target.stat().st_size)
    except Exception as e:
        print("DOWNLOAD FAILED:",name,repr(e))
    time.sleep(.2)
(ROOT/"images").mkdir(exist_ok=True)
(ROOT/"images"/"ATTRIBUTION.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding="utf-8")
print(f"Downloaded {len(manifest)} photos; catalog has {len(collections)} items.")
