"""Generate the Explorer's geometric offset reference against the data-v1 rows.

From subprojects/python run `PYTHONPATH=src python -m tests.geometry_reference`.
Only the webapp test fixture is written. The published data-v1 references
continue to document the original regression calculation.
"""

from __future__ import annotations

import math
from pathlib import Path

import pandas as pd

from eps_ground_rupture import config
from eps_ground_rupture import product_export as pe

FIXTURE = (
    Path(__file__).resolve().parents[2]
    / "webapp"
    / "test"
    / "snapshots"
    / "geometry-reference.json"
)


def geometry_reference(dem: pd.DataFrame) -> dict[str, object]:
    """Apply vertical offset = slip × sin(dip) in the Python reference engine."""
    pack = pe.pack_scenario(dem)
    # The reference engine accepts any linear relation. For geometry the
    # intercept is zero and sin(30°) is exactly 1/2, including at bin edges.
    vintage = pe.ReferenceVintage(
        table=pe.build_record_table(dem),
        trial_columns=pack.trial_columns,
        arm_strength_states=pack.arm_strength_states,
        slip_window_bounds=pack.slip_window_bounds,
        coefficients=[
            {
                "fault_dip": dip,
                "slope": 0.5 if dip == 30 else math.sin(math.radians(dip)),
                "intercept": 0.0,
            }
            for dip in pack.trial_columns["fault_dip"]
        ],
    )
    return {
        "export_version": "data-v1",
        # The unpacked bytes are independent of the platform's gzip implementation.
        "scenario_sha256": pe.sha256_hex(pack.artifact),
        "scenarios": [pe.scenario_entry(vintage, "GS-1", dict(pe.GOLDEN_SCENARIOS)["GS-1"])],
    }


if __name__ == "__main__":
    dem = pd.read_parquet(config.PROCESSED_DIR / "dem" / "data.parquet")
    FIXTURE.write_bytes(pe.canonical_json(geometry_reference(dem)))
