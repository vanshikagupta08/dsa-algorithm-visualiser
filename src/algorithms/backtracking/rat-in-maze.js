import { StepRecorder } from "../../core/step-recorder.js";

export function ratInMaze(maze) {
  const n = maze.length;
  const recorder = new StepRecorder();
  const visited = Array.from({ length: n }, () => new Array(n).fill(false));
  const path = [];

  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= n || c >= n || maze[r][c] === 0 || visited[r][c]) {
      recorder.comparisons += 1;
      return false;
    }

    visited[r][c] = true;
    path.push([r, c]);
    recorder.record({ active: [r, c], path: [...path], message: `Visit (${r}, ${c})` });

    if (r === n - 1 && c === n - 1) return true;

    if (dfs(r + 1, c) || dfs(r, c + 1) || dfs(r - 1, c) || dfs(r, c - 1)) {
      return true;
    }

    path.pop();
    recorder.record({ active: [r, c], path: [...path], message: `Dead end at (${r}, ${c}), backtrack` });
    return false;
  }

  const found = n > 0 && dfs(0, 0);
  return { found, path: found ? path : [], steps: recorder.getSteps() };
}
