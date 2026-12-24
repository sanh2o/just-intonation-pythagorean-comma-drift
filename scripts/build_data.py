#!/usr/bin/env python3
"""Generate web/data/study.json for just-intonation-pythagorean-comma-drift."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "comma-v1",
  "systems": [
    {
      "id": "just_3_2",
      "label": "Pure Just Fifth (3:2)",
      "cents": 701.955,
      "note": "Zero beat interference"
    },
    {
      "id": "meantone",
      "label": "Quarter-comma Meantone",
      "cents": 696.578,
      "note": "Sweet thirds, wolf fifth"
    },
    {
      "id": "et_12",
      "label": "Modern 12-TET Piano",
      "cents": 700.0,
      "note": "−1.96¢ per fifth, all keys OK"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
