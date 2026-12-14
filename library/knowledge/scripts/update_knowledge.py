#!/usr/bin/env python3
"""Refresh crawl artifacts and prepare a human/AI review queue."""
from pathlib import Path
import argparse
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", default="https://docs.cnvcdp.com/")
    parser.add_argument("--limit", type=int, default=1000)
    args = parser.parse_args()
    crawler = ROOT / "scripts" / "crawler.py"
    subprocess.run([sys.executable, str(crawler), "--url", args.url, "--limit", str(args.limit)], check=True)
    raws = sorted((ROOT / "raw").rglob("*.md"))
    queue = ["# Knowledge Processing Queue", "", "Source Markdown files awaiting synthesis and verification:", ""]
    queue.extend(f"- [ ] `{p.relative_to(ROOT).as_posix()}`" for p in raws)
    (ROOT / "knowledge" / "PROCESSING_QUEUE.md").write_text("\n".join(queue) + "\n", encoding="utf-8")
    print(f"Prepared review queue for {len(raws)} source files.")

if __name__ == "__main__":
    main()
