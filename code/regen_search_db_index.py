#!/usr/bin/env python3
"""Regenerate api/v1/search-db-index.json from data/manifest.json.

The search index is the static client-side METADATA list of EVERY database
in the merged manifest: one entry per database (slug, name, tagline,
record_count, ai_name — record text is NOT indexed), ordered by slug
ascending. The live served copy can lag the merged manifest while GitHub
Pages deploys catch up; counts are stamped with date, scope, and state.
This script also writes api/v1/counts.json (tiny) so the Command Center
never downloads the whole index just to show a number. There was
no repo script for it (merges regenerated it ad hoc); this script is the
procedure from now on, so a merge that adds databases can re-run it instead
of leaving the index a merge behind.

Format (preserved exactly):
  - minified single-line JSON, UTF-8, no trailing newline
  - keys, in order: api_version, endpoint, fields, total_databases,
    total_records, source, generated, note, databases
  - each entry: [slug, name, tagline, record_count, ai_name]
  - total_records = sum of manifest record_count
  - source = "data/manifest.json (N databases, B bytes, sha256 <hex>)"
    with thousands separators, from the manifest bytes actually read
  - generated = today's date (America/New_York)

Refuses to run if database_count != len(databases) or slugs duplicate.
"""
import hashlib
import json
import os
from datetime import datetime

try:
    from zoneinfo import ZoneInfo
    TZ = ZoneInfo("America/New_York")
except Exception:  # pragma: no cover
    TZ = None

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, "data", "manifest.json")
OUT = os.path.join(ROOT, "api", "v1", "search-db-index.json")
COUNTS = os.path.join(ROOT, "api", "v1", "counts.json")
NOTE = (
    "Static client-side search index: one METADATA entry per database in "
    "the merged manifest (slug, name, tagline, record_count, ai_name), "
    "ordered by slug ascending. Record text is not in this index; "
    "record-title search covers the 160-record pilot in "
    "search-index.json only. The live served copy can lag the merged "
    "manifest while GitHub Pages deploys catch up. No server: the search "
    "page matches in the reader's browser. There is no live server "
    "search API.")


def main():
    with open(MANIFEST, "rb") as f:
        raw = f.read()
    manifest = json.loads(raw.decode("utf-8"))
    dbs = manifest["databases"]
    assert manifest.get("database_count") == len(dbs), (
        f"database_count {manifest.get('database_count')} != "
        f"len(databases) {len(dbs)}")
    slugs = [e["slug"] for e in dbs]
    assert len(set(slugs)) == len(slugs), "duplicate slugs in manifest"
    rows = [[e["slug"], e.get("name"), e.get("tagline"),
             e.get("record_count"), e.get("ai_name")]
            for e in sorted(dbs, key=lambda e: e["slug"])]
    with open(OUT, encoding="utf-8") as f:
        old = json.load(f)
    today = (datetime.now(TZ).date().isoformat() if TZ
             else datetime.now().date().isoformat())
    new = {
        "api_version": old.get("api_version", "v1"),
        "endpoint": old.get("endpoint"),
        "fields": old.get("fields",
                          ["slug", "name", "tagline", "record_count",
                           "ai_name"]),
        "total_databases": len(rows),
        "total_records": sum((e.get("record_count") or 0) for e in dbs),
        "source": (f"data/manifest.json ({len(dbs):,} databases, "
                   f"{len(raw):,} bytes, sha256 "
                   f"{hashlib.sha256(raw).hexdigest()})"),
        "generated": today,
        "note": NOTE,
        "databases": rows,
    }
    blob = json.dumps(new, ensure_ascii=False,
                      separators=(",", ":")).encode("utf-8")
    with open(OUT, "wb") as f:
        f.write(blob)
    counts = {}
    if os.path.exists(COUNTS):
        with open(COUNTS, encoding="utf-8") as f:
            counts = json.load(f)
    counts.update({
        "generated": today,
        "state": ("merged in repo; live served copy can lag until "
                  "GitHub Pages deploys succeed"),
        "scope": ("databases/records from data/manifest.json via "
                  "api/v1/search-db-index.json; websites from "
                  "all-websites.json"),
        "databases": len(rows),
        "records": new["total_records"],
        "pilot_records": counts.get("pilot_records", 160),
        "pilot_databases": counts.get("pilot_databases", 10),
    })
    with open(COUNTS, "w", encoding="utf-8") as f:
        f.write(json.dumps(counts, indent=1) + "\n")
    print(f"STATUS: search-db-index regenerated — {len(rows):,} databases, "
          f"{new['total_records']:,} records, {len(blob):,} bytes")


if __name__ == "__main__":
    main()
