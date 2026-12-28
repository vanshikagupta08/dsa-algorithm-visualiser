import { StepRecorder } from "../../core/step-recorder.js";

export function buildLPS(pattern) {
  const lps = new Array(pattern.length).fill(0);
  let len = 0;
  let i = 1;
  while (i < pattern.length) {
    if (pattern[i] === pattern[len]) {
      len += 1;
      lps[i] = len;
      i += 1;
    } else if (len !== 0) {
      len = lps[len - 1];
    } else {
      lps[i] = 0;
      i += 1;
    }
  }
  return lps;
}

export function kmpSearch(text, pattern) {
  const recorder = new StepRecorder();
  if (pattern.length === 0) return { matches: [0], lps: [], steps: [] };

  const lps = buildLPS(pattern);
  const matches = [];
  let i = 0;
  let j = 0;

  while (i < text.length) {
    recorder.comparisons += 1;
    recorder.record({ i, j, lps: [...lps], message: `Compare text[${i}]='${text[i]}' with pattern[${j}]='${pattern[j]}'` });

    if (text[i] === pattern[j]) {
      i += 1;
      j += 1;
      if (j === pattern.length) {
        matches.push(i - j);
        j = lps[j - 1];
      }
    } else if (j !== 0) {
      j = lps[j - 1];
    } else {
      i += 1;
    }
  }

  return { matches, lps, steps: recorder.getSteps() };
}
