import { generateRandomArray } from '../core/step-recorder.js';
import { SORTING_ALGORITHMS } from '../algorithms/sorting/index.js';
import { SEARCHING_ALGORITHMS } from '../algorithms/searching/index.js';
import {
  PATHFINDING_ALGORITHMS,
  createGrid,
  generateRandomMaze,
} from '../algorithms/pathfinding/index.js';
import { Stack, Queue, MinHeap } from '../data-structures/index.js';

const controlsEl = document.getElementById('controlsContainer');
const stageEl = document.getElementById('stageContainer');
const complexityEl = document.getElementById('complexityContainer');
const metricsEl = document.getElementById('metricsContainer');
const pseudocodeEl = document.getElementById('pseudocodeContainer');

let activeTab = 'sorting';
let timerId = null;
let currentArray = generateRandomArray(18, 10, 95);
let grid = createGrid(14, 24);
const startCell = [2, 2];
const endCell = [11, 21];

const stack = new Stack();
const queue = new Queue();
const minHeap = new MinHeap();
[12, 25, 40].forEach((v) => {
  stack.push(v);
  queue.enqueue(v);
  minHeap.insert(v);
});

function stopPlayback() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function renderComplexity(complexity, pseudocode = [], activeLine = -1) {
  complexityEl.innerHTML = Object.entries(complexity || {})
    .map(([k, v]) => `<div class="badge"><strong>${k}:</strong> ${v}</div>`)
    .join('');
  pseudocodeEl.innerHTML = pseudocode
    .map(
      (line, idx) =>
        `<span class="code-line ${idx === activeLine ? 'active' : ''}">${line}</span>`
    )
    .join('\n');
}

function renderBars(arr, state = {}) {
  const max = Math.max(...arr, 1);
  stageEl.innerHTML = arr
    .map((val, idx) => {
      const cls = ['bar'];
      if (state.sorted?.includes(idx) || state.found === idx) cls.push('sorted');
      else if (state.swapping?.includes(idx)) cls.push('swap');
      else if (state.comparing?.includes(idx)) cls.push('compare');
      const h = Math.max(18, Math.round((val / max) * 320));
      return `<div class="${cls.join(' ')}" style="height:${h}px">${arr.length <= 24 ? val : ''}</div>`;
    })
    .join('');
}

function mountSorting() {
  const options = Object.values(SORTING_ALGORITHMS)
    .map((a) => `<option value="${a.id}">${a.name}</option>`)
    .join('');
  controlsEl.innerHTML = `
    <div class="controls-row">
      <label>Algorithm <select id="sortAlgo">${options}</select></label>
      <label>Size <input id="sortSize" type="number" min="5" max="40" value="${currentArray.length}" style="width:70px" /></label>
      <label>Speed <input id="sortSpeed" type="range" min="15" max="300" value="90" /></label>
      <button id="sortRandom" class="btn btn-secondary">Randomize</button>
      <button id="sortRun" class="btn">Visualize</button>
    </div>`;
  const algoSelect = document.getElementById('sortAlgo');
  renderBars(currentArray);
  const updateInfo = () => {
    const algo = SORTING_ALGORITHMS[algoSelect.value];
    renderComplexity(algo.complexity, algo.pseudocode);
    metricsEl.textContent = 'Ready — click Visualize to start.';
  };
  updateInfo();
  algoSelect.onchange = updateInfo;

  document.getElementById('sortRandom').onclick = () => {
    stopPlayback();
    const size = Math.min(40, Math.max(5, Number(document.getElementById('sortSize').value) || 18));
    currentArray = generateRandomArray(size, 10, 95);
    renderBars(currentArray);
  };

  document.getElementById('sortRun').onclick = () => {
    stopPlayback();
    const algo = SORTING_ALGORITHMS[algoSelect.value];
    const { steps } = algo.run(currentArray);
    let i = 0;
    const speed = Number(document.getElementById('sortSpeed').value) || 90;
    timerId = setInterval(() => {
      if (i >= steps.length) {
        stopPlayback();
        return;
      }
      const step = steps[i];
      renderBars(step.array, step);
      renderComplexity(algo.complexity, algo.pseudocode, step.line);
      metricsEl.textContent = `Step ${i + 1}/${steps.length} • Comparisons: ${step.comparisons} • Swaps: ${step.swaps}`;
      i += 1;
    }, speed);
  };
}

function mountSearching() {
  const options = Object.values(SEARCHING_ALGORITHMS)
    .map((a) => `<option value="${a.id}">${a.name}</option>`)
    .join('');
  controlsEl.innerHTML = `
    <div class="controls-row">
      <label>Algorithm <select id="searchAlgo">${options}</select></label>
      <label>Target <input id="searchTarget" type="number" value="${currentArray[0]}" style="width:80px" /></label>
      <button id="searchRun" class="btn">Search</button>
    </div>`;
  const sorted = [...currentArray].sort((a, b) => a - b);
  renderBars(sorted);
  const algoSelect = document.getElementById('searchAlgo');
  const updateInfo = () => {
    const algo = SEARCHING_ALGORITHMS[algoSelect.value];
    renderComplexity(algo.complexity, algo.pseudocode);
    metricsEl.textContent = 'Array is sorted for binary & jump search.';
  };
  updateInfo();
  algoSelect.onchange = updateInfo;

  document.getElementById('searchRun').onclick = () => {
    stopPlayback();
    const algo = SEARCHING_ALGORITHMS[algoSelect.value];
    const target = Number(document.getElementById('searchTarget').value);
    const { steps, index } = algo.run(sorted, target);
    let i = 0;
    timerId = setInterval(() => {
      if (i >= steps.length) {
        stopPlayback();
        metricsEl.textContent += index >= 0 ? ` • Found at index ${index}` : ' • Not found';
        return;
      }
      const step = steps[i];
      renderBars(step.array, step);
      renderComplexity(algo.complexity, algo.pseudocode, step.line);
      metricsEl.textContent = `Step ${i + 1}/${steps.length} • Comparisons: ${step.comparisons}`;
      i += 1;
    }, 260);
  };
}

function renderGrid(visitedSet = new Set(), pathSet = new Set()) {
  const rows = grid.length;
  const cols = grid[0].length;
  const cells = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const k = `${r},${c}`;
      const cls = ['cell'];
      if (r === startCell[0] && c === startCell[1]) cls.push('start');
      else if (r === endCell[0] && c === endCell[1]) cls.push('end');
      else if (grid[r][c] === 1) cls.push('wall');
      else if (pathSet.has(k)) cls.push('path');
      else if (visitedSet.has(k)) cls.push('visited');
      cells.push(`<div class="${cls.join(' ')}" data-r="${r}" data-c="${c}"></div>`);
    }
  }
  stageEl.innerHTML = `<div class="grid-board" style="grid-template-columns:repeat(${cols},22px)">${cells.join('')}</div>`;
  stageEl.querySelectorAll('.cell').forEach((el) => {
    el.onclick = () => {
      const r = Number(el.dataset.r);
      const c = Number(el.dataset.c);
      if ((r === startCell[0] && c === startCell[1]) || (r === endCell[0] && c === endCell[1])) return;
      grid[r][c] = grid[r][c] === 1 ? 0 : 1;
      renderGrid();
    };
  });
}

function mountPathfinding() {
  const options = Object.values(PATHFINDING_ALGORITHMS)
    .map((a) => `<option value="${a.id}">${a.name}</option>`)
    .join('');
  controlsEl.innerHTML = `
    <div class="controls-row">
      <label>Algorithm <select id="pathAlgo">${options}</select></label>
      <button id="mazeBtn" class="btn btn-secondary">Random Maze</button>
      <button id="clearBtn" class="btn btn-secondary">Clear Grid</button>
      <button id="pathRun" class="btn">Find Path</button>
    </div>`;
  renderGrid();
  const algoSelect = document.getElementById('pathAlgo');
  renderComplexity(PATHFINDING_ALGORITHMS[algoSelect.value].complexity, ['Click cells to toggle walls, then click Find Path.']);
  metricsEl.textContent = 'Green = Start, Red = End, Purple = Shortest/Found Path.';
  algoSelect.onchange = () => {
    renderComplexity(PATHFINDING_ALGORITHMS[algoSelect.value].complexity, ['Click cells to toggle walls, then click Find Path.']);
  };
  document.getElementById('mazeBtn').onclick = () => {
    stopPlayback();
    grid = generateRandomMaze(grid.length, grid[0].length, 0.28, startCell, endCell);
    renderGrid();
  };
  document.getElementById('clearBtn').onclick = () => {
    stopPlayback();
    grid = createGrid(grid.length, grid[0].length);
    renderGrid();
  };
  document.getElementById('pathRun').onclick = () => {
    stopPlayback();
    const algo = PATHFINDING_ALGORITHMS[algoSelect.value];
    const { visitedOrder, path, found } = algo.run(grid, startCell, endCell);
    const visitedSet = new Set();
    let i = 0;
    timerId = setInterval(() => {
      if (i < visitedOrder.length) {
        visitedSet.add(`${visitedOrder[i][0]},${visitedOrder[i][1]}`);
        renderGrid(visitedSet);
        i += 1;
      } else {
        stopPlayback();
        const pathSet = new Set(path.map(([r, c]) => `${r},${c}`));
        renderGrid(visitedSet, pathSet);
        metricsEl.textContent = found
          ? `Visited: ${visitedOrder.length} cells • Path length: ${path.length}`
          : `Visited: ${visitedOrder.length} cells • No path found`;
      }
    }, 18);
  };
}

function mountDS() {
  controlsEl.innerHTML = `
    <div class="controls-row">
      <label>Value <input id="dsVal" type="number" value="42" style="width:80px" /></label>
      <button id="dsPush" class="btn">Push / Enqueue / Insert</button>
      <button id="dsPop" class="btn btn-secondary">Pop / Dequeue / ExtractMin</button>
    </div>`;
  const render = () => {
    stageEl.innerHTML = `
      <div class="ds-view">
        <div><strong>Stack (LIFO)</strong><div class="ds-items">${stack.toArray().map((v) => `<span class="ds-node">${v}</span>`).join('')}</div></div>
        <div><strong>Queue (FIFO)</strong><div class="ds-items">${queue.toArray().map((v) => `<span class="ds-node">${v}</span>`).join('')}</div></div>
        <div><strong>Min-Heap</strong><div class="ds-items">${minHeap.toArray().map((v) => `<span class="ds-node">${v}</span>`).join('')}</div></div>
      </div>`;
  };
  render();
  renderComplexity({ 'Stack push/pop': 'O(1)', 'Queue enq/deq': 'O(1)', 'Heap insert/min': 'O(log n)' }, [
    'Use the controls above to mutate Stack, Queue, and Min-Heap simultaneously.',
  ]);
  metricsEl.textContent = 'Interactive data structures playground.';
  document.getElementById('dsPush').onclick = () => {
    const val = Number(document.getElementById('dsVal').value) || 0;
    stack.push(val);
    queue.enqueue(val);
    minHeap.insert(val);
    render();
  };
  document.getElementById('dsPop').onclick = () => {
    stack.pop();
    queue.dequeue();
    minHeap.extractMin();
    render();
  };
}

function switchTab(tab) {
  stopPlayback();
  activeTab = tab;
  document.querySelectorAll('.tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  if (tab === 'sorting') mountSorting();
  else if (tab === 'searching') mountSearching();
  else if (tab === 'pathfinding') mountPathfinding();
  else mountDS();
}

document.querySelectorAll('.tab').forEach((btn) => {
  btn.onclick = () => switchTab(btn.dataset.tab);
});

document.getElementById('themeToggle').onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
};

switchTab(activeTab);
