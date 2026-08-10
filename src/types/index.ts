// Core shared step shape used across every algorithm family.
// Each algorithm only populates the fields relevant to its own
// visualization renderer (array / stack / queue / linked list / tree / graph).

export interface GraphNodeState {
  id: string
  label: string
  x: number
  y: number
}

export interface GraphEdgeState {
  from: string
  to: string
  weight?: number
}

export interface ListNodeState {
  id: string
  value: number
  next: string | null
}

export interface TreeNodeState {
  id: string
  value: number
  left: string | null
  right: string | null
  x?: number
  y?: number
  depth?: number
}

export interface VisualizationStep {
  /** 1-indexed line number to highlight in the code editor */
  currentLine: number
  /** Human readable explanation of what is happening at this step */
  explanation: string
  /** Short label for the action taken, shown in the step ribbon */
  action?: string
  /** Live variable values shown in the Variables panel */
  variables: Record<string, string | number>

  // ---- array-based (sorting / searching) ----
  array?: number[]
  /** indices currently being compared */
  comparing?: number[]
  /** indices currently being swapped / written */
  swapping?: number[]
  /** indices that have reached their final sorted position */
  sorted?: number[]
  /** a pivot / key element index (insertion sort key, quicksort pivot) */
  pivot?: number
  /** the low/high bounds currently under consideration (binary search, quicksort partitions) */
  range?: [number, number]
  /** index that was found / returned */
  found?: number | null

  // ---- stack / queue ----
  stackItems?: number[]
  queueItems?: number[]
  poppedValue?: number | null

  // ---- linked list ----
  listNodes?: ListNodeState[]
  headId?: string | null
  activeNodeId?: string | null

  // ---- binary search tree ----
  treeNodes?: TreeNodeState[]
  rootId?: string | null
  activeTreeNodeId?: string | null

  // ---- graph (BFS/DFS/Dijkstra) ----
  graphVisited?: string[]
  graphFrontier?: string[]
  graphCurrentId?: string | null
  graphActiveEdge?: [string, string] | null
  distances?: Record<string, number | null>
}

export type AlgorithmCategory =
  | 'sorting'
  | 'searching'
  | 'stack'
  | 'queue'
  | 'linkedlist'
  | 'tree'
  | 'graph'

export interface ComplexityInfo {
  best: string
  average: string
  worst: string
  space: string
}

export interface AlgorithmInfo {
  id: string
  name: string
  category: AlgorithmCategory
  groupLabel: string
  code: string
  description: string
  whenToUse: string
  advantages: string[]
  disadvantages: string[]
  complexity: ComplexityInfo
  defaultInput: number[]
  /** Generates the full list of visualization steps for a given input array */
  generateSteps: (input: number[], extra?: Record<string, unknown>) => VisualizationStep[]
}
