export const HEURISTICS = {
  manhattan: (r, c, er, ec) => Math.abs(r - er) + Math.abs(c - ec),
  euclidean: (r, c, er, ec) => Math.hypot(r - er, c - ec),
};

const DIRS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

const keyOf = (r, c) => `${r},${c}`;

function rebuild(parent, end) {
  const path = [];
  let curr = end;
  while (curr) {
    path.push(curr);
    curr = parent.get(keyOf(curr[0], curr[1]));
  }
  return path.reverse();
}

export function dijkstraGrid(grid, start, end) {
  return aStarGrid(grid, start, end, () => 0);
}

export function aStarGrid(grid, start, end, heuristicFn = HEURISTICS.manhattan) {
  const rows = grid.length;
  const cols = grid[0].length;
  const sk = keyOf(start[0], start[1]);
  const gScore = new Map([[sk, 0]]);
  const parent = new Map();
  const open = [{ r: start[0], c: start[1], f: heuristicFn(start[0], start[1], end[0], end[1]) }];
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
      return {
        visitedOrder,
        path: rebuild(parent, end),
        cost: gScore.get(ck),
        found: true,
      };
    }
    for (const [dr, dc] of DIRS) {
      const nr = curr.r + dr;
      const nc = curr.c + dc;
      const nk = keyOf(nr, nc);
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] === 1 || closed.has(nk)) {
        continue;
      }
      const weight = grid[nr][nc] > 1 ? grid[nr][nc] : 1;
      const tentativeG = (gScore.get(ck) ?? Infinity) + weight;
      if (tentativeG < (gScore.get(nk) ?? Infinity)) {
        parent.set(nk, [curr.r, curr.c]);
        gScore.set(nk, tentativeG);
        open.push({ r: nr, c: nc, f: tentativeG + heuristicFn(nr, nc, end[0], end[1]) });
      }
    }
  }
  return { visitedOrder, path: [], cost: Infinity, found: false };
}

export function bellmanFord(vertices, edges, source) {
  const dist = Array(vertices).fill(Infinity);
  dist[source] = 0;
  for (let i = 0; i < vertices - 1; i += 1) {
    let changed = false;
    for (const { u, v, weight } of edges) {
      if (dist[u] !== Infinity && dist[u] + weight < dist[v]) {
        dist[v] = dist[u] + weight;
        changed = true;
      }
    }
    if (!changed) break;
  }
  let hasNegativeCycle = false;
  for (const { u, v, weight } of edges) {
    if (dist[u] !== Infinity && dist[u] + weight < dist[v]) {
      hasNegativeCycle = true;
      break;
    }
  }
  return { dist, hasNegativeCycle };
}
