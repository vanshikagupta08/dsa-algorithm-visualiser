import test from 'node:test';
import assert from 'node:assert/strict';
import { SORTING_ALGORITHMS } from '../src/algorithms/sorting/index.js';

const SAMPLES = [
  [],
  [1],
  [5, 3, 8, 4, 2],
  [42, 17, 9, 100, 3, 55, 17, 1],
  [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
];

for (const [id, algo] of Object.entries(SORTING_ALGORITHMS)) {
  test(`sorting/${id} sorts arrays correctly and records steps`, () => {
    for (const sample of SAMPLES) {
      const expected = [...sample].sort((a, b) => a - b);
      const result = algo.run(sample);
      assert.deepEqual(result.sorted, expected);
      assert.ok(Array.isArray(result.steps));
      assert.ok(result.steps.length >= 1);
    }
  });
}
