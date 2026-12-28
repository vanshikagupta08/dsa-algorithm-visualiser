import { StepRecorder } from "../../core/step-recorder.js";

export function generateSubsets(nums) {
  const recorder = new StepRecorder();
  const result = [];
  const path = [];

  function backtrack(start) {
    result.push([...path]);
    recorder.record({
      path: [...path],
      index: start,
      message: `Record subset [${path.join(", ")}]`,
    });

    for (let i = start; i < nums.length; i += 1) {
      recorder.comparisons += 1;
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return { subsets: result, count: result.length, steps: recorder.getSteps() };
}
