import test from "node:test";
import assert from "node:assert/strict";
import {
  UnionFind,
  kruskalMST,
  topologicalSort,
} from "../src/algorithms/graph/index.js";

test("graph/UnionFind merges disjoint sets and detects cycles", () => {
  const uf = new UnionFind(4);
  assert.equal(uf.union(0, 1), true);
  assert.equal(uf.union(2, 3), true);
  assert.equal(uf.union(1, 2), true);
  assert.equal(uf.union(0, 3), false);
  assert.equal(uf.find(0), uf.find(3));
});

test("graph/kruskalMST computes minimum spanning tree and total weight", () => {
  const edges = [
    { u: 0, v: 1, weight: 4 },
    { u: 0, v: 2, weight: 3 },
    { u: 1, v: 2, weight: 1 },
    { u: 1, v: 3, weight: 2 },
    { u: 2, v: 3, weight: 4 },
  ];
  const res = kruskalMST(4, edges);
  assert.equal(res.mst.length, 3);
  assert.equal(res.totalWeight, 6);
});

test("graph/topologicalSort orders a DAG without cycles", () => {
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
  ];
  const res = topologicalSort(4, edges);
  assert.equal(res.hasCycle, false);
  assert.equal(res.order.length, 4);
  assert.ok(res.order.indexOf(0) < res.order.indexOf(1));
  assert.ok(res.order.indexOf(0) < res.order.indexOf(2));
  assert.ok(res.order.indexOf(1) < res.order.indexOf(3));
  assert.ok(res.order.indexOf(2) < res.order.indexOf(3));
});

test("graph/topologicalSort detects a cycle", () => {
  const edges = [
    [0, 1],
    [1, 2],
    [2, 0],
  ];
  const res = topologicalSort(3, edges);
  assert.equal(res.hasCycle, true);
  assert.ok(res.order.length < 3);
});
