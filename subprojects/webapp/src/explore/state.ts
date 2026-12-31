// Pure guided state. The legacy Scenario and decimal grammar remain
// authoritative; the wizard adds explicit completion and draft rules.
import type { Manifest } from '../decode/fields';
import { convertWindows, verticalFraction } from '../convert/convert';
import { compareDecimals, judgeOffset, judgeSlipWindow, readDecimal, recordedSlipMax } from '../state/parse';
import { compareSedimentPairs, type Population, type Scenario, type SedimentPair } from '../state/state';

export type Step = 'intro' | 'site' | 'movement' | 'review' | 'results';
export interface Draft {
  faultDip: number[];
  depth: number[];
  density: string[];
  sediment: SedimentPair[];
  mode: 'slip' | 'offset';
  slipMin: string;
  slipMax: string;
  offsetMax: string;
  population: Population;
  scarpClass: string[];
}
export interface Issue {
  step: 'site' | 'movement' | 'results';
  field: string;
  message: string;
}
export interface Judgment {
  issues: Issue[];
  scenario: Scenario | null;
}

export function freshDraft(manifest: Manifest): Draft {
  return {
    faultDip: [], depth: [], density: [], sediment: [],
    mode: 'slip', slipMin: '0', slipMax: '', offsetMax: '',
    population: 'all_stages', scarpClass: [...manifest.scarpClasses],
  };
}

/** The reader-facing group of a manifest sediment set. */
export function sedimentGroup(set: string): string {
  if (/hetero|layer/i.test(set)) return 'Layered sediment';
  if (/homo|uniform/i.test(set)) return 'Uniform sediment';
  return set;
}

/** The named samples of the introduction's chooser (PDD D-42; guided DDD §10.1). */
export type SampleId = 'illustrative' | 'kern';

/** Each sample's values; the Record type makes every SampleId carry its own. */
const SAMPLE_VALUES: Record<SampleId, { dips: number[]; depth: number; density: string; strength: string; offsetMax: string; slipMin: string; slipMax: string }> = {
  illustrative: { dips: [30, 40], depth: 5, density: 'Dense', strength: 'Strong', offsetMax: '3', slipMin: '3', slipMax: '5' },
  kern: { dips: [60, 70], depth: 10, density: 'Medium', strength: 'Moderate', offsetMax: '1.3', slipMin: '1.6', slipMax: '1.9' },
};

/** Narrow an untrusted string, such as a `data-sample` attribute, to a SampleId. */
export const isSampleId = (value: unknown): value is SampleId =>
  typeof value === 'string' && Object.prototype.hasOwnProperty.call(SAMPLE_VALUES, value);

/**
 * A named sample draft (PDD D-37 and D-42; guided DDD §§9.1, 10.1).
 *
 * - `illustrative`: the approved scenario, unchanged from D-37 — fault
 *   angles 30° and 40°, 5 m depth, Dense density, Uniform: Strong and
 *   Layered: Strong sediment, and a 0–3 m vertical surface offset.
 * - `kern`: anchored to the scale of the 1952 Kern County earthquake —
 *   fault angles 60° and 70° and a 0–1.3 m vertical surface offset
 *   (D-42); its 10 m depth, Medium density, and Uniform: Moderate and
 *   Layered: Moderate sediment are agent selections under the PDD §2.3
 *   delegation, recorded in the G-14 evidence.
 *
 * Both movement modes prefill (PDD D-43; guided DDD §10.3); offset mode
 * stays the active one. The Kern slip window is 1.6–1.9 m, the reverse
 * slip of Bawden (2001), deliberately independent of the model's
 * offset-to-slip conversion; the illustrative 3–5 m window is an agent
 * selection under the PDD §2.3 delegation, recorded in the G-18 evidence.
 *
 * Every member comes from the manifest dictionaries; a missing member,
 * or a slip window the release does not accept, throws rather than
 * shrinking the sample.
 */
export function sampleDraft(manifest: Manifest, sample: SampleId): Draft {
  const columns = manifest.trialColumns;
  const member = <T>(values: readonly T[], value: T, label: string): T => {
    if (!values.includes(value)) throw new Error(`Sample: this data release has no ${label}.`);
    return value;
  };
  const sediments = (strength: string): Draft['sediment'] => (['Uniform', 'Layered'] as const).map(group => {
    const pairs = manifest.armStrengthStates.filter(pair =>
      sedimentGroup(pair.set) === `${group} sediment` && pair.sedimentStrength === strength);
    if (pairs.length !== 1) throw new Error(`Sample: this data release has no single ${group}: ${strength} sediment.`);
    return { set: pairs[0].set, sedimentStrength: pairs[0].sedimentStrength };
  }).sort(compareSedimentPairs);
  const spec = SAMPLE_VALUES[sample];
  if (judgeSlipWindow(spec.slipMin, spec.slipMax, manifest.slipWindowBounds).kind !== 'accepted') {
    throw new Error(`Sample: this data release does not cover ${spec.slipMin}–${spec.slipMax} m of fault slip.`);
  }
  return {
    ...freshDraft(manifest),
    faultDip: spec.dips.map(dip => member(columns.fault_dip, dip, `${dip}° fault angle`)),
    depth: [member(columns.depth, spec.depth, `${spec.depth} m sediment depth`)],
    density: [member(columns.density, spec.density, `${spec.density} sediment density`)],
    sediment: sediments(spec.strength),
    mode: 'offset',
    offsetMax: spec.offsetMax,
    slipMin: spec.slipMin,
    slipMax: spec.slipMax,
  };
}

/** The audit's two plain-language messages for an entry the decimal reader refuses (§11.1; PDD D-45). */
export const NUMBER_MALFORMED = 'Enter 0 or a positive number, such as 0.5.';
export const NUMBER_TOO_LONG = 'Use at most 16 characters, counting the decimal point and the 0 before it.';

/**
 * Which rule an invalid entry broke, explained in plain words (§11.1). The
 * reader's rules are unchanged: at most 16 characters as typed, and at
 * most 16 once written in full, where ".5" becomes "0.5". A number-like
 * entry over either limit is too long; anything else is malformed.
 */
export function invalidNumberMessage(raw: string): string {
  const typed = raw.replace(/^[\t\n\f\r ]+|[\t\n\f\r ]+$/g, '');
  const numberLike = /^\d*(?:[.,]\d*)?$/.test(typed) && /\d/.test(typed);
  const written = typed.startsWith('.') || typed.startsWith(',') ? typed.length + 1 : typed.length;
  return numberLike && written > 16 ? NUMBER_TOO_LONG : NUMBER_MALFORMED;
}

/**
 * Whether one control still holds the fill's value (guided DDD §10.5:
 * an annotation clears when its control's value changes). Sets compare
 * without order; entries compare as typed text, like `holdsSample`.
 */
export function fieldHoldsSample(draft: Draft, fill: Draft, field: 'faultDip' | 'depth' | 'density' | 'sediment' | 'offsetMax' | 'slip'): boolean {
  const sameSet = <T>(a: readonly T[], b: readonly T[]) => {
    const left = new Set(a), right = new Set(b);
    return left.size === right.size && [...left].every(v => right.has(v));
  };
  const pair = (p: { set: string; sedimentStrength: string }) => `${p.set}\u0000${p.sedimentStrength}`;
  switch (field) {
    case 'faultDip': return sameSet(draft.faultDip, fill.faultDip);
    case 'depth': return sameSet(draft.depth, fill.depth);
    case 'density': return sameSet(draft.density, fill.density);
    case 'sediment': return sameSet(draft.sediment.map(pair), fill.sediment.map(pair));
    case 'offsetMax': return draft.offsetMax === fill.offsetMax;
    case 'slip': return draft.slipMin === fill.slipMin && draft.slipMax === fill.slipMax;
  }
}

/**
 * Whether a draft still holds a sample fill unedited (guided DDD §10.3):
 * the prefill notice stands until the first draft edit. Switching the
 * movement mode changes no prefilled value, so it is not an edit.
 */
export function holdsSample(draft: Draft, fill: Draft): boolean {
  return comparable({ ...draft, mode: fill.mode }) === comparable(fill);
}

export function cloneDraft(draft: Draft): Draft {
  return {
    ...draft, faultDip: [...draft.faultDip], depth: [...draft.depth],
    density: [...draft.density], scarpClass: [...draft.scarpClass],
    sediment: draft.sediment.map(pair => ({ ...pair })),
  };
}

function comparable(draft: Draft): string {
  const copy = cloneDraft(draft);
  copy.faultDip = [...new Set(copy.faultDip)].sort((a, b) => a - b);
  copy.depth = [...new Set(copy.depth)].sort((a, b) => a - b);
  copy.density = [...new Set(copy.density)].sort();
  copy.scarpClass = [...new Set(copy.scarpClass)].sort();
  copy.sediment = copy.sediment.sort(compareSedimentPairs).filter((p, i, pairs) =>
    i === 0 || compareSedimentPairs(p, pairs[i - 1]) !== 0);
  return JSON.stringify([
    copy.faultDip, copy.depth, copy.density,
    copy.sediment.map(p => [p.set, p.sedimentStrength]),
    copy.mode, copy.slipMin, copy.slipMax, copy.offsetMax,
    copy.population, copy.scarpClass,
  ]);
}

/** Inactive strings count; set order and repeated set members do not. */
export function draftChanged(draft: Draft, confirmed: Draft | null): boolean {
  return confirmed !== null && comparable(draft) !== comparable(confirmed);
}

export function validateDraft(draft: Draft, manifest: Manifest): Judgment {
  const issues: Issue[] = [];
  const add = (step: Issue['step'], field: string, message: string) => issues.push({ step, field, message });
  const checkSet = <T>(values: readonly T[], dictionary: readonly T[], field: string, label: string) => {
    if (!values.length) add('site', field, `Choose one or more ${label}.`);
    else if (values.some(value => !dictionary.includes(value))) add('site', field, `Choose only the available ${label}.`);
  };
  const columns = manifest.trialColumns;
  checkSet(draft.faultDip, columns.fault_dip, 'faultDip', 'fault angles');
  checkSet(draft.depth, columns.depth, 'depth', 'sediment depths');
  checkSet(draft.density, columns.density, 'density', 'sediment densities');
  const pairs = manifest.armStrengthStates.map(p => ({ set: p.set, sedimentStrength: p.sedimentStrength }));
  if (!draft.sediment.length) add('site', 'sediment', 'Choose one or more sediment strength and structure values.');
  else if (draft.sediment.some(p => !pairs.some(q => compareSedimentPairs(p, q) === 0))) {
    add('site', 'sediment', 'Choose only the available sediment strength and structure values.');
  }

  let window: Scenario['window'] | null = null;
  if (draft.mode === 'slip') {
    const readings = { slipMin: readDecimal(draft.slipMin), slipMax: readDecimal(draft.slipMax) };
    for (const field of ['slipMin', 'slipMax'] as const) {
      const label = field === 'slipMin' ? 'minimum' : 'maximum';
      if (readings[field].kind === 'blank') add('movement', field, `Enter the ${label} fault slip in metres.`);
      if (readings[field].kind === 'invalid') add('movement', field, invalidNumberMessage(draft[field]));
      const reading = readings[field];
      if (reading.kind === 'decimal' && compareDecimals(reading.value, recordedSlipMax(manifest.slipWindowBounds)) > 0) {
        add('movement', field, `The simulations cover slip up to ${recordedSlipMax(manifest.slipWindowBounds)} m. Enter a value within that range.`);
      }
    }
    if (readings.slipMin.kind === 'decimal' && readings.slipMax.kind === 'decimal') {
      const judged = judgeSlipWindow(draft.slipMin, draft.slipMax, manifest.slipWindowBounds);
      if (judged.kind === 'accepted') window = judged.window;
      else if (judged.reason === 'min-above-max') add('movement', 'slipMax', 'Maximum slip must be at least the minimum slip.');
    }
  } else {
    const judged = judgeOffset(draft.offsetMax);
    if (judged.kind === 'accepted') window = judged.window;
    else add('movement', 'offsetMax', judged.reason === 'blank'
      ? 'Enter the maximum vertical surface offset in metres.'
      : judged.reason === 'above-bound' ? 'Enter a vertical surface offset from 0 to 1000 m.'
        : invalidNumberMessage(draft.offsetMax));
  }
  if (!draft.scarpClass.length) add('results', 'scarpClass', 'Select one or more scarp types before review.');
  else if (draft.scarpClass.some(c => !manifest.scarpClasses.includes(c))) {
    add('results', 'scarpClass', 'Select only the available scarp types.');
  }
  if (draft.population !== 'all_stages' && draft.population !== 'one_state_per_trial') {
    add('results', 'population', 'Choose which simulation stages should contribute.');
  }
  if (issues.length || window === null) return { issues, scenario: null };
  return {
    issues,
    scenario: {
      faultDip: columns.fault_dip.filter(d => draft.faultDip.includes(d)).sort((a, b) => a - b),
      depth: columns.depth.filter(d => draft.depth.includes(d)).sort((a, b) => a - b),
      density: columns.density.filter(d => draft.density.includes(d)),
      sediment: pairs.filter(p => draft.sediment.some(q => compareSedimentPairs(p, q) === 0)).sort(compareSedimentPairs),
      window, population: draft.population,
      scarpClass: manifest.scarpClasses.filter(c => draft.scarpClass.includes(c)),
    },
  };
}

/** Exact tenths, preserving extra typed precision without float drift. */
export function stepDecimal(raw: string, direction: -1 | 1): string {
  const reading = readDecimal(raw);
  if (reading.kind === 'invalid') return raw;
  if (reading.kind === 'blank') return direction === 1 ? '0.1' : '0';
  const [whole, fraction = ''] = reading.value.split('.');
  const scale = Math.max(1, fraction.length);
  const value = BigInt(whole + fraction.padEnd(scale, '0'));
  const step = BigInt('1' + '0'.repeat(scale - 1));
  const sum = direction === 1 ? value + step : value > step ? value - step : BigInt(0);
  const digits = sum.toString().padStart(scale + 1, '0');
  const result = readDecimal(digits.slice(0, -scale) + '.' + digits.slice(-scale));
  return result.kind === 'decimal' ? result.value : raw;
}

/**
 * The largest vertical offset the simulations cover at `dip`, in metres,
 * rounded down to cents. The coverage warning and the shortcut both use it.
 */
export function coverageLimit(dip: number, slipMax: number): number {
  return Math.floor(verticalFraction(dip) * slipMax * 100) / 100;
}

/** Smallest coverage cap over the chosen angles, rounded down to cents. */
export function offsetShortcut(dips: readonly number[], slipMax: number): string | null {
  if (!dips.length || !Number.isFinite(slipMax) || slipMax < 0) return null;
  let cap = Infinity;
  for (const dip of dips) {
    if (!(dip > 0 && dip <= 90)) return null;
    cap = Math.min(cap, coverageLimit(dip, slipMax));
  }
  const text = cap.toFixed(2);
  const value = readDecimal(text);
  if (value.kind !== 'decimal' || judgeOffset(value.value).kind !== 'accepted') return null;
  try {
    const windows = convertWindows(Number(value.value), dips);
    return windows.some(window => window.hi > slipMax) ? null : value.value;
  } catch {
    return null;
  }
}
