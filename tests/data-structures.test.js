import test from 'node:test';
import assert from 'node:assert/strict';
import { Stack, Queue, MinHeap } from '../src/data-structures/index.js';

test('Stack follows LIFO order', () => {
  const s = new Stack();
  s.push(1);
  s.push(2);
  s.push(3);
  assert.equal(s.peek(), 3);
  assert.equal(s.pop(), 3);
  assert.deepEqual(s.toArray(), [1, 2]);
});

test('Queue follows FIFO order', () => {
  const q = new Queue();
  q.enqueue('a');
  q.enqueue('b');
  assert.equal(q.front(), 'a');
  assert.equal(q.dequeue(), 'a');
  assert.deepEqual(q.toArray(), ['b']);
});

test('MinHeap extracts elements in ascending order', () => {
  const h = new MinHeap();
  [10, 4, 15, 1, 7].forEach((v) => h.insert(v));
  const out = [];
  for (let i = 0; i < 5; i += 1) out.push(h.extractMin());
  assert.deepEqual(out, [1, 4, 7, 10, 15]);
});
