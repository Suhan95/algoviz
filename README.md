# AlgoViz — Code Visualization & Algorithm Learning Platform

An interactive, professional-grade website for stepping through algorithms and
data structures line-by-line, with live visualizations, variable tracking,
plain-language explanations, and complexity analysis.

## Tech stack

- React 19 + TypeScript + Vite
- Tailwind CSS (custom dark developer-tool theme)
- Framer Motion for animation
- Monaco Editor for the code panel
- React Router for navigation
- Lucide React for icons
- No backend — everything runs client-side

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`). Build for
production with `npm run build`; the output is written to `dist/`.

## Project structure

```
src/
├── algorithms/            # Every algorithm's logic and step generation
│   ├── sorting/            (bubble, selection, insertion, merge, quick)
│   ├── searching/           (linear, binary)
│   ├── dataStructures/      (stack, queue, linked list, BST)
│   ├── graphs/               (BFS, DFS, Dijkstra + shared sample graph)
│   └── index.ts            # Registry: sidebar groups + lookup by id
├── components/
│   ├── visualizers/        # One renderer per data-structure family
│   │   (ArrayView, StackView, QueueView, LinkedListView, TreeView, GraphView)
│   ├── Navbar, Sidebar, CodeEditor, Visualizer, Controls,
│   ├── VariablesPanel, ExplanationPanel, ComplexityPanel,
│   ├── AlgorithmInfoPanel, BottomPanel, InputControls,
│   └── FeatureCard, HeroPreview
├── pages/
│   ├── Home.tsx             # Landing page
│   ├── VisualizerPage.tsx   # The main 3-panel visualizer tool
│   └── Learn.tsx            # Reference index of every algorithm
├── hooks/
│   └── usePlayback.ts       # Play/pause/step/scrub/speed state machine
├── types/
│   └── index.ts             # VisualizationStep and AlgorithmInfo contracts
└── App.tsx / main.tsx        # Routing + app entry
```

## How the visualization engine works

Every algorithm is described by an `AlgorithmInfo` object (see
`src/types/index.ts`):

```ts
interface AlgorithmInfo {
  id: string
  name: string
  category: 'sorting' | 'searching' | 'stack' | 'queue' | 'linkedlist' | 'tree' | 'graph'
  code: string                  // source shown in the Monaco editor
  description, whenToUse, advantages, disadvantages
  complexity: { best, average, worst, space }
  defaultInput: number[]
  generateSteps: (input, extra?) => VisualizationStep[]
}
```

`generateSteps` runs the *entire* algorithm up front (not lazily) and records
one `VisualizationStep` for every meaningful action — a comparison, a swap, a
recursive call, a node visit, an edge relaxation, etc. A step looks like:

```ts
interface VisualizationStep {
  currentLine: number        // highlighted in the code editor
  explanation: string        // shown in the Explanation tab
  action?: string            // short label, e.g. "Swap"
  variables: Record<string, string | number>

  // populate only the fields relevant to this algorithm's family:
  array?, comparing?, swapping?, sorted?, pivot?, range?, found?   // arrays
  stackItems?, queueItems?, poppedValue?                          // stack/queue
  listNodes?, headId?, activeNodeId?                              // linked list
  treeNodes?, rootId?, activeTreeNodeId?                          // BST
  graphVisited?, graphFrontier?, graphCurrentId?, graphActiveEdge?, distances?  // graphs
}
```

The `Visualizer` component (`src/components/Visualizer.tsx`) looks at the
algorithm's `category` and renders the matching sub-visualizer
(`ArrayView`, `StackView`, `QueueView`, `LinkedListView`, `TreeView`, or
`GraphView`), animated with Framer Motion.

`usePlayback` (a hook, not a component) owns all playback state: current step
index, play/pause, speed, and scrubbing. `VisualizerPage` wires the hook's
`currentStep` into the code editor (line highlight), the visualizer, and the
Variables / Explanation / Complexity / About tabs — so everything you see is
derived from one array of steps and one index into it.

## How to add a new algorithm

1. Create a new file under the right folder, e.g.
   `src/algorithms/sorting/heapSort.ts`.
2. Write the `code` string (the pseudocode/C++ shown in the editor).
3. Write `generateSteps(input)`: run your algorithm, and after every action
   worth showing, `push` a `VisualizationStep` describing it — set
   `currentLine` to match the relevant line in `code`, fill `explanation`
   with a plain-language sentence, and populate the array/stack/tree/graph
   fields relevant to your category.
4. Export an `AlgorithmInfo` object (see any existing file for the shape).
5. Register it in `src/algorithms/index.ts`: import it, add it to the
   `algorithms` array. It will automatically show up in the sidebar,
   `/learn` page, and be selectable — no other file needs to change.

If your algorithm needs a *new* category (e.g. a heap, a trie), you'll also
add a new `AlgorithmCategory` value in `src/types/index.ts`, extend
`VisualizationStep` with the fields that category needs, and create one new
file in `src/components/visualizers/` plus a branch in `Visualizer.tsx`.

## What to customize

- **Colors / fonts / spacing** → `tailwind.config.js` and `src/index.css`
- **Landing page copy and sections** → `src/pages/Home.tsx`
- **Sidebar grouping** → `src/algorithms/index.ts` (`sidebarGroups`)
- **Default sample arrays / graph** → each algorithm file, or
  `src/algorithms/graphs/graphData.ts` for the shared sample graph
- **Editor theme** → `src/components/CodeEditor.tsx` (`algoviz-dark` Monaco theme)

## Future-ready hooks already in place

The architecture intentionally keeps each algorithm self-contained so you can
later add: more languages per algorithm (store `code` as a
`Record<Language, string>` instead of a single string), user accounts and
saved runs, custom code execution, AI-generated explanations, quizzes, and a
leaderboard — none of these require touching the visualization engine itself.
