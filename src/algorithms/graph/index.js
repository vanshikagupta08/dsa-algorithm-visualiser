export class UnionFind {
  constructor(size) {
    this.parent = Array.from({ length: size }, (_, i) => i);
    this.rank = Array(size).fill(0);
  }
  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(a, b) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) this.parent[ra] = rb;
    else if (this.rank[ra] > this.rank[rb]) this.parent[rb] = ra;
    else {
      this.parent[rb] = ra;
      this.rank[ra] += 1;
    }
    return true;
  }
}

export function kruskalMST(vertices, edges) {
  const uf = new UnionFind(vertices);
  const sorted = [...edges].sort((a, b) => a.weight - b.weight);
  const mst = [];
  let totalWeight = 0;
  for (const edge of sorted) {
    if (uf.union(edge.u, edge.v)) {
      mst.push(edge);
      totalWeight += edge.weight;
    }
  }
  return { mst, totalWeight };
}

export function topologicalSort(vertices, edges) {
  const adj = Array.from({ length: vertices }, () => []);
  const inDegree = Array(vertices).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v);
    inDegree[v] += 1;
  }
  const queue = [];
  for (let i = 0; i < vertices; i += 1) {
    if (inDegree[i] === 0) queue.push(i);
  }
  const order = [];
  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    for (const v of adj[u]) {
      inDegree[v] -= 1;
      if (inDegree[v] === 0) queue.push(v);
    }
  }
  return { order, hasCycle: order.length !== vertices };
}
