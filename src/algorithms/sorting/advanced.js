import { StepRecorder } from '../../core/step-recorder.js';

export const ADVANCED_SORTING_ALGORITHMS = {
  shell: {
    id: 'shell',
    name: 'Shell Sort',
    complexity: { best: 'O(n log n)', average: 'O(n^1.5)', worst: 'O(n²)', space: 'O(1)' },
    pseudocode: [
      'gap = floor(n / 2)',
      'while gap > 0:',
      '  for i from gap to n - 1:',
      '    temp = arr[i]; j = i',
      '    while j >= gap and arr[j - gap] > temp:',
      '      arr[j] = arr[j - gap]; j -= gap',
      '    arr[j] = temp',
      '  gap = floor(gap / 2)',
    ],
    run(input) {
      const arr = [...input];
      const rec = new StepRecorder();
      for (let gap = Math.floor(arr.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
        for (let i = gap; i < arr.length; i += 1) {
          const temp = arr[i];
          let j = i;
          while (j >= gap) {
            rec.record({ array: [...arr], comparing: [j - gap, j], swapping: [], sorted: [], line: 4 });
            if (rec.compare(arr[j - gap], temp) > 0) {
              arr[j] = arr[j - gap];
              rec.swaps += 1;
              rec.record({ array: [...arr], comparing: [], swapping: [j, j - gap], sorted: [], line: 5 });
              j -= gap;
            } else {
              break;
            }
          }
          arr[j] = temp;
        }
      }
      rec.record({ array: [...arr], comparing: [], swapping: [], sorted: arr.map((_, i) => i), line: 7 });
      return { sorted: arr, steps: rec.getSteps(), comparisons: rec.comparisons, swaps: rec.swaps };
    },
  },

  counting: {
    id: 'counting',
    name: 'Counting Sort',
    complexity: { best: 'O(n + k)', average: 'O(n + k)', worst: 'O(n + k)', space: 'O(k)' },
    pseudocode: [
      'find min and max in arr',
      'count = array of size (max - min + 1) filled with 0',
      'for each x in arr: count[x - min] += 1',
      'rebuild arr from count frequencies',
    ],
    run(input) {
      const arr = [...input];
      const rec = new StepRecorder();
      if (arr.length <= 1) {
        rec.record({ array: [...arr], comparing: [], swapping: [], sorted: arr.map((_, i) => i), line: 3 });
        return { sorted: arr, steps: rec.getSteps(), comparisons: 0, swaps: 0 };
      }
      const min = Math.min(...arr);
      const max = Math.max(...arr);
      const count = Array(max - min + 1).fill(0);
      for (const x of arr) count[x - min] += 1;
      let idx = 0;
      for (let v = 0; v < count.length; v += 1) {
        while (count[v] > 0) {
          arr[idx] = v + min;
          rec.swaps += 1;
          rec.record({ array: [...arr], comparing: [], swapping: [idx], sorted: [], line: 3 });
          count[v] -= 1;
          idx += 1;
        }
      }
      rec.record({ array: [...arr], comparing: [], swapping: [], sorted: arr.map((_, i) => i), line: 3 });
      return { sorted: arr, steps: rec.getSteps(), comparisons: rec.comparisons, swaps: rec.swaps };
    },
  },

  radix: {
    id: 'radix',
    name: 'Radix Sort (LSD)',
    complexity: { best: 'O(nk)', average: 'O(nk)', worst: 'O(nk)', space: 'O(n + k)' },
    pseudocode: [
      'maxVal = max(arr)',
      'for exp = 1; floor(maxVal / exp) > 0; exp *= 10:',
      '  countingSortByDigit(arr, exp)',
    ],
    run(input) {
      const arr = [...input];
      const rec = new StepRecorder();
      if (arr.length <= 1) {
        rec.record({ array: [...arr], comparing: [], swapping: [], sorted: arr.map((_, i) => i), line: 2 });
        return { sorted: arr, steps: rec.getSteps(), comparisons: 0, swaps: 0 };
      }
      const min = Math.min(...arr);
      const offset = min < 0 ? -min : 0;
      const work = arr.map((x) => x + offset);
      const maxVal = Math.max(...work);
      for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
        const output = Array(work.length).fill(0);
        const count = Array(10).fill(0);
        for (let i = 0; i < work.length; i += 1) {
          count[Math.floor(work[i] / exp) % 10] += 1;
        }
        for (let i = 1; i < 10; i += 1) count[i] += count[i - 1];
        for (let i = work.length - 1; i >= 0; i -= 1) {
          const d = Math.floor(work[i] / exp) % 10;
          output[count[d] - 1] = work[i];
          count[d] -= 1;
        }
        for (let i = 0; i < work.length; i += 1) {
          work[i] = output[i];
          rec.swaps += 1;
        }
        rec.record({ array: work.map((x) => x - offset), comparing: [], swapping: [], sorted: [], line: 2 });
      }
      const sorted = work.map((x) => x - offset);
      rec.record({ array: [...sorted], comparing: [], swapping: [], sorted: sorted.map((_, i) => i), line: 2 });
      return { sorted, steps: rec.getSteps(), comparisons: rec.comparisons, swaps: rec.swaps };
    },
  },

  cocktail: {
    id: 'cocktail',
    name: 'Cocktail Shaker Sort',
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    pseudocode: [
      'repeat while swapped:',
      '  sweep left-to-right swapping out-of-order pairs',
      '  if not swapped: break',
      '  sweep right-to-left swapping out-of-order pairs',
    ],
    run(input) {
      const arr = [...input];
      const rec = new StepRecorder();
      let start = 0;
      let end = arr.length - 1;
      let swapped = true;
      while (swapped) {
        swapped = false;
        for (let i = start; i < end; i += 1) {
          rec.record({ array: [...arr], comparing: [i, i + 1], swapping: [], sorted: [], line: 1 });
          if (rec.compare(arr[i], arr[i + 1]) > 0) {
            rec.swap(arr, i, i + 1);
            swapped = true;
          }
        }
        if (!swapped) break;
        swapped = false;
        end -= 1;
        for (let i = end - 1; i >= start; i -= 1) {
          rec.record({ array: [...arr], comparing: [i, i + 1], swapping: [], sorted: [], line: 3 });
          if (rec.compare(arr[i], arr[i + 1]) > 0) {
            rec.swap(arr, i, i + 1);
            swapped = true;
          }
        }
        start += 1;
      }
      rec.record({ array: [...arr], comparing: [], swapping: [], sorted: arr.map((_, i) => i), line: 3 });
      return { sorted: arr, steps: rec.getSteps(), comparisons: rec.comparisons, swaps: rec.swaps };
    },
  },
};
