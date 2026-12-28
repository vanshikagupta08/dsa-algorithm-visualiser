export { fibonacciDP, FIBONACCI_PSEUDOCODE } from "./fibonacci.js";
export { knapsack01, KNAPSACK_PSEUDOCODE } from "./knapsack.js";
export { longestCommonSubsequence, LCS_PSEUDOCODE } from "./lcs.js";
export { coinChangeMin, coinChangeWays, COIN_CHANGE_PSEUDOCODE } from "./coin-change.js";
export { editDistance, EDIT_DISTANCE_PSEUDOCODE } from "./edit-distance.js";
export { longestIncreasingSubsequence, LIS_PSEUDOCODE } from "./lis.js";

export const DP_ALGORITHMS = [
  { id: "fibonacci-dp", name: "Fibonacci (DP)", timeComplexity: "O(n)", spaceComplexity: "O(n)" },
  { id: "knapsack-01", name: "0/1 Knapsack", timeComplexity: "O(n * W)", spaceComplexity: "O(n * W)" },
  { id: "lcs", name: "Longest Common Subsequence", timeComplexity: "O(m * n)", spaceComplexity: "O(m * n)" },
  { id: "coin-change", name: "Coin Change", timeComplexity: "O(n * amount)", spaceComplexity: "O(amount)" },
  { id: "edit-distance", name: "Edit Distance", timeComplexity: "O(m * n)", spaceComplexity: "O(m * n)" },
  { id: "lis", name: "Longest Increasing Subsequence", timeComplexity: "O(n^2)", spaceComplexity: "O(n)" },
];
