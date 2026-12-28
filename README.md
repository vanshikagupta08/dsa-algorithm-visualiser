# Interactive DSA & Algorithm Visualizer

An interactive, zero-dependency web application for learning and visualizing **Data Structures and Algorithms** step by step. Built with modern HTML5, CSS3, and ES Modules—ready to run locally or deploy straight to GitHub Pages.

## Features

- **Sorting Visualizer**: Bubble, Selection, Insertion, Merge, Quick, Heap, Shell, Counting, and Radix Sort
- **Searching Visualizer**: Linear, Binary, Jump, Interpolation, and Exponential Search
- **Pathfinding Visualizer**: BFS, DFS, Dijkstra's, A*, and Greedy Best-First Search with interactive walls and maze generation
- **Graph & Data Structure Playground**: Stack, Queue, Linked List, Binary Search Tree, Min-Heap, Hash Table, Topological Sort, and MST algorithms
- **Playback Controls**: Play, Pause, Step Forward, Step Backward, Reset, Speed Slider, and Operation Counters
- **Learning Panel**: Live pseudocode highlighting alongside time and space complexity details
- **Theme Toggle**: Smooth Dark & Light mode support
- **Automated Test Suite**: Built-in `node --test` unit tests covering algorithm correctness and step snapshots

## Quick Start

```bash
# Run the test suite
npm test

# Start the local static server
npm start
```

Then open `http://localhost:3000` in your browser.

## Project Structure

```text
dsa-algorithm-visualizer/
├── index.html
├── scripts/
│   └── serve.js
├── src/
│   ├── algorithms/
│   │   ├── sorting/
│   │   ├── searching/
│   │   ├── pathfinding/
│   │   └── graph/
│   ├── data-structures/
│   ├── core/
│   ├── styles/
│   └── ui/
└── tests/
```

## License

MIT © [Vanshika Gupta](https://github.com/vanshikagupta08)
