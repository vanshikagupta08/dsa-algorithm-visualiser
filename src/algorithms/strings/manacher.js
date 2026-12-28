import { StepRecorder } from "../../core/step-recorder.js";

export function manacherLongestPalindrome(s) {
  const recorder = new StepRecorder();
  if (s.length <= 1) return { palindrome: s, start: 0, length: s.length, steps: [] };

  const t = `^#${s.split("").join("#")}#$`;
  const p = new Array(t.length).fill(0);
  let center = 0;
  let right = 0;
  let bestLen = 0;
  let bestCenter = 0;

  for (let i = 1; i < t.length - 1; i += 1) {
    recorder.comparisons += 1;
    const mirror = 2 * center - i;
    if (i < right) {
      p[i] = Math.min(right - i, p[mirror]);
    }
    while (t[i + 1 + p[i]] === t[i - 1 - p[i]]) {
      p[i] += 1;
    }
    if (i + p[i] > right) {
      center = i;
      right = i + p[i];
    }
    if (p[i] > bestLen) {
      bestLen = p[i];
      bestCenter = i;
      recorder.record({ center: i, radius: p[i], message: `New best palindrome length ${bestLen}` });
    }
  }

  const start = Math.floor((bestCenter - bestLen) / 2);
  return {
    palindrome: s.slice(start, start + bestLen),
    start,
    length: bestLen,
    steps: recorder.getSteps(),
  };
}
