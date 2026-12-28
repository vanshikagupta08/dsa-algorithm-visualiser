import test from 'node:test';
import assert from 'node:assert/strict';
import { SEARCHING_ALGORITHMS } from '../src/algorithms/searching/index.js';

const SORTED = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];

for (const [id, algo] of Object.entries(SEARCHING_ALGORITHMS)) {
  test(`searching/${id} finds existing and missing targets`, () => {
    assert.equal(algo.run(SORTED, 23).index, 5);
    assert.equal(algo.run(SORTED, 2).index, 0);
    assert.equal(algo.run(SORTED, 91).index, SORTED.length - 1);
    assert.equal(algo.run(SORTED, 999).index, -1);
    assert.equal(algo.run([], 10).index, -1);
  });
}
