import { StepRecorder } from "../../core/step-recorder.js";

export function generatePermutations(nums) {
  const recorder = new StepRecorder();
  const result = [];
  const used = new Array(nums.length).fill(false);
  const path = [];

  function backtrack() {
    if (path.length === nums.length) {
      result.push([...path]);
      recorder.record({
        path: [...path],
        message: `Record permutation [${path.join(", ")}]`,
      });
      return;
    }

    for (let i = 0; i < nums.length; i += 1) {
      recorder.comparisons += 1;
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return { permutations: result, count: result.length, steps: recorder.getSteps() };
}
