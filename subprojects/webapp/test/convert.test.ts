import assert from 'node:assert/strict';
import { test } from 'node:test';

import { convertWindows, rangeFlag, verticalFraction } from '../src/convert/convert';

test('1 m of vertical offset at 70° gives about 1.064 m of slip', () => {
  const [window] = convertWindows(1, [70]);
  assert.ok(Math.abs(window.hi - 1.064177772475912) < 1e-12);
});

test('3 m of vertical offset selects slip from zero up to a different limit for each dip', () => {
  const dips = Object.freeze([70, 40, 30, 50, 20, 60, 45]);
  const windows = convertWindows(3, dips);
  assert.deepEqual(windows.map((w) => w.faultDip), [20, 30, 40, 45, 50, 60, 70]);
  // Independent 3 / sin(dip) results, in metres. Keep full precision when selecting records.
  const expected = [8.771413200489262, 6, 4.667171480581238, 4.242640687119286, 3.916221867996836, 3.464101615137755, 3.1925333174277366];
  for (const [i, w] of windows.entries()) {
    assert.equal(w.lo, 0);
    assert.ok(Math.abs(w.hi - expected[i]) < 1e-12, `${w.faultDip}°: ${w.hi}`);
  }
});

test('the 30° and vertical cases preserve their exact proportions, including the upper bound', () => {
  assert.equal(verticalFraction(30), 0.5);
  assert.equal(verticalFraction(90), 1);
  const [shallow, vertical] = convertWindows(3, [30, 90]);
  assert.equal(shallow.hi, 6);
  assert.equal(vertical.hi, 3);
  const bounds = { max: 6, recordingStep: 0.0001 };
  assert.equal(rangeFlag(shallow, bounds), 'in_range');
  assert.equal(rangeFlag(convertWindows(3.00005, [30])[0], bounds), 'partly_out');
});

test('zero offset gives a point window, without a fitted intercept', () => {
  for (const w of convertWindows(0, [20, 30, 40, 45, 50, 60, 70])) {
    assert.deepEqual([w.lo, w.hi], [0, 0]);
  }
});

test('invalid dips cannot silently create a slip window', () => {
  for (const dip of [0, -30, 91, 180, Infinity, NaN]) {
    assert.throws(() => verticalFraction(dip));
    assert.throws(() => convertWindows(1, [30, dip]));
  }
});

test('negative or nonfinite offsets and overflow cannot create a slip window', () => {
  for (const offset of [-1, Infinity, NaN, Number.MAX_VALUE]) {
    assert.throws(() => convertWindows(offset, [30]));
  }
});
