import test from 'node:test';
import assert from 'node:assert/strict';
import { createGrid, PATHFINDING_ALGORITHMS } from '../src/algorithms/pathfinding/index.js';

for (const [id, algo] of Object.entries(PATHFINDING_ALGORITHMS)) {
  test(`pathfinding/${id} finds a valid path in open grid`, () => {
    const grid = createGrid(6, 6);
    const res = algo.run(grid, [0, 0], [5, 5]);
    assert.equal(res.found, true);
    assert.deepEqual(res.path[0], [0, 0]);
    assert.deepEqual(res.path[res.path.length - 1], [5, 5]);
  });

  test(`pathfinding/${id} returns found=false when walled off`, () => {
    const grid = createGrid(5, 5);
    grid[0][1] = 1;
    grid[1][0] = 1;
    const res = algo.run(grid, [0, 0], [4, 4]);
    assert.equal(res.found, false);
    assert.deepEqual(res.path, []);
  });
}
