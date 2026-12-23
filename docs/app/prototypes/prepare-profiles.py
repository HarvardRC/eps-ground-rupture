"""Check the lesson's measured landmarks or refresh them with --write."""

import argparse
import csv
import hashlib
import json
from pathlib import Path
import re


PAGE = Path(__file__).resolve().with_name("scarp-shapes.html")
ROOT = PAGE.parents[3]
DATA = "data/raw/DEM_dataset.csv"
# Inclusive stage ranges from ADR-0022, with stage zero at zero slip.
EXCERPTS = {
    "D10_Q_dip70_FS0.25": (10, 100),
    "M5_Q_dip20_FS0.75": (10, 100),
    "D10_M_dip60_FS0.5": (36, 55),
}


def source_trials():
    pointer = json.loads((ROOT / "subprojects/webapp/data/pointer.json").read_text())
    digests = {item["path"]: item["sha256"] for item in pointer["provenance"]["inputs"]}
    digest = hashlib.sha256()
    with (ROOT / DATA).open("rb") as source:
        for block in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(block)
    if digest.hexdigest() != digests.get(DATA):
        raise ValueError(f"{DATA} does not match the release pointer")

    trials = {name: [] for name in EXCERPTS}
    with (ROOT / DATA).open(encoding="utf-8-sig", newline="") as source:
        for row in csv.DictReader(source):
            if row["Trial"] in trials:
                trials[row["Trial"]].append(row)
    for rows in trials.values():
        rows.sort(key=lambda row: float(row["Slip"]))
    return trials


def landmarks(observations):
    if observations.keys() != EXCERPTS.keys():
        raise ValueError("Unexpected set of trials in observations")
    trials = source_trials()
    result = {}
    for name, excerpt in observations.items():
        first, last = EXCERPTS[name]
        if len(excerpt) != last - first + 1 or len(trials[name]) <= last:
            raise ValueError(f"Incomplete excerpt for {name}")
        result[name] = []
        for stage, observation in enumerate(excerpt, first):
            row = trials[name][stage]
            height, width = float(row["Scarp_Height"]), float(row["DZW"])
            if observation != [stage, float(row["Slip"]), row["Scarp_Class"], height, width]:
                raise ValueError(f"Observation mismatch for {name} at stage {stage}")

            # Work in integer millimeters so the 1 mm tolerance is exact.
            left, ly, top, ty, right, ry = (
                round(float(row[key]) * 1000)
                for key in ("DZW xmin", "DZW xmin_y", "Us_x", "Us_y", "DZW xmax", "DZW xmax_y")
            )
            if not left <= top < right or abs(right - left - round(width * 1000)) > 1:
                raise ValueError(f"Invalid profile geometry for {name} at stage {stage}")
            baseline = ty - round(height * 1000)
            points = (left, ly - baseline, top, right, ry - baseline)
            result[name].append([value / 1000 for value in points])
    return result


def block(html, name):
    pattern = rf'<script id="{name}" type="application/json">([^<]*)</script>'
    matches = list(re.finditer(pattern, html))
    if len(matches) != 1:
        raise ValueError(f"Expected exactly one {name} JSON block")
    return matches[0].span(1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="replace only the landmarks block")
    args = parser.parse_args()
    html = PAGE.read_text(encoding="utf-8")
    start, end = block(html, "observations")
    profiles = landmarks(json.loads(html[start:end]))
    start, end = block(html, "landmarks")
    if args.write:
        data = json.dumps(profiles, separators=(",", ":")).replace("],[", "],\n[")
        if PAGE.read_text(encoding="utf-8") != html:
            raise ValueError(f"{PAGE.name} changed during preparation. Retry.")
        PAGE.write_text(html[:start] + "\n" + data + "\n" + html[end:], encoding="utf-8")
    elif json.loads(html[start:end]) != profiles:
        raise ValueError("Landmarks differ from the source. Run with --write to refresh.")
    print(f"{'Wrote' if args.write else 'Verified'} {sum(map(len, profiles.values()))} profiles.")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError, csv.Error) as error:
        raise SystemExit(str(error))
