// See ADR-0023 and DDD §5.5. Both pages use the same geometric estimate.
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

export function verticalFraction(faultDip: number): number {
  if (!(faultDip > 0 && faultDip <= 90)) {
    throw new Error('Invalid fault dip: ' + faultDip);
  }
  // Keep the exact half at 30° so inclusive boundaries survive conversion.
  return faultDip === 30 ? 0.5 : Math.sin(faultDip * Math.PI / 180);
}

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
