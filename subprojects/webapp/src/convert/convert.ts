// The offset-to-slip conversion assist (docs/app/ddd.md §5.5; ADR-0023;
// the `convert/` row of §5.1): `convertWindows(offsetMax, dips)`, which
// back-projects offset mode's one entry `o_max` for each given dip by
// geometry, from 0 up to `o_max / sin(dip)`, and
// `rangeFlag(window, bounds)`, which classifies a converted window in the
// stored space the scan uses (§5.3). Both pages use the same estimate.
//
// Entry validation is `state/parse.ts`'s (§5.7). The engine boundary
// passes an accepted entry as `Number(offsetMax)`; `/explore/`'s
// conversion table and warning pass any readable decimal, before review.
// Result computations convert every modeled dip (§5.3).
// The parity harness replays `convertWindows` in the geometric golden
// case, and `rangeFlag` also against the reference `synthetic.conversion`
// cases (§7.2).
//
// A browser-and-Node file (§5.1): no DOM global, no DOM type.

import { storedBounds, type PerDipWindows } from '../engine/query';

// --------------------------------------------------------------------
// Types
// --------------------------------------------------------------------

/**
 * A converted window's range flag (§5.5, Range flags): the §3.6
 * `range_flag` values.
 */
export type RangeFlag = 'in_range' | 'partly_out' | 'out_of_range';

/**
 * The bounds `rangeFlag` classifies against: the decoded
 * `slip_window_bounds` record — the manifest's, or a reference
 * `synthetic.conversion` case's (§5.5).
 */
export type RangeBounds = Readonly<{ max: number; recordingStep: number }>;

/** A converted window's ends in metres: one `PerDipWindows` entry. */
export type ConvertedWindow = Readonly<{ lo: number; hi: number }>;

// --------------------------------------------------------------------
// Conversion
// --------------------------------------------------------------------

/**
 * The vertical share of slip on a fault dipping `faultDip` degrees: its
 * sine (§5.5). Throws unless `faultDip` is above 0 and at most 90.
 */
export function verticalFraction(faultDip: number): number {
  if (!(faultDip > 0 && faultDip <= 90)) {
    throw new Error('Invalid fault dip: ' + faultDip);
  }
  // In float64 sin 30° is just under 0.5; the exact half keeps
  // 3 ÷ sin 30° exactly 6.
  return faultDip === 30 ? 0.5 : Math.sin(faultDip * Math.PI / 180);
}

/**
 * Back-projects `offsetMax` (the float64 `o_max`) for each dip of `dips`
 * (§5.5), in float64:
 *
 *     window_lo(d) = 0
 *     window_hi(d) = o_max / sin(d)
 *
 * Returns one `{ faultDip, lo, hi }` per given dip, ascending by
 * `faultDip`. Throws — an internal failure (§5.10) — when `offsetMax` is
 * negative or not finite, when a dip is outside (0, 90], or when a
 * computed end is not finite.
 */
export function convertWindows(offsetMax: number, dips: readonly number[]): PerDipWindows {
  if (!Number.isFinite(offsetMax) || offsetMax < 0) throw new Error('Invalid maximum vertical offset');
  return [...dips].sort((a, b) => a - b).map((faultDip) => {
    const hi = offsetMax / verticalFraction(faultDip);
    if (!Number.isFinite(hi)) throw new Error('Converted slip is not finite');
    return { faultDip, lo: 0, hi };
  });
}

// --------------------------------------------------------------------
// Range flags
// --------------------------------------------------------------------

/**
 * The range flag of a converted window, in stored space (§5.5):
 * `[lo_s, hi_s] = storedBounds(window.lo, window.hi, bounds.recordingStep)`
 * and `max_s = Math.round(bounds.max / bounds.recordingStep)`, rounded and
 * never floored. `in_range` exactly when `lo_s ≥ 0` and `hi_s ≤ max_s`;
 * `out_of_range` exactly when `hi_s < 0` or `lo_s > max_s`; `partly_out`
 * otherwise.
 */
export function rangeFlag(window: ConvertedWindow, bounds: RangeBounds): RangeFlag {
  const [loS, hiS] = storedBounds(window.lo, window.hi, bounds.recordingStep);
  const maxS = Math.round(bounds.max / bounds.recordingStep);
  if (loS >= 0 && hiS <= maxS) return 'in_range';
  if (hiS < 0 || loS > maxS) return 'out_of_range';
  return 'partly_out';
}
