#!/usr/bin/env python3
"""Validate Gen2Z examples against JSON Schemas."""
import json
from pathlib import Path
import jsonschema

ROOT = Path(__file__).resolve().parents[1]

def load(path):
    return json.loads(path.read_text(encoding="utf-8"))

def main():
    checks = []
    marker_schema = load(ROOT / "schemas/marker.schema.json")
    checks.append((ROOT / "examples/marker.example.json", marker_schema))
    toy_schema = load(ROOT / "schemas/toy-case.schema.json")
    for path in sorted((ROOT / "examples/toy-cases").glob("*.json")):
        checks.append((path, toy_schema))
    for path, schema in checks:
        jsonschema.validate(load(path), schema)
        print(f"ok {path.relative_to(ROOT)}")
    print(f"validated {len(checks)} examples")

if __name__ == "__main__":
    main()
