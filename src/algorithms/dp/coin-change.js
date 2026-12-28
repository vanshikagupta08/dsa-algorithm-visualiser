import { StepRecorder } from "../../core/step-recorder.js";

export const COIN_CHANGE_PSEUDOCODE = [
  "function coinChangeMin(coins, amount):",
  "  dp = new Array(amount + 1).fill(Infinity)",
  "  dp[0] = 0",
  "  for a from 1 to amount:",
  "    for coin of coins:",
  "      if coin <= a:",
  "        dp[a] = min(dp[a], dp[a - coin] + 1)",
  "  return dp[amount] === Infinity ? -1 : dp[amount]",
];

export function coinChangeMin(coins, amount) {
  if (amount < 0) {
    throw new RangeError("amount must be non-negative");
  }

  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  const recorder = new StepRecorder();

  recorder.record({
    table: [...dp],
    active: [0],
    line: 2,
    message: "Base case: 0 coins needed for amount 0",
  });

  for (let a = 1; a <= amount; a += 1) {
    for (const coin of coins) {
      recorder.comparisons += 1;
      if (coin <= a && dp[a - coin] !== Infinity) {
        const candidate = dp[a - coin] + 1;
        if (candidate < dp[a]) {
          dp[a] = candidate;
          recorder.record({
            table: [...dp],
            active: [a],
            dependencies: [a - coin],
            line: 6,
            message: `Amount ${a} using coin ${coin} -> ${dp[a]} coins`,
          });
        }
      }
    }
  }

  const result = dp[amount] === Infinity ? -1 : dp[amount];
  return {
    minCoins: result,
    table: dp,
    steps: recorder.getSteps(),
  };
}

export function coinChangeWays(coins, amount) {
  if (amount < 0) {
    throw new RangeError("amount must be non-negative");
  }

  const dp = new Array(amount + 1).fill(0);
  dp[0] = 1;
  const recorder = new StepRecorder();

  for (const coin of coins) {
    for (let a = coin; a <= amount; a += 1) {
      recorder.comparisons += 1;
      dp[a] += dp[a - coin];
      recorder.record({
        table: [...dp],
        active: [a],
        dependencies: [a - coin],
        line: 6,
        message: `Add ways using coin ${coin} for amount ${a} -> ${dp[a]}`,
      });
    }
  }

  return {
    ways: dp[amount],
    table: dp,
    steps: recorder.getSteps(),
  };
}
