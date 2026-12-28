export const COMPLEXITY_MODELS = {
  'O(1)': () => 1,
  'O(log n)': (n) => Math.log2(Math.max(n, 2)),
  'O(n)': (n) => n,
  'O(n log n)': (n) => n * Math.log2(Math.max(n, 2)),
  'O(n^2)': (n) => n * n,
};

/**
 * Least-squares regression fitting y ≈ a * f(n) + b and computing R^2.
 */
export function fitComplexityModel(points, modelFn) {
  const n = points.length;
  if (n < 2) return { slope: 0, intercept: 0, r2: 0, predict: () => 0 };
  const xs = points.map((p) => modelFn(p.n));
  const ys = points.map((p) => p.y);
  const meanX = xs.reduce((s, v) => s + v, 0) / n;
  const meanY = ys.reduce((s, v) => s + v, 0) / n;

  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i += 1) {
    const dx = xs[i] - meanX;
    num += dx * (ys[i] - meanY);
    den += dx * dx;
  }
  const slope = den === 0 ? 0 : num / den;
  const intercept = meanY - slope * meanX;
  const predict = (inputN) => slope * modelFn(inputN) + intercept;

  const ssTot = ys.reduce((s, y) => s + (y - meanY) ** 2, 0);
  const ssRes = points.reduce((s, p) => s + (p.y - predict(p.n)) ** 2, 0);
  const r2 = ssTot === 0 ? 1 : Math.max(0, 1 - ssRes / ssTot);
  return { slope, intercept, r2, predict };
}

export function detectBigO(points) {
  const results = Object.entries(COMPLEXITY_MODELS).map(([label, fn]) => {
    const fit = fitComplexityModel(points, fn);
    return { label, ...fit };
  });
  results.sort((a, b) => b.r2 - a.r2);
  return { best: results[0], all: results };
}

export const INPUT_DISTRIBUTIONS = {
  random(size) {
    return Array.from({ length: size }, () => Math.floor(Math.random() * size * 2));
  },
  sorted(size) {
    return Array.from({ length: size }, (_, i) => i + 1);
  },
  reverseSorted(size) {
    return Array.from({ length: size }, (_, i) => size - i);
  },
  nearlySorted(size) {
    const arr = Array.from({ length: size }, (_, i) => i + 1);
    const swaps = Math.max(1, Math.floor(size * 0.05));
    for (let i = 0; i < swaps; i += 1) {
      const a = i % size;
      const b = (a + 1) % size;
      [arr[a], arr[b]] = [arr[b], arr[a]];
    }
    return arr;
  },
  allDuplicates(size) {
    return Array(size).fill(42);
  },
};

export function benchmarkAlgorithm(algoRun, sizes, distribution = 'random') {
  const gen = INPUT_DISTRIBUTIONS[distribution] || INPUT_DISTRIBUTIONS.random;
  const points = sizes.map((n) => {
    const data = gen(n);
    const t0 = performance.now();
    const res = algoRun(data);
    const ms = performance.now() - t0;
    const ops = (res?.comparisons ?? 0) + (res?.swaps ?? 0);
    return { n, ms, ops, y: ops > 0 ? ops : ms };
  });
  const fit = detectBigO(points);
  return { distribution, points, fit };
}
