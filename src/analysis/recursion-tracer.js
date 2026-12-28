/**
 * Traces recursive calls, arguments, return values, and overlapping subproblems.
 */
export function traceFibonacci(n, memoize = false) {
  const nodes = [];
  const seenCounts = new Map();
  const cache = new Map();
  let nextId = 1;

  function fib(k, parentId = null, depth = 0) {
    const id = nextId;
    nextId += 1;
    const key = String(k);
    const count = (seenCounts.get(key) || 0) + 1;
    seenCounts.set(key, count);

    const node = {
      id,
      parentId,
      depth,
      label: `fib(${k})`,
      arg: k,
      result: null,
      overlapping: count > 1,
      memoHit: false,
    };
    nodes.push(node);

    if (memoize && cache.has(k)) {
      node.result = cache.get(k);
      node.memoHit = true;
      return node.result;
    }

    let val;
    if (k <= 1) val = k;
    else val = fib(k - 1, id, depth + 1) + fib(k - 2, id, depth + 1);

    node.result = val;
    if (memoize) cache.set(k, val);
    return val;
  }

  const value = fib(n);
  const maxDepth = nodes.reduce((m, node) => Math.max(m, node.depth), 0);
  const overlappingCalls = nodes.filter((node) => node.overlapping).length;
  return { value, nodes, totalCalls: nodes.length, maxDepth, overlappingCalls };
}
