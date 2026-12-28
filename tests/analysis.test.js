import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectBigO,
  INPUT_DISTRIBUTIONS,
  benchmarkAlgorithm,
} from '../src/analysis/benchmark.js';
import { traceFibonacci } from '../src/analysis/recursion-tracer.js';
import {
  HEURISTICS,
  dijkstraGrid,
  aStarGrid,
  bellmanFord,
} from '../src/algorithms/pathfinding/weighted.js';
import { SORTING_ALGORITHMS } from '../src/algorithms/sorting/index.js';

test('detectBigO identifies quadratic growth accurately', () => {
  const points = [10, 20, 40, 80, 160].map((n) => ({ n, y: n * n }));
  const result = detectBigO(points);
  assert.equal(result.best.label, 'O(n^2)');
  assert.ok(result.best.r2 > 0.99);
});

test('INPUT_DISTRIBUTIONS generate expected lengths and properties', () => {
  const sorted = INPUT_DISTRIBUTIONS.sorted(10);
  const rev = INPUT_DISTRIBUTIONS.reverseSorted(10);
  const dup = INPUT_DISTRIBUTIONS.allDuplicates(10);
  assert.equal(sorted[0], 1);
  assert.equal(rev[0], 10);
  assert.ok(dup.every((x) => x === 42));
});

test('benchmarkAlgorithm runs across sizes and returns Big-O fit', () => {
  const res = benchmarkAlgorithm(
    (arr) => SORTING_ALGORITHMS.bubble.run(arr),
    [5, 10, 15, 20],
    'reverseSorted'
  );
  assert.equal(res.points.length, 4);
  assert.ok(res.fit.best.r2 >= 0);
});

test('traceFibonacci shows memoization dramatically reduces calls', () => {
  const naive = traceFibonacci(7, false);
  const memo = traceFibonacci(7, true);
  assert.equal(naive.value, 13);
  assert.equal(memo.value, 13);
  assert.ok(memo.totalCalls < naive.totalCalls);
  assert.ok(naive.overlappingCalls > 0);
});

test('weighted pathfinding (Dijkstra, A*, Bellman-Ford) works accurately', () => {
  const grid = Array.from({ length: 5 }, () => Array(5).fill(0));
  const d = dijkstraGrid(grid, [0, 0], [4, 4]);
  const a = aStarGrid(grid, [0, 0], [4, 4], HEURISTICS.euclidean);
  assert.equal(d.found, true);
  assert.equal(a.found, true);
  assert.equal(d.cost, a.cost);

  const bf = bellmanFord(
    3,
    [
      { u: 0, v: 1, weight: 4 },
      { u: 1, v: 2, weight: -2 },
    ],
    0
  );
  assert.equal(bf.hasNegativeCycle, false);
  assert.deepEqual(bf.dist, [0, 4, 2]);
});
