const DIRS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

const keyOf = (r, c) => `${r},${c}`;

function reconstructPath(parent, end) {
  const path = [];
  let curr = end;
  while (curr) {
    path.push(curr);
    curr = parent.get(keyOf(curr[0], curr[1]));
  }
  return path.reverse();
}

export function createGrid(rows = 18, cols = 32) {
  return Array.from({ length: rows }, () => Array(cols).fill(0));
}

export function generateRandomMaze(rows, cols, density = 0.28, start = [2, 2], end = [rows - 3, cols - 3]) {
  const grid = createGrid(rows, cols);
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if ((r === start[0] && c === start[1]) || (r === end[0] && c === end[1])) continue;
      if (Math.random() < density) grid[r][c] = 1;
    }
  }
  return grid;
}

export const PATHFINDING_ALGORITHMS = {
  bfs: {
    id: 'bfs',
    name: 'Breadth-First Search (BFS)',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    weighted: false,
    run(grid, start, end) {
      const rows = grid.length;
      const cols = grid[0].length;
      const queue = [start];
      const visited = new Set([keyOf(start[0], start[1])]);
      const visitedOrder = [];
      const parent = new Map();

      while (queue.length > 0) {
        const [r, c] = queue.shift();
        visitedOrder.push([r, c]);
        if (r === end[0] && c === end[1]) {
          return { visitedOrder, path: reconstructPath(parent, end), found: true };
        }
        for (const [dr, dc] of DIRS) {
          const nr = r + dr;
          const nc = c + dc;
          const k = keyOf(nr, nc);
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] !== 1 && !visited.has(k)) {
            visited.add(k);
            parent.set(k, [r, c]);
            queue.push([nr, nc]);
          }
        }
      }
      return { visitedOrder, path: [], found: false };
    },
  },

  dfs: {
    id: 'dfs',
    name: 'Depth-First Search (DFS)',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    weighted: false,
    run(grid, start, end) {
      const rows = grid.length;
      const cols = grid[0].length;
      const stack = [start];
      const visited = new Set();
      const visitedOrder = [];
      const parent = new Map();

      while (stack.length > 0) {
        const [r, c] = stack.pop();
        const k = keyOf(r, c);
        if (visited.has(k)) continue;
        visited.add(k);
        visitedOrder.push([r, c]);
        if (r === end[0] && c === end[1]) {
          return { visitedOrder, path: reconstructPath(parent, end), found: true };
        }
        for (const [dr, dc] of DIRS) {
          const nr = r + dr;
          const nc = c + dc;
          const nk = keyOf(nr, nc);
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] !== 1 && !visited.has(nk)) {
            if (!parent.has(nk)) parent.set(nk, [r, c]);
            stack.push([nr, nc]);
          }
        }
      }
      return { visitedOrder, path: [], found: false };
    },
  },

  astar: {
    id: 'astar',
    name: 'A* Search',
    complexity: { time: 'O(E log V)', space: 'O(V)' },
    weighted: true,
    run(grid, start, end) {
      const rows = grid.length;
      const cols = grid[0].length;
      const h = (r, c) => Math.abs(r - end[0]) + Math.abs(c - end[1]);
      const startKey = keyOf(start[0], start[1]);
      const gScore = new Map([[startKey, 0]]);
      const parent = new Map();
      const open = [{ r: start[0], c: start[1], f: h(start[0], start[1]) }];
      const closed = new Set();
      const visitedOrder = [];

      while (open.length > 0) {
        open.sort((a, b) => a.f - b.f);
        const curr = open.shift();
        const ck = keyOf(curr.r, curr.c);
        if (closed.has(ck)) continue;
        closed.add(ck);
        visitedOrder.push([curr.r, curr.c]);
        if (curr.r === end[0] && curr.c === end[1]) {
          return { visitedOrder, path: reconstructPath(parent, end), found: true };
        }
        for (const [dr, dc] of DIRS) {
          const nr = curr.r + dr;
          const nc = curr.c + dc;
          const nk = keyOf(nr, nc);
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] === 1 || closed.has(nk)) {
            continue;
          }
          const tentativeG = (gScore.get(ck) ?? Infinity) + 1;
          if (tentativeG < (gScore.get(nk) ?? Infinity)) {
            parent.set(nk, [curr.r, curr.c]);
            gScore.set(nk, tentativeG);
            open.push({ r: nr, c: nc, f: tentativeG + h(nr, nc) });
          }
        }
      }
      return { visitedOrder, path: [], found: false };
    },
  },
};
