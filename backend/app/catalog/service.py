import json
from pathlib import Path

CATALOG = Path(__file__).parent.parent.parent / "resources" / "qiraat" / "catalog.json"

with open(CATALOG, encoding="utf-8") as f:
    qiraat = json.load(f)
