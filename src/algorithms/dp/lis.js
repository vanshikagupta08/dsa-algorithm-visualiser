import { StepRecorder } from "../../core/step-recorder.js";

export const LIS_PSEUDOCODE = [
  "function longestIncreasingSubsequence(nums):",
  "  dp = new Array(n).fill(1), prev = new Array(n).fill(-1)",
  "  for i from 1 to n - 1:",
  "    for j from 0 to i - 1:",
  "      if nums[j] < nums[i] and dp[j] + 1 > dp[i]:",
  "        dp[i] = dp[j] + 1; prev[i] = j",
  "  return max(dp) and reconstructed subsequence",
];

export function longestIncreasingSubsequence(nums) {
  const n = nums.length;
  const recorder = new StepRecorder();
  if (n === 0) {
    return { length: 0, subsequence: [], table: [], steps: [] };
  }

  const dp = new Array(n).fill(1);
  const prev = new Array(n).fill(-1);
  let bestIdx = 0;

  recorder.record({
    table: [...dp],
    active: [0],
    line: 1,
    message: "Every single element forms an LIS of length 1",
  });

  for (let i = 1; i < n; i += 1) {
    for (let j = 0; j < i; j += 1) {
      recorder.comparisons += 1;
      if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        prev[i] = j;
        recorder.record({
          table: [...dp],
          active: [i],
          dependencies: [j],
          line: 5,
          message: `Extend LIS ending at ${j} (${nums[j]}) to ${i} (${nums[i]}) -> ${dp[i]}`,
        });
      }
    }
    if (dp[i] > dp[bestIdx]) {
      bestIdx = i;
    }
  }

  const subsequence = [];
  for (let cur = bestIdx; cur !== -1; cur = prev[cur]) {
    subsequence.push(nums[cur]);
  }
  subsequence.reverse();

  return {
    length: dp[bestIdx],
    subsequence,
    table: dp,
    steps: recorder.getSteps(),
  };
}
