import { StepRecorder } from '../../core/step-recorder.js';

export const ADVANCED_SEARCHING_ALGORITHMS = {
  exponential: {
    id: 'exponential',
    name: 'Exponential Search',
    requiresSorted: true,
    complexity: { best: 'O(1)', average: 'O(log i)', worst: 'O(log n)', space: 'O(1)' },
    pseudocode: [
      'if arr[0] == target: return 0',
      'bound = 1',
      'while bound < n and arr[bound] <= target: bound *= 2',
      'binarySearch(arr, bound / 2, min(bound, n - 1), target)',
    ],
    run(input, target) {
      const arr = [...input].sort((a, b) => a - b);
      const rec = new StepRecorder();
      if (arr.length === 0) return { index: -1, array: arr, steps: rec.getSteps(), comparisons: 0 };
      if (rec.compare(arr[0], target) === 0) {
        rec.record({ array: arr, comparing: [], found: 0, line: 0 });
        return { index: 0, array: arr, steps: rec.getSteps(), comparisons: rec.comparisons };
      }
      let bound = 1;
      while (bound < arr.length && rec.compare(arr[bound], target) <= 0) {
        rec.record({ array: arr, comparing: [bound], found: -1, line: 2 });
        bound *= 2;
      }
      let low = Math.floor(bound / 2);
      let high = Math.min(bound, arr.length - 1);
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        rec.record({ array: arr, comparing: [mid], range: [low, high], found: -1, line: 3 });
        const cmp = rec.compare(arr[mid], target);
        if (cmp === 0) {
          rec.record({ array: arr, comparing: [], found: mid, line: 3 });
          return { index: mid, array: arr, steps: rec.getSteps(), comparisons: rec.comparisons };
        }
        if (cmp < 0) low = mid + 1;
        else high = mid - 1;
      }
      rec.record({ array: arr, comparing: [], found: -1, line: 3 });
      return { index: -1, array: arr, steps: rec.getSteps(), comparisons: rec.comparisons };
    },
  },

  ternary: {
    id: 'ternary',
    name: 'Ternary Search',
    requiresSorted: true,
    complexity: { best: 'O(1)', average: 'O(log₃ n)', worst: 'O(log₃ n)', space: 'O(1)' },
    pseudocode: [
      'mid1 = low + floor((high - low) / 3)',
      'mid2 = high - floor((high - low) / 3)',
      'compare target with arr[mid1] and arr[mid2]',
      'narrow search to left, middle, or right third',
    ],
    run(input, target) {
      const arr = [...input].sort((a, b) => a - b);
      const rec = new StepRecorder();
      let low = 0;
      let high = arr.length - 1;
      while (low <= high) {
        const mid1 = low + Math.floor((high - low) / 3);
        const mid2 = high - Math.floor((high - low) / 3);
        rec.record({ array: arr, comparing: [mid1, mid2], range: [low, high], found: -1, line: 2 });
        if (rec.compare(arr[mid1], target) === 0) {
          rec.record({ array: arr, comparing: [], found: mid1, line: 2 });
          return { index: mid1, array: arr, steps: rec.getSteps(), comparisons: rec.comparisons };
        }
        if (rec.compare(arr[mid2], target) === 0) {
          rec.record({ array: arr, comparing: [], found: mid2, line: 2 });
          return { index: mid2, array: arr, steps: rec.getSteps(), comparisons: rec.comparisons };
        }
        if (target < arr[mid1]) high = mid1 - 1;
        else if (target > arr[mid2]) low = mid2 + 1;
        else {
          low = mid1 + 1;
          high = mid2 - 1;
        }
      }
      return { index: -1, array: arr, steps: rec.getSteps(), comparisons: rec.comparisons };
    },
  },
};
