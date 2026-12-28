export { buildLPS, kmpSearch } from "./kmp.js";
export { rabinKarpSearch } from "./rabin-karp.js";
export { computeZArray, zAlgorithmSearch } from "./z-algorithm.js";
export { manacherLongestPalindrome } from "./manacher.js";

export const STRING_ALGORITHMS = [
  { id: "kmp", name: "Knuth-Morris-Pratt (KMP)", timeComplexity: "O(n + m)", spaceComplexity: "O(m)" },
  { id: "rabin-karp", name: "Rabin-Karp", timeComplexity: "O(n + m) avg", spaceComplexity: "O(1)" },
  { id: "z-algorithm", name: "Z-Algorithm", timeComplexity: "O(n + m)", spaceComplexity: "O(n + m)" },
  { id: "manacher", name: "Manacher's Algorithm", timeComplexity: "O(n)", spaceComplexity: "O(n)" },
];
