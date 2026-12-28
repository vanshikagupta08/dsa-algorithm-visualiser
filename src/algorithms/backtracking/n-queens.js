import { StepRecorder } from "../../core/step-recorder.js";

export const N_QUEENS_PSEUDOCODE = [
  "function solveNQueens(n):",
  "  backtrack(row):",
  "    if row == n: record solution",
  "    for col from 0 to n - 1:",
  "      if isSafe(row, col):",
  "        place queen at (row, col)",
  "        backtrack(row + 1)",
  "        remove queen from (row, col)",
];

export function solveNQueens(n = 4, { findAll = false } = {}) {
  const recorder = new StepRecorder();
  const cols = new Set();
  const diag1 = new Set();
  const diag2 = new Set();
  const board = new Array(n).fill(-1);
  const solutions = [];

  function backtrack(row) {
    if (row === n) {
      solutions.push([...board]);
      recorder.record({
        board: [...board],
        active: null,
        line: 2,
        message: `Found solution #${solutions.length}`,
      });
      return !findAll;
    }

    for (let col = 0; col < n; col += 1) {
      recorder.comparisons += 1;
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) {
        continue;
      }

      board[row] = col;
      cols.add(col);
      diag1.add(row - col);
      diag2.add(row + col);
      recorder.swaps += 1;
      recorder.record({
        board: [...board],
        active: [row, col],
        line: 5,
        message: `Place queen at (${row}, ${col})`,
      });

      if (backtrack(row + 1) && !findAll) {
        return true;
      }

      board[row] = -1;
      cols.delete(col);
      diag1.delete(row - col);
      diag2.delete(row + col);
      recorder.record({
        board: [...board],
        active: [row, col],
        line: 7,
        message: `Backtrack queen from (${row}, ${col})`,
      });
    }
    return false;
  }

  backtrack(0);
  return { solutions, count: solutions.length, steps: recorder.getSteps() };
}
