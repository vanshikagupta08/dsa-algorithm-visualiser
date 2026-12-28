import test from 'node:test';
import assert from 'node:assert/strict';
import { ADVANCED_SORTING_ALGORITHMS } from '../src/algorithms/sorting/advanced.js';
import { ADVANCED_SEARCHING_ALGORITHMS } from '../src/algorithms/searching/advanced.js';
import { UnionFind, kruskalMST, topologicalSort } from '../src/algorithms/graph/index.js';
import { BinarySearchTree, HashTable } from '../src/data-structures/advanced.js';

const SAMPLES = [[], [1], [10, 3, 7, 1, 9, 3], [42, 5, 19, 0, 88, 12]];

for (const [id, algo] of Object.entries(ADVANCED_SORTING_ALGORITHMS)) {
  test(`advanced sorting/${id} sorts correctly`, () => {
    for (const s of SAMPLES) {
      assert.deepEqual(algo.run(s).sorted, [...s].sort((a, b) => a - b));
    }
  });
}

for (const [id, algo] of Object.entries(ADVANCED_SEARCHING_ALGORITHMS)) {
  test(`advanced searching/${id} finds targets`, () => {
    const arr = [1, 4, 7, 12, 19, 25, 33, 48];
    assert.equal(algo.run(arr, 19).index, 4);
    assert.equal(algo.run(arr, 100).index, -1);
  });
}

test('UnionFind and Kruskal MST work properly', () => {
  const uf = new UnionFind(4);
  assert.equal(uf.union(0, 1), true);
  assert.equal(uf.union(0, 1), false);
  const { mst, totalWeight } = kruskalMST(4, [
    { u: 0, v: 1, weight: 10 },
    { u: 0, v: 2, weight: 6 },
    { u: 0, v: 3, weight: 5 },
    { u: 1, v: 3, weight: 15 },
    { u: 2, v: 3, weight: 4 },
  ]);
  assert.equal(mst.length, 3);
  assert.equal(totalWeight, 19);
});

test('topologicalSort orders DAG and detects cycles', () => {
  const dag = topologicalSort(4, [[0, 1], [0, 2], [1, 3], [2, 3]]);
  assert.equal(dag.hasCycle, false);
  assert.equal(dag.order.length, 4);
  const cyc = topologicalSort(2, [[0, 1], [1, 0]]);
  assert.equal(cyc.hasCycle, true);
});

test('BinarySearchTree and HashTable operate correctly', () => {
  const bst = new BinarySearchTree();
  [10, 5, 15, 2, 7].forEach((v) => bst.insert(v));
  assert.equal(bst.search(7), true);
  assert.equal(bst.search(99), false);
  assert.deepEqual(bst.inorder(), [2, 5, 7, 10, 15]);

  const ht = new HashTable();
  ht.set('lang', 'js');
  ht.set('topic', 'dsa');
  assert.equal(ht.get('lang'), 'js');
  assert.equal(ht.get('missing'), undefined);
});
