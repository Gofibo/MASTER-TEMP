#!/usr/bin/env python3
"""Crawl public documentation pages from docs.cnvcdp.com into raw Markdown."""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse, urldefrag
from urllib.request import Request, urlopen
import re

BASE = "https://docs.cnvcdp.com/"
ROOT = Path(__file__).resolve().parents[1]


class PageParser(HTMLParser):
    """Small dependency-free HTML to Markdown extractor for docs pages."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_main = False
        self.main_depth = 0
        self.skip_depth = 0
        self.parts: list[str] = []
        self.links: list[str] = []
        self.current_link = ""
        self.current_link_start = 0
        self.in_link = False
        self.in_code = False
        self.in_pre = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        classes = a.get("class", "").lower()
        if not self.in_main and tag == "div" and "vp-doc" in classes:
            self.in_main = True
            self.main_depth = 1
            return
        if self.in_main and tag in ("nav", "script", "style", "svg", "button"):
            self.skip_depth += 1
        elif self.in_main and self.skip_depth == 0:
            if tag == "div":
                self.main_depth += 1
            if tag == "a" and a.get("href"):
                self.current_link = a["href"]
                self.current_link_start = len(self.parts)
                self.in_link = True
                self.links.append(self.current_link)
            if tag in ("h1", "h2", "h3", "h4"):
                self.parts.append("\n" + "#" * int(tag[1]) + " ")
            elif tag in ("p", "div", "section", "tr", "blockquote"):
                self.parts.append("\n")
            elif tag == "br":
                self.parts.append("\n")
            elif tag == "li":
                self.parts.append("\n- ")
            elif tag == "pre":
                self.parts.append("\n```\n")
                self.in_pre = True
            elif tag == "code":
                self.parts.append("`")
                self.in_code = True
            elif tag == "img" and a.get("alt"):
                self.parts.append("[Image: " + a["alt"] + "]")

    def handle_endtag(self, tag):
        if not self.in_main:
            return
        if self.skip_depth:
            if tag in ("nav", "script", "style", "svg", "button"):
                self.skip_depth -= 1
            return
        if tag == "a":
            self.in_link = False
        elif tag == "code" and self.in_code:
            self.parts.append("`")
            self.in_code = False
        elif tag == "pre" and self.in_pre:
            self.parts.append("\n```\n")
            self.in_pre = False
        elif tag in ("p", "div", "section", "h1", "h2", "h3", "h4", "li", "tr", "blockquote"):
            self.parts.append("\n")
        elif tag == "div":
            self.main_depth -= 1
            if self.main_depth <= 0:
                self.in_main = False

    def handle_data(self, data):
        if self.in_main and self.skip_depth == 0:
            self.parts.append(data)


def slug_for(url: str) -> str:
    path = urlparse(url).path.strip("/")
    return re.sub(r"[^\w.-]+", "-", path, flags=re.UNICODE) or "index"


def category(url: str) -> str:
    p = urlparse(url).path.lower()
    if any(x in p for x in ("api", "developer", "token")):
        return "api"
    if any(x in p for x in ("use-case", "vi-du", "mau", "kich-ban", "case")):
        return "case-studies"
    if any(x in p for x in ("bat-dau", "lo-trinh", "huong-dan", "training")):
        return "training"
    return "documentation"


def clean_markdown(text: str) -> str:
    text = re.sub(r"[ \t]+\n", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def fetch(url: str) -> str:
    req = Request(url, headers={"User-Agent": "CNV-Knowledge-Crawler/1.0 (documentation archiving)"})
    with urlopen(req, timeout=30) as response:
        return response.read().decode("utf-8", "replace")


def crawl(start: str = BASE, limit: int = 1000) -> list[dict[str, str]]:
    host = urlparse(start).netloc
    queue, seen, records = [start], set(), []
    fetched_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
    while queue and len(seen) < limit:
        url = urldefrag(queue.pop(0))[0]
        if url in seen:
            continue
        seen.add(url)
        try:
            html = fetch(url)
        except Exception as exc:
            records.append({"url": url, "status": f"error: {exc}"})
            continue
        parser = PageParser()
        parser.feed(html)
        for href in parser.links:
            absolute = urldefrag(urljoin(url, href))[0]
            parsed = urlparse(absolute)
            if parsed.scheme in ("http", "https") and parsed.netloc == host and not re.search(r"\.(?:png|jpe?g|gif|svg|css|js|pdf|zip)(?:$|\?)", parsed.path, re.I):
                if absolute not in seen and absolute not in queue:
                    queue.append(absolute)
        title_match = re.search(r"<title[^>]*>(.*?)</title>", html, re.I | re.S)
        title = re.sub(r"\s+", " ", title_match.group(1)).strip() if title_match else slug_for(url)
        body = clean_markdown("".join(parser.parts))
        if not body:
            records.append({"url": url, "status": "empty"})
            continue
        output = ROOT / "raw" / category(url) / f"{slug_for(url)}.md"
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(f"---\ntitle: {title!r}\nsource_url: {url}\ncrawled_at: {fetched_at}\nsource_type: public_documentation\n---\n\n# {title}\n\n{body}\n", encoding="utf-8")
        records.append({"url": url, "file": output.relative_to(ROOT).as_posix(), "title": title, "status": "ok"})
        print(f"[{len(seen)}] {url}")
    return records


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--url", default=BASE)
    ap.add_argument("--limit", type=int, default=1000)
    args = ap.parse_args()
    records = crawl(args.url, args.limit)
    index = ["# Source Index", "", f"Crawl date: {datetime.now(timezone.utc).date().isoformat()}", "", "| Status | Title | Source URL | Raw file |", "|---|---|---|---|"]
    for r in records:
        index.append(f"| {r.get('status','')} | {r.get('title','')} | [{r['url']}]({r['url']}) | {r.get('file','')} |")
    (ROOT / "SOURCE_INDEX.md").write_text("\n".join(index) + "\n", encoding="utf-8")
    print(f"Crawled {len(records)} URLs; saved {(ROOT / 'raw').as_posix()}")


if __name__ == "__main__":
    main()
