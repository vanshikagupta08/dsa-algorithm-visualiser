import { StepRecorder } from "../../core/step-recorder.js";

export function wordSearch(board, word) {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;
  const recorder = new StepRecorder();
  const visited = Array.from({ length: rows }, () => new Array(cols).fill(false));
  const path = [];

  function dfs(r, c, idx) {
    if (idx === word.length) return true;
    if (r < 0 || c < 0 || r >= rows || c >= cols) return false;
    if (visited[r][c] || board[r][c] !== word[idx]) {
      recorder.comparisons += 1;
      return false;
    }

    visited[r][c] = true;
    path.push([r, c]);
    recorder.record({ active: [r, c], path: [...path], message: `Match '${word[idx]}' at (${r}, ${c})` });

    const found =
      dfs(r + 1, c, idx + 1) ||
      dfs(r - 1, c, idx + 1) ||
      dfs(r, c + 1, idx + 1) ||
      dfs(r, c - 1, idx + 1);

    if (found) return true;

    visited[r][c] = false;
    path.pop();
    recorder.record({ active: [r, c], path: [...path], message: `Backtrack from (${r}, ${c})` });
    return false;
  }

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (dfs(r, c, 0)) {
        return { found: true, path, steps: recorder.getSteps() };
      }
    }
  }

  return { found: false, path: [], steps: recorder.getSteps() };
}
