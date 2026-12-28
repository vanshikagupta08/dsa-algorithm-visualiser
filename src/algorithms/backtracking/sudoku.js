import { StepRecorder } from "../../core/step-recorder.js";

export const SUDOKU_PSEUDOCODE = [
  "function solveSudoku(grid):",
  "  find next empty cell (r, c)",
  "  if none: return true",
  "  for num from 1 to 9:",
  "    if isValid(grid, r, c, num):",
  "      grid[r][c] = num",
  "      if solveSudoku(grid): return true",
  "      grid[r][c] = 0",
  "  return false",
];

function cloneGrid(grid) {
  return grid.map((row) => [...row]);
}

function isValid(grid, row, col, num) {
  for (let i = 0; i < 9; i += 1) {
    if (grid[row][i] === num || grid[i][col] === num) return false;
  }
  const br = Math.floor(row / 3) * 3;
  const bc = Math.floor(col / 3) * 3;
  for (let r = br; r < br + 3; r += 1) {
    for (let c = bc; c < bc + 3; c += 1) {
      if (grid[r][c] === num) return false;
    }
  }
  return true;
}

export function solveSudoku(inputGrid, { recordSteps = false } = {}) {
  const grid = cloneGrid(inputGrid);
  const recorder = new StepRecorder();

  function backtrack() {
    for (let r = 0; r < 9; r += 1) {
      for (let c = 0; c < 9; c += 1) {
        if (grid[r][c] === 0) {
          for (let num = 1; num <= 9; num += 1) {
            recorder.comparisons += 1;
            if (isValid(grid, r, c, num)) {
              grid[r][c] = num;
              recorder.swaps += 1;
              if (recordSteps) {
                recorder.record({
                  grid: cloneGrid(grid),
                  active: [r, c],
                  line: 5,
                  message: `Place ${num} at (${r}, ${c})`,
                });
              }
              if (backtrack()) return true;
              grid[r][c] = 0;
              if (recordSteps) {
                recorder.record({
                  grid: cloneGrid(grid),
                  active: [r, c],
                  line: 7,
                  message: `Reset (${r}, ${c})`,
                });
              }
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  const solved = backtrack();
  return { solved, grid, steps: recorder.getSteps() };
}
