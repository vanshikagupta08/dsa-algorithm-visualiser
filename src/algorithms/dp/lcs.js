import { StepRecorder } from "../../core/step-recorder.js";

export const LCS_PSEUDOCODE = [
  "function lcs(a, b):",
  "  dp = (a.length + 1) x (b.length + 1) filled with 0",
  "  for i from 1 to a.length:",
  "    for j from 1 to b.length:",
  "      if a[i-1] == b[j-1]:",
  "        dp[i][j] = dp[i-1][j-1] + 1",
  "      else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])",
  "  return dp[m][n] and reconstructed subsequence",
];

function cloneTable(table) {
  return table.map((row) => [...row]);
}

export function longestCommonSubsequence(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  const recorder = new StepRecorder();

  recorder.record({
    table: cloneTable(dp),
    active: null,
    line: 1,
    message: "Initialize LCS table",
  });

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      recorder.comparisons += 1;
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
        recorder.record({
          table: cloneTable(dp),
          active: [i, j],
          dependencies: [[i - 1, j - 1]],
          line: 5,
          message: `Match '${a[i - 1]}' at (${i - 1}, ${j - 1}) -> ${dp[i][j]}`,
        });
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        recorder.record({
          table: cloneTable(dp),
          active: [i, j],
          dependencies: [
            [i - 1, j],
            [i, j - 1],
          ],
          line: 6,
          message: `Mismatch '${a[i - 1]}' vs '${b[j - 1]}' -> ${dp[i][j]}`,
        });
      }
    }
  }

  let i = m;
  let j = n;
  const chars = [];
  while (i > 0 && j > 0) {
    if (a[i - 1] === b[j - 1]) {
      chars.push(a[i - 1]);
      i -= 1;
      j -= 1;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i -= 1;
    } else {
      j -= 1;
    }
  }
  chars.reverse();

  return {
    length: dp[m][n],
    subsequence: chars.join(""),
    table: dp,
    steps: recorder.getSteps(),
  };
}
