#!/usr/bin/env python3
"""Refresh public supplemental search data from the current checked-out site repositories.

Run from Colorado: python3 scripts/rebuild-network-search.py --repos-root /path/to/sibling/repositories
The Colorado directory itself is fetched live by search; this file provides the other sites
and any Colorado sitemap pages that are not represented in directory.json.
Only public sitemap URLs and explicit single-page homepages are included.
"""
import argparse
import html
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, urljoin, unquote
import xml.etree.ElementTree as ET

SITES = [
    ("Colorado", "https://lovingcolorado.org/", "Loving Colorado"),
    ("LovingLongmont", "https://lovinglongmont.com/", "Loving Longmont"),
    ("website", "https://mktvisibility.com/", "MKT Visibility"),
    ("OpenTheoryCove", "https://opentheorycove.com/", "Open Theory Cove"),
    ("MKTColoradoPortfolio", "https://mktcolorado.com/", "MKT Colorado"),
    ("BoulderCountyPhotography", "https://bouldercountyphotography.com/", "Boulder County Photography"),
    ("TheTravelingCameras", "https://thetravelingcameras.com/", "The Traveling Cameras"),
]
PRIVATE = re.compile(r"/(?:archives?|drafts?|previews?|upgrades?|upgrade-previews|private|admin|downloads?)/", re.I)
UTILITY = re.compile(r"/(?:search|thank-you|form-confirmation|analytics-preferences|404)\.html$", re.I)

def clean(s):
    return " ".join(html.unescape(s or "").split())

def canonical(u, base):
    u = urljoin(base, u)
    p = urlsplit(u)
    path = p.path.removesuffix("index.html") if p.path.endswith("/index.html") else p.path
    return p.scheme + "://" + p.netloc + path

class PageMeta(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = ""
        self.in_title = False
        self.meta = {}
        self.refresh = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "title":
            self.in_title = True
        elif tag == "meta":
            name = (attrs.get("name") or attrs.get("property") or "").lower()
            self.meta[name] = attrs.get("content", "")
            self.refresh |= (attrs.get("http-equiv") or "").lower() == "refresh"

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data

def build(root):
    co = root / "Colorado"
    directory = json.loads((co / "directory.json").read_text(encoding="utf-8"))
    covered = {canonical(r[0], SITES[0][1]) for r in directory}
    rows, seen = [], set()
    counts = {}
    for repo, base, site in SITES:
        local = root / repo
        if not local.is_dir():
            raise FileNotFoundError(local)
        sitemap = local / "sitemap.xml"
        if sitemap.exists():
            urls = [x.text for x in ET.parse(sitemap).iter() if x.tag.split("}")[-1] == "loc" and x.text]
        elif repo in ("BoulderCountyPhotography", "TheTravelingCameras"):
            urls = [base]
        else:
            raise FileNotFoundError(sitemap)
        for raw in urls:
            url = canonical(raw, base)
            if not url.startswith(base) or PRIVATE.search(url) or UTILITY.search(url) or url in seen:
                continue
            if repo == "Colorado" and url in covered:
                continue
            rel = unquote(urlsplit(url).path.lstrip("/"))
            file = local / (rel + "index.html" if not rel or rel.endswith("/") else rel)
            if not file.is_file() or not file.resolve().is_relative_to(local.resolve()):
                continue
            source = file.read_text(encoding="utf-8", errors="replace")
            head = re.split(r"</head\s*>", source, maxsplit=1, flags=re.I)[0]
            m = PageMeta()
            m.feed(head)
            if m.refresh or "noindex" in m.meta.get("robots", "").lower():
                continue
            title = clean(m.title or m.meta.get("og:title"))
            if not title:
                continue
            title = re.sub(r"\s*[|·–—]\s*(?:Loving Colorado|Loving Longmont|Loving Denver|Loving Estes Park|MKT Visibility|Open Theory Cove)$", "", title, flags=re.I)
            desc = clean(m.meta.get("description") or m.meta.get("og:description"))
            brand = "Loving Denver" if repo == "Colorado" and "/denver/" in url else "Loving Estes Park" if repo == "Colorado" and "/estes-park/" in url else site
            rows.append([url, title, desc, brand, "", ""])
            seen.add(url)
            counts[brand] = counts.get(brand, 0) + 1
    return rows, counts

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--repos-root", type=Path, required=True)
    parser.add_argument("--output", type=Path, default=Path("assets/network-search-index.json"))
    args = parser.parse_args()
    rows, counts = build(args.repos_root)
    assert any(row[1] == "Longmont Public Media" for row in rows), "LPM missing from public index"
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print("Public supplemental pages:", len(rows), counts)
