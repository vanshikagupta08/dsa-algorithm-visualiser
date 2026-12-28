import test from "node:test";
import assert from "node:assert/strict";
import {
  kmpSearch,
  rabinKarpSearch,
  zAlgorithmSearch,
  manacherLongestPalindrome,
} from "../src/algorithms/strings/index.js";

test("strings/kmpSearch finds all pattern occurrences", () => {
  const res = kmpSearch("ABABDABACDABABCABAB", "ABABCABAB");
  assert.deepEqual(res.matches, [10]);
  assert.ok(res.steps.length > 0);
});

test("strings/rabinKarpSearch finds all occurrences", () => {
  const res = rabinKarpSearch("GEEKS FOR GEEKS", "GEEK");
  assert.deepEqual(res.matches, [0, 10]);
});

test("strings/zAlgorithmSearch finds all occurrences", () => {
  const res = zAlgorithmSearch("aaaaa", "aa");
  assert.deepEqual(res.matches, [0, 1, 2, 3]);
});

test("strings/manacherLongestPalindrome finds longest palindrome", () => {
  const res = manacherLongestPalindrome("babad");
  assert.equal(res.length, 3);
  assert.ok(res.palindrome === "bab" || res.palindrome === "aba");
});
