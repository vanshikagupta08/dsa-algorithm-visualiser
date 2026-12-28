import { StepRecorder } from "../../core/step-recorder.js";

export const EDIT_DISTANCE_PSEUDOCODE = [
  "function editDistance(a, b):",
  "  initialize dp[i][0] = i and dp[0][j] = j",
  "  for i from 1 to a.length:",
  "    for j from 1 to b.length:",
  "      if a[i-1] == b[j-1]:",
  "        dp[i][j] = dp[i-1][j-1]",
  "      else:",
  "        dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])",
  "  return dp[m][n]",
];

function cloneTable(table) {
  return table.map((row) => [...row]);
}

export function editDistance(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  const recorder = new StepRecorder();

  for (let i = 0; i <= m; i += 1) dp[i][0] = i;
  for (let j = 0; j <= n; j += 1) dp[0][j] = j;

  recorder.record({
    table: cloneTable(dp),
    active: null,
    line: 1,
    message: "Initialize base row and column edit costs",
  });

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      recorder.comparisons += 1;
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
        recorder.record({
          table: cloneTable(dp),
          active: [i, j],
          dependencies: [[i - 1, j - 1]],
          line: 5,
          message: `Match '${a[i - 1]}' -> no cost (${dp[i][j]})`,
        });
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        recorder.record({
          table: cloneTable(dp),
          active: [i, j],
          dependencies: [
            [i - 1, j],
            [i, j - 1],
            [i - 1, j - 1],
          ],
          line: 7,
          message: `Edit '${a[i - 1]}' -> '${b[j - 1]}' costs ${dp[i][j]}`,
        });
      }
    }
  }

  return {
    distance: dp[m][n],
    table: dp,
    steps: recorder.getSteps(),
  };
}
