import { StepRecorder } from "../../core/step-recorder.js";

export const FIBONACCI_PSEUDOCODE = [
  "function fibonacciDP(n):",
  "  dp = new Array(n + 1).fill(0)",
  "  dp[1] = 1",
  "  for i from 2 to n:",
  "    dp[i] = dp[i - 1] + dp[i - 2]",
  "  return dp[n]",
];

export function fibonacciDP(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("n must be a non-negative integer");
  }

  const recorder = new StepRecorder();
  if (n === 0) {
    recorder.record({ table: [0], active: [0], line: 5, value: 0 });
    return { result: 0, table: [0], steps: recorder.getSteps() };
  }

  const dp = new Array(n + 1).fill(0);
  dp[1] = 1;
  recorder.record({ table: [...dp], active: [0, 1], line: 2, message: "Initialize base cases" });

  for (let i = 2; i <= n; i += 1) {
    recorder.comparisons += 1;
    dp[i] = dp[i - 1] + dp[i - 2];
    recorder.record({
      table: [...dp],
      active: [i],
      dependencies: [i - 1, i - 2],
      line: 4,
      message: `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i]}`,
    });
  }

  recorder.record({
    table: [...dp],
    active: [n],
    line: 5,
    message: `Result: ${dp[n]}`,
  });

  return {
    result: dp[n],
    table: dp,
    steps: recorder.getSteps(),
  };
}
