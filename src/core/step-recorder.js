/**
 * Lightweight step recorder for algorithm visualizations.
 * Each algorithm emits immutable snapshots describing the array/grid state,
 * highlighted indices, active pseudocode line, and operation counters.
 */
export class StepRecorder {
  constructor() {
    this.steps = [];
    this.comparisons = 0;
    this.swaps = 0;
  }

  record(snapshot) {
    this.steps.push({
      comparisons: this.comparisons,
      swaps: this.swaps,
      ...snapshot,
    });
  }

  compare(a, b) {
    this.comparisons += 1;
    return a - b;
  }

  swap(arr, i, j) {
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
    this.swaps += 1;
  }

  getSteps() {
    return this.steps;
  }
}

export function generateRandomArray(size = 24, min = 5, max = 99) {
  const arr = [];
  for (let i = 0; i < size; i += 1) {
    arr.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return arr;
}
