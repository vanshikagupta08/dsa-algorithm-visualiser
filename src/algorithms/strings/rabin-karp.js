import { StepRecorder } from "../../core/step-recorder.js";

export function rabinKarpSearch(text, pattern, { base = 256, mod = 101 } = {}) {
  const recorder = new StepRecorder();
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return { matches: [0], steps: [] };
  if (m > n) return { matches: [], steps: [] };

  let h = 1;
  for (let i = 0; i < m - 1; i += 1) {
    h = (h * base) % mod;
  }

  let pHash = 0;
  let tHash = 0;
  for (let i = 0; i < m; i += 1) {
    pHash = (base * pHash + pattern.charCodeAt(i)) % mod;
    tHash = (base * tHash + text.charCodeAt(i)) % mod;
  }

  const matches = [];
  for (let i = 0; i <= n - m; i += 1) {
    recorder.comparisons += 1;
    recorder.record({ index: i, pHash, tHash, message: `Window ${i}: hash=${tHash} vs target=${pHash}` });

    if (pHash === tHash && text.slice(i, i + m) === pattern) {
      matches.push(i);
    }

    if (i < n - m) {
      tHash = (base * (tHash - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % mod;
      if (tHash < 0) tHash += mod;
    }
  }

  return { matches, steps: recorder.getSteps() };
}
