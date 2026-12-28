import { StepRecorder } from '../../core/step-recorder.js';

export const SEARCHING_ALGORITHMS = {
  linear: {
    id: 'linear',
    name: 'Linear Search',
    requiresSorted: false,
    complexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
    pseudocode: [
      'for i from 0 to n - 1:',
      '  if arr[i] == target:',
      '    return i',
      'return -1',
    ],
    run(input, target) {
      const arr = [...input];
      const rec = new StepRecorder();
      for (let i = 0; i < arr.length; i += 1) {
        rec.record({ array: arr, comparing: [i], found: -1, line: 1 });
        if (rec.compare(arr[i], target) === 0) {
          rec.record({ array: arr, comparing: [], found: i, line: 2 });
          return { index: i, steps: rec.getSteps(), comparisons: rec.comparisons };
        }
      }
      rec.record({ array: arr, comparing: [], found: -1, line: 3 });
      return { index: -1, steps: rec.getSteps(), comparisons: rec.comparisons };
    },
  },

  binary: {
    id: 'binary',
    name: 'Binary Search',
    requiresSorted: true,
    complexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)', space: 'O(1)' },
    pseudocode: [
      'low = 0, high = n - 1',
      'while low <= high:',
      '  mid = floor((low + high) / 2)',
      '  if arr[mid] == target: return mid',
      '  if arr[mid] < target: low = mid + 1',
      '  else: high = mid - 1',
      'return -1',
    ],
    run(input, target) {
      const arr = [...input].sort((a, b) => a - b);
      const rec = new StepRecorder();
      let low = 0;
      let high = arr.length - 1;
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        rec.record({ array: arr, comparing: [mid], range: [low, high], found: -1, line: 2 });
        const cmp = rec.compare(arr[mid], target);
        if (cmp === 0) {
          rec.record({ array: arr, comparing: [], range: [low, high], found: mid, line: 3 });
          return { index: mid, array: arr, steps: rec.getSteps(), comparisons: rec.comparisons };
        }
        if (cmp < 0) low = mid + 1;
        else high = mid - 1;
      }
      rec.record({ array: arr, comparing: [], found: -1, line: 6 });
      return { index: -1, array: arr, steps: rec.getSteps(), comparisons: rec.comparisons };
    },
  },

  jump: {
    id: 'jump',
    name: 'Jump Search',
    requiresSorted: true,
    complexity: { best: 'O(1)', average: 'O(√n)', worst: 'O(√n)', space: 'O(1)' },
    pseudocode: [
      'step = floor(sqrt(n)), prev = 0',
      'while arr[min(step, n) - 1] < target:',
      '  prev = step; step += floor(sqrt(n))',
      '  if prev >= n: return -1',
      'for i from prev to min(step, n) - 1:',
      '  if arr[i] == target: return i',
      'return -1',
    ],
    run(input, target) {
      const arr = [...input].sort((a, b) => a - b);
      const rec = new StepRecorder();
      const n = arr.length;
      if (n === 0) return { index: -1, array: arr, steps: rec.getSteps(), comparisons: 0 };
      const block = Math.floor(Math.sqrt(n)) || 1;
      let step = block;
      let prev = 0;
      while (prev < n && rec.compare(arr[Math.min(step, n) - 1], target) < 0) {
        rec.record({ array: arr, comparing: [Math.min(step, n) - 1], found: -1, line: 1 });
        prev = step;
        step += block;
        if (prev >= n) {
          rec.record({ array: arr, comparing: [], found: -1, line: 3 });
          return { index: -1, array: arr, steps: rec.getSteps(), comparisons: rec.comparisons };
        }
      }
      for (let i = prev; i < Math.min(step, n); i += 1) {
        rec.record({ array: arr, comparing: [i], found: -1, line: 5 });
        if (rec.compare(arr[i], target) === 0) {
          rec.record({ array: arr, comparing: [], found: i, line: 5 });
          return { index: i, array: arr, steps: rec.getSteps(), comparisons: rec.comparisons };
        }
      }
      rec.record({ array: arr, comparing: [], found: -1, line: 6 });
      return { index: -1, array: arr, steps: rec.getSteps(), comparisons: rec.comparisons };
    },
  },
};
