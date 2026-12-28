export { solveNQueens, N_QUEENS_PSEUDOCODE } from "./n-queens.js";
export { solveSudoku, SUDOKU_PSEUDOCODE } from "./sudoku.js";
export { generateSubsets } from "./subsets.js";
export { generatePermutations } from "./permutations.js";
export { wordSearch } from "./word-search.js";
export { ratInMaze } from "./rat-in-maze.js";

export const BACKTRACKING_ALGORITHMS = [
  { id: "n-queens", name: "N-Queens", timeComplexity: "O(n!)", spaceComplexity: "O(n)" },
  { id: "sudoku", name: "Sudoku Solver", timeComplexity: "O(9^(n*n))", spaceComplexity: "O(n*n)" },
  { id: "subsets", name: "Subsets Generator", timeComplexity: "O(n * 2^n)", spaceComplexity: "O(n)" },
  { id: "permutations", name: "Permutations Generator", timeComplexity: "O(n * n!)", spaceComplexity: "O(n)" },
  { id: "word-search", name: "Word Search", timeComplexity: "O(m * n * 4^L)", spaceComplexity: "O(L)" },
  { id: "rat-in-maze", name: "Rat in a Maze", timeComplexity: "O(4^(n^2))", spaceComplexity: "O(n^2)" },
];
