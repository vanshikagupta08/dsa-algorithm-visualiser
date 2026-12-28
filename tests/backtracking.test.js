import test from "node:test";
import assert from "node:assert/strict";
import {
  solveNQueens,
  solveSudoku,
  generateSubsets,
  generatePermutations,
  wordSearch,
  ratInMaze,
} from "../src/algorithms/backtracking/index.js";

test("backtracking/solveNQueens finds all solutions for n=4", () => {
  const res = solveNQueens(4, { findAll: true });
  assert.equal(res.count, 2);
  assert.ok(res.steps.length > 0);
});

test("backtracking/solveSudoku solves a valid puzzle", () => {
  const puzzle = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9],
  ];
  const res = solveSudoku(puzzle);
  assert.equal(res.solved, true);
  assert.equal(res.grid[0][2], 4);
});

test("backtracking/generateSubsets produces 2^n subsets", () => {
  const res = generateSubsets([1, 2, 3]);
  assert.equal(res.count, 8);
});

test("backtracking/generatePermutations produces n! permutations", () => {
  const res = generatePermutations([1, 2, 3]);
  assert.equal(res.count, 6);
});

test("backtracking/wordSearch locates words on board", () => {
  const board = [
    ["A", "B", "C", "E"],
    ["S", "F", "C", "S"],
    ["A", "D", "E", "E"],
  ];
  assert.equal(wordSearch(board, "ABCCED").found, true);
  assert.equal(wordSearch(board, "ABCB").found, false);
});

test("backtracking/ratInMaze finds valid path", () => {
  const maze = [
    [1, 0, 0, 0],
    [1, 1, 0, 1],
    [0, 1, 0, 0],
    [1, 1, 1, 1],
  ];
  const res = ratInMaze(maze);
  assert.equal(res.found, true);
  assert.deepEqual(res.path[0], [0, 0]);
  assert.deepEqual(res.path.at(-1), [3, 3]);
});
