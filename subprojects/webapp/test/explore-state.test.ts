// Guided drafts must remain distinct from confirmed scientific inputs.
// These tests exercise the public pure-state contract, without DOM mocks.
import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';

import { convertWindows, rangeFlag } from '../src/convert/convert';
import type { Manifest } from '../src/decode/fields';
import { compareSedimentPairs } from '../src/state/state';
import {
  cloneDraft,
  draftChanged,
  freshDraft,
  offsetShortcut,
  coverageLimit,
  fieldHoldsSample,
  holdsSample,
  invalidNumberMessage,
  NUMBER_MALFORMED,
  NUMBER_TOO_LONG,
  isSampleId,
  sampleDraft,
  sedimentGroup,
  stepDecimal,
  validateDraft,
  type Draft,
} from '../src/explore/state';
import { buildFixture, decodeFixture, vocabularySpec } from './fixtures';

let manifest: Manifest;

before(async () => {
  const fixture = await buildFixture(vocabularySpec());
  manifest = (await decodeFixture(fixture)).manifest;
});

function completeDraft(): Draft {
  return {
    ...freshDraft(manifest),
    faultDip: [...manifest.trialColumns.fault_dip],
    depth: [...manifest.trialColumns.depth],
    density: [...manifest.trialColumns.density],
    sediment: manifest.armStrengthStates.map((pair) => ({ ...pair })),
    slipMax: '5.0135',
  };
}

function fields(draft: Draft): string[] {
  const result = validateDraft(draft, manifest);
  assert.equal(result.scenario, null);
  return result.issues.map((issue) => issue.field);
}

describe('guided draft validation', () => {
  test('fresh defaults require explicit site sets and maximum', () => {
    const draft = freshDraft(manifest);
    assert.deepEqual(draft.faultDip, []);
    assert.deepEqual(draft.depth, []);
    assert.deepEqual(draft.density, []);
    assert.deepEqual(draft.sediment, []);
    assert.equal(draft.mode, 'slip');
    assert.equal(draft.slipMin, '0');
    assert.equal(draft.slipMax, '');
    assert.equal(draft.offsetMax, '');
    assert.equal(draft.population, 'all_stages');
    assert.deepEqual(draft.scarpClass, manifest.scarpClasses);
    assert.deepEqual(fields(draft), ['faultDip', 'depth', 'density', 'sediment', 'slipMax']);
  });

  test('blank endpoints cannot become an implicit no-window scenario', () => {
    const draft = completeDraft();
    draft.slipMin = ' ';
    draft.slipMax = '';
    assert.deepEqual(fields(draft), ['slipMin', 'slipMax']);
    draft.mode = 'offset';
    assert.deepEqual(fields(draft), ['offsetMax']);
  });

  test('explicit zero and equal endpoints are valid', () => {
    const draft = completeDraft();
    draft.slipMin = '0';
    draft.slipMax = '0';
    assert.deepEqual(validateDraft(draft, manifest).scenario?.window, { mode: 'slip', min: '0', max: '0' });
    draft.mode = 'offset';
    draft.offsetMax = '0';
    assert.deepEqual(validateDraft(draft, manifest).scenario?.window, { mode: 'offset', offsetMax: '0' });
  });

  test('an invalid entry is explained by the rule it broke (§11.1)', () => {
    const draft = completeDraft();
    const message = (field: 'slipMin' | 'offsetMax', input: string) => {
      draft.mode = field === 'slipMin' ? 'slip' : 'offset';
      draft[field] = input;
      return validateDraft(draft, manifest).issues.find(issue => issue.field === field)?.message;
    };
    for (const input of ['abc', '-1', '1.2.3', '1,2,3', '.', '1e3', '3 m']) {
      assert.equal(message('slipMin', input), NUMBER_MALFORMED, input);
      assert.equal(message('offsetMax', input), NUMBER_MALFORMED, input);
    }
    // Over 16 as typed, or over 16 once ".5" is written "0.5".
    for (const input of ['00000000000000000', '0.123456789012345', '.123456789012345', ' 12345678901234567 ']) {
      assert.equal(message('slipMin', input), NUMBER_TOO_LONG, input);
      assert.equal(message('offsetMax', input), NUMBER_TOO_LONG, input);
    }
    assert.equal(invalidNumberMessage('.123456789012345'), NUMBER_TOO_LONG);
    // A comma decimal follows the same rules.
    assert.equal(invalidNumberMessage(',123456789012345'), NUMBER_TOO_LONG);
    assert.equal(invalidNumberMessage('1,2,3'), NUMBER_MALFORMED);
    assert.match(NUMBER_TOO_LONG, /16 characters/);
    for (const issue of validateDraft({ ...completeDraft(), mode: 'offset', offsetMax: 'x' }, manifest).issues) assert.equal(issue.message.includes('normalization'), false);
  });

  test('normalization preserves raw edits and respects both length limits', () => {
    const draft = completeDraft();
    draft.slipMin = '00,50';
    draft.slipMax = '05.01350';
    const before = cloneDraft(draft);
    assert.deepEqual(validateDraft(draft, manifest).scenario?.window, { mode: 'slip', min: '0.5', max: '5.0135' });
    assert.deepEqual(draft, before);
    for (const input of ['.12345678901234', '.123456789012340']) {
      draft.slipMin = input;
      assert.equal(validateDraft(draft, manifest).issues.length, 0, input);
    }
    for (const input of ['.123456789012345', '00000000000000000', '0.123456789012345']) {
      draft.slipMin = input;
      assert.ok(fields(draft).includes('slipMin'), input);
    }
  });

  test('slip ordering and the actual manifest maximum are enforced', () => {
    const draft = completeDraft();
    draft.slipMin = '5.01';
    draft.slipMax = '5.0135';
    assert.equal(validateDraft(draft, manifest).issues.length, 0);
    draft.slipMax = '5.0136';
    assert.ok(fields(draft).includes('slipMax'));
    draft.slipMax = '5';
    assert.ok(validateDraft(draft, manifest).issues.length > 0);
    assert.equal(validateDraft(draft, manifest).scenario, null);
  });

  test('offset has its numeric bound, not the slip or coverage limit', () => {
    const draft = completeDraft();
    draft.mode = 'offset';
    for (const value of ['3', '1000']) {
      draft.offsetMax = value;
      assert.equal(validateDraft(draft, manifest).issues.length, 0, value);
    }
    for (const value of ['1000.1', '-1', '1e3']) {
      draft.offsetMax = value;
      assert.deepEqual(fields(draft), ['offsetMax'], value);
    }
  });

  test('inactive invalid entries are preserved and become errors only on activation', () => {
    const draft = completeDraft();
    draft.offsetMax = 'unfinished';
    assert.equal(validateDraft(draft, manifest).issues.length, 0);
    draft.mode = 'offset';
    assert.deepEqual(fields(draft), ['offsetMax']);
    draft.offsetMax = '2';
    draft.slipMin = '-';
    draft.slipMax = 'too much';
    assert.equal(validateDraft(draft, manifest).issues.length, 0);
    assert.equal(draft.slipMin, '-');
    assert.equal(draft.slipMax, 'too much');
    draft.mode = 'slip';
    assert.deepEqual(fields(draft), ['slipMin', 'slipMax']);
  });

  test('unknown members are rejected even alongside a known selection', () => {
    const mutations: readonly (readonly [string, (draft: Draft) => void])[] = [
      ['faultDip', (d) => d.faultDip.push(31)],
      ['depth', (d) => d.depth.push(999)],
      ['density', (d) => d.density.push('Unknown')],
      ['sediment', (d) => d.sediment.push({ set: 'Homogeneous', sedimentStrength: 'Unknown' })],
      ['scarpClass', (d) => d.scarpClass.push('Unknown')],
    ];
    for (const [field, change] of mutations) {
      const draft = completeDraft();
      change(draft);
      assert.deepEqual(fields(draft), [field]);
    }
  });

  test('empty scarp selection remains empty and blocks review at refinements', () => {
    const draft = completeDraft();
    draft.scarpClass = [];
    const result = validateDraft(draft, manifest);
    assert.equal(result.scenario, null);
    assert.deepEqual(result.issues.map(({ step, field }) => ({ step, field })), [{ step: 'results', field: 'scarpClass' }]);
    assert.deepEqual(draft.scarpClass, []);
  });

  test('accepted sets have canonical order without reordering the editable draft', () => {
    const draft = completeDraft();
    draft.faultDip.reverse();
    draft.depth.reverse();
    draft.density.reverse();
    draft.sediment.reverse();
    draft.scarpClass.reverse();
    const before = cloneDraft(draft);
    const result = validateDraft(draft, manifest);
    assert.deepEqual(result.issues, []);
    assert.ok(result.scenario);
    assert.deepEqual(result.scenario.faultDip, manifest.trialColumns.fault_dip);
    assert.deepEqual(result.scenario.depth, manifest.trialColumns.depth);
    assert.deepEqual(result.scenario.density, manifest.trialColumns.density);
    assert.deepEqual(result.scenario.scarpClass, manifest.scarpClasses);
    assert.deepEqual(result.scenario.sediment, [...manifest.armStrengthStates].sort(compareSedimentPairs));
    assert.deepEqual(draft, before);
  });
});

describe('draft snapshots and change detection', () => {
  test('cloning separates every selection array and sediment object', () => {
    const original = completeDraft();
    const copy = cloneDraft(original);
    assert.deepEqual(copy, original);
    for (const key of ['faultDip', 'depth', 'density', 'sediment', 'scarpClass'] as const) {
      assert.notEqual(copy[key], original[key], key);
    }
    copy.sediment.forEach((pair, i) => assert.notEqual(pair, original.sediment[i]));
    copy.faultDip.pop();
    copy.scarpClass.pop();
    copy.sediment[0] = { set: 'changed', sedimentStrength: 'changed' };
    copy.offsetMax = 'invalid draft';
    assert.deepEqual(original, completeDraft());
  });

  test('set order is irrelevant, but raw inactive text and refinements count', () => {
    const confirmed = completeDraft();
    const draft = cloneDraft(confirmed);
    for (const key of ['faultDip', 'depth', 'density', 'sediment', 'scarpClass'] as const) draft[key].reverse();
    assert.equal(draftChanged(draft, confirmed), false);
    draft.slipMin = '0.0';
    assert.equal(draftChanged(draft, confirmed), true);
    draft.slipMin = '0';
    draft.offsetMax = 'unfinished';
    assert.equal(draftChanged(draft, confirmed), true);
    draft.offsetMax = '';
    draft.population = 'one_state_per_trial';
    assert.equal(draftChanged(draft, confirmed), true);
    draft.population = 'all_stages';
    draft.scarpClass.pop();
    assert.equal(draftChanged(draft, confirmed), true);
    assert.equal(draftChanged(draft, null), false);
  });
});

describe('exact decimal adjustment and offset shortcut', () => {
  test('tenths are exact and retain fine typed precision', () => {
    const cases: readonly (readonly [string, -1 | 1, string])[] = [
      ['0.2', 1, '0.3'], ['0.3', -1, '0.2'],
      ['0.12345678901234', 1, '0.22345678901234'],
      ['01,20', -1, '1.1'], ['0.05', -1, '0'],
      ['', 1, '0.1'], ['', -1, '0'], ['5.0135', 1, '5.1135'],
    ];
    for (const [raw, direction, expected] of cases) assert.equal(stepDecimal(raw, direction), expected, raw);
  });

  test('invalid and unrepresentable changes preserve input instead of rounding', () => {
    for (const raw of ['-', '1e3', '.123456789012345', '9999999999999999', '9.99999999999999']) {
      assert.equal(stepDecimal(raw, 1), raw, raw);
    }
  });

  test('the shared cap rounds down within every selected geometric window', () => {
    const max = 5.0135;
    const value = offsetShortcut([40, 30], max);
    assert.equal(value, '2.5');
    for (const window of convertWindows(Number(value), [30, 40])) {
      assert.equal(rangeFlag(window, { max, recordingStep: 0.0001 }), 'in_range');
    }
    assert.equal(offsetShortcut([40], max), '3.22');
    assert.equal(offsetShortcut([30], 5), '2.5');
    assert.equal(offsetShortcut([30], 0), '0');
    assert.equal(offsetShortcut([30], 2000), '1000');
  });

  test('each angle’s coverage limit is rounded down to cents', () => {
    const limits = [20, 30, 40, 45, 50, 60, 70].map(dip => coverageLimit(dip, 5.0135).toFixed(2));
    assert.deepEqual(limits, ['1.71', '2.50', '3.22', '3.54', '3.84', '4.34', '4.71']);
    assert.equal(offsetShortcut([30], 5.0135), '2.5');
    assert.equal(offsetShortcut([45], 5.0135), '3.54');
  });

  test('no shortcut is offered for an invalid angle, limit or entry', () => {
    assert.equal(offsetShortcut([], 5), null);
    for (const dip of [NaN, Infinity, -20, 0, 999]) assert.equal(offsetShortcut([dip], 5), null);
    for (const max of [NaN, Infinity, -1, 3000, Number.MAX_VALUE]) assert.equal(offsetShortcut([30], max), null);
  });
});

describe('sample inputs (guided DDD §§9.1, 10.1)', () => {
  const EXPECTED = {
    illustrative: {
      faultDip: [30, 40], depth: [5], density: ['Dense'], strength: 'Strong', offsetMax: '3', slipMin: '3', slipMax: '5',
      members: [['fault_dip', 30, /30° fault angle/], ['fault_dip', 40, /40° fault angle/], ['depth', 5, /5 m sediment depth/], ['density', 'Dense', /Dense sediment density/]],
    },
    kern: {
      faultDip: [60, 70], depth: [10], density: ['Medium'], strength: 'Moderate', offsetMax: '1.3', slipMin: '1.6', slipMax: '1.9',
      members: [['fault_dip', 60, /60° fault angle/], ['fault_dip', 70, /70° fault angle/], ['depth', 10, /10 m sediment depth/], ['density', 'Medium', /Medium sediment density/]],
    },
  } as const;

  for (const id of ['illustrative', 'kern'] as const) {
    const expected = EXPECTED[id];

    test(`the ${id} sample is complete, valid, canonical, and offset-mode`, () => {
      const sample = sampleDraft(manifest, id);
      assert.deepEqual(sample.faultDip, expected.faultDip);
      assert.deepEqual(sample.depth, expected.depth);
      assert.deepEqual(sample.density, expected.density);
      assert.deepEqual(sample.sediment.map(pair => sedimentGroup(pair.set) + ': ' + pair.sedimentStrength),
        [`Layered sediment: ${expected.strength}`, `Uniform sediment: ${expected.strength}`]);
      assert.equal(sample.mode, 'offset');
      assert.equal(sample.offsetMax, expected.offsetMax);
      const judged = validateDraft(sample, manifest);
      assert.deepEqual(judged.issues, []);
      assert.ok(judged.scenario);
      // The editable sample is already in the scenario's canonical order.
      assert.deepEqual(judged.scenario.faultDip, sample.faultDip);
      assert.deepEqual(judged.scenario.depth, sample.depth);
      assert.deepEqual(judged.scenario.density, sample.density);
      assert.deepEqual(judged.scenario.sediment, sample.sediment);
      assert.deepEqual([...sample.sediment].sort(compareSedimentPairs), sample.sediment);
      assert.deepEqual(judged.scenario.window, { mode: 'offset', offsetMax: expected.offsetMax });
    });

    test(`the ${id} sample prefills both movement modes and keeps fresh population and scarp classes`, () => {
      const sample = sampleDraft(manifest, id), fresh = freshDraft(manifest);
      // Both modes prefill (guided DDD §10.3); offset stays active.
      assert.equal(sample.slipMin, expected.slipMin);
      assert.equal(sample.slipMax, expected.slipMax);
      const slip = validateDraft({ ...sample, mode: 'slip' }, manifest);
      assert.deepEqual(slip.issues, []);
      assert.deepEqual(slip.scenario?.window, { mode: 'slip', min: expected.slipMin, max: expected.slipMax });
      assert.equal(sample.population, fresh.population);
      assert.deepEqual(sample.scarpClass, fresh.scarpClass);
      assert.equal(draftChanged(sample, fresh), true);
      // Each call returns independent arrays.
      const other = sampleDraft(manifest, id);
      assert.notEqual(other.sediment[0], sample.sediment[0]);
      other.faultDip.push(20);
      assert.deepEqual(sampleDraft(manifest, id).faultDip, expected.faultDip);
    });

    test(`a missing ${id} member throws instead of shrinking the sample`, () => {
      const without = (column: 'fault_dip' | 'depth' | 'density', value: number | string): Manifest => ({
        ...manifest,
        trialColumns: {
          ...manifest.trialColumns,
          [column]: (manifest.trialColumns[column] as readonly (number | string)[]).filter(v => v !== value),
        },
      });
      for (const [column, value, message] of expected.members) assert.throws(() => sampleDraft(without(column, value), id), message);
      for (const group of ['Uniform', 'Layered']) {
        const pruned: Manifest = {
          ...manifest,
          armStrengthStates: manifest.armStrengthStates.filter(pair =>
            !(sedimentGroup(pair.set) === `${group} sediment` && pair.sedimentStrength === expected.strength)),
        };
        assert.throws(() => sampleDraft(pruned, id), new RegExp(`${group}: ${expected.strength}`));
      }
      // A release whose recorded slip stops below the window refuses the sample.
      const short: Manifest = { ...manifest, slipWindowBounds: { ...manifest.slipWindowBounds, max: 1.5 } };
      assert.throws(() => sampleDraft(short, id), new RegExp(`${expected.slipMin}–${expected.slipMax} m of fault slip`));
    });

    test(`the ${id} fill stands until the first draft edit, a mode switch excepted`, () => {
      const fill = sampleDraft(manifest, id);
      assert.equal(holdsSample(cloneDraft(fill), fill), true);
      assert.equal(holdsSample({ ...cloneDraft(fill), mode: 'slip' }, fill), true);
      // Set order is not an edit; any value change is, the inactive mode's included.
      assert.equal(holdsSample({ ...cloneDraft(fill), faultDip: [...fill.faultDip].reverse() }, fill), true);
      for (const edit of [
        { faultDip: fill.faultDip.slice(1) }, { depth: [] }, { density: [] }, { sediment: fill.sediment.slice(1) },
        { offsetMax: `${fill.offsetMax}0` }, { slipMin: '0' }, { slipMax: '2' },
        { population: 'one_state_per_trial' as const }, { scarpClass: fill.scarpClass.slice(1) },
      ]) assert.equal(holdsSample({ ...cloneDraft(fill), ...edit }, fill), false, JSON.stringify(edit));
      assert.equal(holdsSample(freshDraft(manifest), fill), false);
    });

    test(`each ${id} annotation stands only while its own control holds the sample's value`, () => {
      const fill = sampleDraft(manifest, id);
      const fields = ['faultDip', 'depth', 'density', 'sediment', 'offsetMax', 'slip'] as const;
      for (const field of fields) assert.equal(fieldHoldsSample(cloneDraft(fill), fill, field), true, field);
      // A mode switch and set order change no control's value.
      for (const field of fields) assert.equal(fieldHoldsSample({ ...cloneDraft(fill), mode: 'slip', faultDip: [...fill.faultDip].reverse(), sediment: [...fill.sediment].reverse() }, fill, field), true, field);
      const edits: [typeof fields[number], Partial<typeof fill>][] = [
        ['faultDip', { faultDip: fill.faultDip.slice(1) }], ['faultDip', { faultDip: [...fill.faultDip, 50] }],
        ['depth', { depth: [] }], ['density', { density: [] }], ['sediment', { sediment: fill.sediment.slice(1) }],
        ['offsetMax', { offsetMax: `${fill.offsetMax}.0` }], ['offsetMax', { offsetMax: '' }],
        ['slip', { slipMin: '0' }], ['slip', { slipMax: '2' }],
      ];
      for (const [field, edit] of edits) {
        const edited = { ...cloneDraft(fill), ...edit };
        assert.equal(fieldHoldsSample(edited, fill, field), false, JSON.stringify(edit));
        // Every other control's annotation stays.
        for (const other of fields.filter(f => f !== field)) assert.equal(fieldHoldsSample(edited, fill, other), true, `${other} after ${JSON.stringify(edit)}`);
      }
      // Restoring the sample's value brings it back: the value is the sample's again.
      assert.equal(fieldHoldsSample({ ...cloneDraft(fill), faultDip: [...fill.faultDip] }, fill, 'faultDip'), true);
    });
  }

  test('the two samples differ and neither builder depends on the other', () => {
    assert.equal(draftChanged(sampleDraft(manifest, 'illustrative'), sampleDraft(manifest, 'kern')), true);
    // Removing a Kern-only member leaves the illustrative builder intact, and vice versa.
    const no70: Manifest = { ...manifest, trialColumns: { ...manifest.trialColumns, fault_dip: manifest.trialColumns.fault_dip.filter(v => v !== 70) } };
    assert.deepEqual(sampleDraft(no70, 'illustrative').faultDip, [30, 40]);
    const no30: Manifest = { ...manifest, trialColumns: { ...manifest.trialColumns, fault_dip: manifest.trialColumns.fault_dip.filter(v => v !== 30) } };
    assert.deepEqual(sampleDraft(no30, 'kern').faultDip, [60, 70]);
  });
});

describe('sample identifiers', () => {
  test('isSampleId accepts exactly the named samples', () => {
    assert.equal(isSampleId('illustrative'), true);
    assert.equal(isSampleId('kern'), true);
    for (const other of [undefined, null, '', 'Kern', 'toString', '__proto__', 'constructor', 1]) assert.equal(isSampleId(other), false);
  });
});
