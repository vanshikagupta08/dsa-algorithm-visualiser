import test from "node:test";
import assert from "node:assert/strict";
import {
  fibonacciDP,
  knapsack01,
  longestCommonSubsequence,
  coinChangeMin,
  coinChangeWays,
  editDistance,
  longestIncreasingSubsequence,
} from "../src/algorithms/dp/index.js";

test("dp/fibonacciDP computes values and records steps", () => {
  assert.equal(fibonacciDP(0).result, 0);
  assert.equal(fibonacciDP(1).result, 1);
  const res = fibonacciDP(10);
  assert.equal(res.result, 55);
  assert.equal(res.table.length, 11);
  assert.ok(res.steps.length > 5);
});

test("dp/knapsack01 finds optimal value and selected items", () => {
  const items = [
    { weight: 1, value: 1 },
    { weight: 3, value: 4 },
    { weight: 4, value: 5 },
    { weight: 5, value: 7 },
  ];
  const res = knapsack01(items, 7);
  assert.equal(res.maxValue, 9);
  assert.deepEqual(res.selectedIndices, [1, 2]);
  assert.ok(res.steps.length > 0);
});

test("dp/longestCommonSubsequence returns length and subsequence", () => {
  const res = longestCommonSubsequence("ABCBDAB", "BDCABA");
  assert.equal(res.length, 4);
  assert.equal(res.subsequence.length, 4);
  assert.ok(res.steps.length > 0);
});

test("dp/coinChangeMin and coinChangeWays solve correctly", () => {
  assert.equal(coinChangeMin([1, 2, 5], 11).minCoins, 3);
  assert.equal(coinChangeMin([2], 3).minCoins, -1);
  assert.equal(coinChangeWays([1, 2, 5], 5).ways, 4);
});

test("dp/editDistance computes Levenshtein distance", () => {
  assert.equal(editDistance("kitten", "sitting").distance, 3);
  assert.equal(editDistance("flaw", "lawn").distance, 2);
});

test("dp/longestIncreasingSubsequence returns length and subsequence", () => {
  const res = longestIncreasingSubsequence([10, 9, 2, 5, 3, 7, 101, 18]);
  assert.equal(res.length, 4);
  assert.equal(res.subsequence.length, 4);
  assert.ok(res.steps.length > 0);
});
