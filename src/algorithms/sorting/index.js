import { StepRecorder } from '../../core/step-recorder.js';

export const SORTING_ALGORITHMS = {
  bubble: {
    id: 'bubble',
    name: 'Bubble Sort',
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    pseudocode: [
      'for i from 0 to n - 1:',
      '  swapped = false',
      '  for j from 0 to n - i - 2:',
      '    if arr[j] > arr[j + 1]:',
      '      swap(arr[j], arr[j + 1])',
      '      swapped = true',
      '  if not swapped: break',
    ],
    run(input) {
      const arr = [...input];
      const rec = new StepRecorder();
      const sorted = new Set();
      rec.record({ array: [...arr], comparing: [], swapping: [], sorted: [], line: 0 });
      for (let i = 0; i < arr.length; i += 1) {
        let swapped = false;
        for (let j = 0; j < arr.length - i - 1; j += 1) {
          rec.record({ array: [...arr], comparing: [j, j + 1], swapping: [], sorted: [...sorted], line: 3 });
          if (rec.compare(arr[j], arr[j + 1]) > 0) {
            rec.swap(arr, j, j + 1);
            swapped = true;
            rec.record({ array: [...arr], comparing: [], swapping: [j, j + 1], sorted: [...sorted], line: 4 });
          }
        }
        sorted.add(arr.length - i - 1);
        if (!swapped) {
          for (let k = 0; k < arr.length; k += 1) sorted.add(k);
          rec.record({ array: [...arr], comparing: [], swapping: [], sorted: [...sorted], line: 6 });
          break;
        }
      }
      rec.record({
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: arr.map((_, idx) => idx),
        line: 6,
      });
      return { sorted: arr, steps: rec.getSteps(), comparisons: rec.comparisons, swaps: rec.swaps };
    },
  },

  selection: {
    id: 'selection',
    name: 'Selection Sort',
    complexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    pseudocode: [
      'for i from 0 to n - 1:',
      '  minIdx = i',
      '  for j from i + 1 to n - 1:',
      '    if arr[j] < arr[minIdx]:',
      '      minIdx = j',
      '  swap(arr[i], arr[minIdx])',
    ],
    run(input) {
      const arr = [...input];
      const rec = new StepRecorder();
      const sorted = [];
      for (let i = 0; i < arr.length; i += 1) {
        let minIdx = i;
        for (let j = i + 1; j < arr.length; j += 1) {
          rec.record({ array: [...arr], comparing: [minIdx, j], swapping: [], sorted: [...sorted], line: 3 });
          if (rec.compare(arr[j], arr[minIdx]) < 0) {
            minIdx = j;
          }
        }
        if (minIdx !== i) {
          rec.swap(arr, i, minIdx);
          rec.record({ array: [...arr], comparing: [], swapping: [i, minIdx], sorted: [...sorted], line: 5 });
        }
        sorted.push(i);
      }
      rec.record({ array: [...arr], comparing: [], swapping: [], sorted: arr.map((_, idx) => idx), line: 5 });
      return { sorted: arr, steps: rec.getSteps(), comparisons: rec.comparisons, swaps: rec.swaps };
    },
  },

  insertion: {
    id: 'insertion',
    name: 'Insertion Sort',
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    pseudocode: [
      'for i from 1 to n - 1:',
      '  key = arr[i]',
      '  j = i - 1',
      '  while j >= 0 and arr[j] > key:',
      '    arr[j + 1] = arr[j]',
      '    j = j - 1',
      '  arr[j + 1] = key',
    ],
    run(input) {
      const arr = [...input];
      const rec = new StepRecorder();
      for (let i = 1; i < arr.length; i += 1) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0) {
          rec.record({ array: [...arr], comparing: [j, j + 1], swapping: [], sorted: [], line: 3 });
          if (rec.compare(arr[j], key) > 0) {
            arr[j + 1] = arr[j];
            rec.swaps += 1;
            rec.record({ array: [...arr], comparing: [], swapping: [j, j + 1], sorted: [], line: 4 });
            j -= 1;
          } else {
            break;
          }
        }
        arr[j + 1] = key;
        rec.record({ array: [...arr], comparing: [], swapping: [j + 1], sorted: [], line: 6 });
      }
      rec.record({ array: [...arr], comparing: [], swapping: [], sorted: arr.map((_, idx) => idx), line: 6 });
      return { sorted: arr, steps: rec.getSteps(), comparisons: rec.comparisons, swaps: rec.swaps };
    },
  },

  merge: {
    id: 'merge',
    name: 'Merge Sort',
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
    pseudocode: [
      'mergeSort(arr, left, right):',
      '  if left >= right: return',
      '  mid = floor((left + right) / 2)',
      '  mergeSort(arr, left, mid)',
      '  mergeSort(arr, mid + 1, right)',
      '  merge(arr, left, mid, right)',
    ],
    run(input) {
      const arr = [...input];
      const rec = new StepRecorder();
      function merge(l, m, r) {
        const left = arr.slice(l, m + 1);
        const right = arr.slice(m + 1, r + 1);
        let i = 0;
        let j = 0;
        let k = l;
        while (i < left.length && j < right.length) {
          rec.record({ array: [...arr], comparing: [l + i, m + 1 + j], swapping: [], sorted: [], line: 5 });
          if (rec.compare(left[i], right[j]) <= 0) {
            arr[k] = left[i];
            i += 1;
          } else {
            arr[k] = right[j];
            j += 1;
          }
          rec.swaps += 1;
          rec.record({ array: [...arr], comparing: [], swapping: [k], sorted: [], line: 5 });
          k += 1;
        }
        while (i < left.length) {
          arr[k] = left[i];
          rec.swaps += 1;
          rec.record({ array: [...arr], comparing: [], swapping: [k], sorted: [], line: 5 });
          i += 1;
          k += 1;
        }
        while (j < right.length) {
          arr[k] = right[j];
          rec.swaps += 1;
          rec.record({ array: [...arr], comparing: [], swapping: [k], sorted: [], line: 5 });
          j += 1;
          k += 1;
        }
      }
      function sort(l, r) {
        if (l >= r) return;
        const m = Math.floor((l + r) / 2);
        sort(l, m);
        sort(m + 1, r);
        merge(l, m, r);
      }
      sort(0, arr.length - 1);
      rec.record({ array: [...arr], comparing: [], swapping: [], sorted: arr.map((_, idx) => idx), line: 5 });
      return { sorted: arr, steps: rec.getSteps(), comparisons: rec.comparisons, swaps: rec.swaps };
    },
  },

  quick: {
    id: 'quick',
    name: 'Quick Sort',
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
    pseudocode: [
      'quickSort(arr, low, high):',
      '  if low < high:',
      '    p = partition(arr, low, high)',
      '    quickSort(arr, low, p - 1)',
      '    quickSort(arr, p + 1, high)',
    ],
    run(input) {
      const arr = [...input];
      const rec = new StepRecorder();
      function partition(low, high) {
        const pivot = arr[high];
        let i = low;
        for (let j = low; j < high; j += 1) {
          rec.record({ array: [...arr], comparing: [j, high], swapping: [], sorted: [], line: 2 });
          if (rec.compare(arr[j], pivot) < 0) {
            rec.swap(arr, i, j);
            rec.record({ array: [...arr], comparing: [], swapping: [i, j], sorted: [], line: 2 });
            i += 1;
          }
        }
        rec.swap(arr, i, high);
        rec.record({ array: [...arr], comparing: [], swapping: [i, high], sorted: [], line: 2 });
        return i;
      }
      function sort(low, high) {
        if (low < high) {
          const p = partition(low, high);
          sort(low, p - 1);
          sort(p + 1, high);
        }
      }
      sort(0, arr.length - 1);
      rec.record({ array: [...arr], comparing: [], swapping: [], sorted: arr.map((_, idx) => idx), line: 4 });
      return { sorted: arr, steps: rec.getSteps(), comparisons: rec.comparisons, swaps: rec.swaps };
    },
  },

  heap: {
    id: 'heap',
    name: 'Heap Sort',
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
    pseudocode: [
      'buildMaxHeap(arr)',
      'for i from n - 1 down to 1:',
      '  swap(arr[0], arr[i])',
      '  heapify(arr, i, 0)',
    ],
    run(input) {
      const arr = [...input];
      const rec = new StepRecorder();
      const sorted = [];
      function heapify(n, i) {
        let largest = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < n) {
          rec.record({ array: [...arr], comparing: [l, largest], swapping: [], sorted: [...sorted], line: 3 });
          if (rec.compare(arr[l], arr[largest]) > 0) largest = l;
        }
        if (r < n) {
          rec.record({ array: [...arr], comparing: [r, largest], swapping: [], sorted: [...sorted], line: 3 });
          if (rec.compare(arr[r], arr[largest]) > 0) largest = r;
        }
        if (largest !== i) {
          rec.swap(arr, i, largest);
          rec.record({ array: [...arr], comparing: [], swapping: [i, largest], sorted: [...sorted], line: 3 });
          heapify(n, largest);
        }
      }
      for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i -= 1) {
        heapify(arr.length, i);
      }
      for (let i = arr.length - 1; i > 0; i -= 1) {
        rec.swap(arr, 0, i);
        sorted.push(i);
        rec.record({ array: [...arr], comparing: [], swapping: [0, i], sorted: [...sorted], line: 2 });
        heapify(i, 0);
      }
      rec.record({ array: [...arr], comparing: [], swapping: [], sorted: arr.map((_, idx) => idx), line: 3 });
      return { sorted: arr, steps: rec.getSteps(), comparisons: rec.comparisons, swaps: rec.swaps };
    },
  },
};
