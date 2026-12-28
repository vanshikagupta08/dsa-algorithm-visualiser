import { StepRecorder } from "../../core/step-recorder.js";

export function computeZArray(s) {
  const n = s.length;
  const z = new Array(n).fill(0);
  let l = 0;
  let r = 0;

  for (let i = 1; i < n; i += 1) {
    if (i <= r) {
      z[i] = Math.min(r - i + 1, z[i - l]);
    }
    while (i + z[i] < n && s[z[i]] === s[i + z[i]]) {
      z[i] += 1;
    }
    if (i + z[i] - 1 > r) {
      l = i;
      r = i + z[i] - 1;
    }
  }
  return z;
}

export function zAlgorithmSearch(text, pattern) {
  const recorder = new StepRecorder();
  if (pattern.length === 0) return { matches: [0], zArray: [], steps: [] };

  const combined = `${pattern}\0${text}`;
  const zArray = computeZArray(combined);
  const matches = [];

  for (let i = pattern.length + 1; i < combined.length; i += 1) {
    recorder.comparisons += 1;
    if (zArray[i] === pattern.length) {
      const idx = i - pattern.length - 1;
      matches.push(idx);
      recorder.record({ index: idx, zValue: zArray[i], message: `Match found at index ${idx}` });
    }
  }

  return { matches, zArray, steps: recorder.getSteps() };
}
