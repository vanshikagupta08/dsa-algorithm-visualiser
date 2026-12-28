import { StepRecorder } from "../../core/step-recorder.js";

export const KNAPSACK_PSEUDOCODE = [
  "function knapsack01(items, capacity):",
  "  dp = (n + 1) x (capacity + 1) filled with 0",
  "  for i from 1 to n:",
  "    for w from 0 to capacity:",
  "      if items[i-1].weight <= w:",
  "        dp[i][w] = max(dp[i-1][w], val + dp[i-1][w - weight])",
  "      else: dp[i][w] = dp[i-1][w]",
  "  return dp[n][capacity] and selected items",
];

function cloneTable(table) {
  return table.map((row) => [...row]);
}

export function knapsack01(items, capacity) {
  const n = items.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0));
  const recorder = new StepRecorder();

  recorder.record({
    table: cloneTable(dp),
    active: null,
    line: 1,
    message: "Initialize DP table with zeros",
  });

  for (let i = 1; i <= n; i += 1) {
    const { weight, value } = items[i - 1];
    for (let w = 0; w <= capacity; w += 1) {
      recorder.comparisons += 1;
      if (weight <= w) {
        const exclude = dp[i - 1][w];
        const include = value + dp[i - 1][w - weight];
        dp[i][w] = Math.max(exclude, include);
        recorder.record({
          table: cloneTable(dp),
          active: [i, w],
          dependencies: [
            [i - 1, w],
            [i - 1, w - weight],
          ],
          line: 5,
          message: `Item ${i} (w=${weight}, v=${value}), cap=${w}: max(${exclude}, ${include}) = ${dp[i][w]}`,
        });
      } else {
        dp[i][w] = dp[i - 1][w];
        recorder.record({
          table: cloneTable(dp),
          active: [i, w],
          dependencies: [[i - 1, w]],
          line: 6,
          message: `Item ${i} too heavy for cap=${w}, carry over ${dp[i][w]}`,
        });
      }
    }
  }

  const selectedIndices = [];
  let remaining = capacity;
  for (let i = n; i >= 1; i -= 1) {
    if (dp[i][remaining] !== dp[i - 1][remaining]) {
      selectedIndices.push(i - 1);
      remaining -= items[i - 1].weight;
    }
  }
  selectedIndices.reverse();

  return {
    maxValue: dp[n][capacity],
    selectedIndices,
    table: dp,
    steps: recorder.getSteps(),
  };
}
