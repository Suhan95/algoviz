import type { AlgorithmInfo, VisualizationStep } from '../../types'
import { buildAdjacency, sampleNodes } from './graphData'

const code = `void dfs(Graph& g, Node curr, set<Node>& visited) {
    visited.insert(curr);
    visit(curr);

    for (Node neighbor : g.adjacent(curr)) {
        if (!visited.count(neighbor)) {
            dfs(g, neighbor, visited);
        }
    }
}`

function generateSteps(): VisualizationStep[] {
  const adj = buildAdjacency()
  const start = sampleNodes[0].id
  const steps: VisualizationStep[] = []
  const visited: string[] = []
  const stackTrace: string[] = []

  steps.push({
    currentLine: 1,
    explanation: `Depth-first search dives as deep as possible before backtracking. Start at node ${start}.`,
    action: 'Start',
    variables: { start },
    graphVisited: [],
    graphFrontier: [],
    graphCurrentId: null,
  })

  function dfsVisit(curr: string) {
    visited.push(curr)
    stackTrace.push(curr)
    steps.push({
      currentLine: 2,
      explanation: `Visit node ${curr} and mark it visited.`,
      action: 'Visit',
      variables: { current: curr, stack: `[${stackTrace.join(', ')}]` },
      graphVisited: [...visited],
      graphFrontier: [...stackTrace],
      graphCurrentId: curr,
    })

    for (const { to } of adj[curr]) {
      steps.push({
        currentLine: 5,
        explanation: `Checking neighbor ${to} of ${curr}.`,
        action: 'Check neighbor',
        variables: { current: curr, neighbor: to },
        graphVisited: [...visited],
        graphFrontier: [...stackTrace],
        graphCurrentId: curr,
        graphActiveEdge: [curr, to],
      })
      if (!visited.includes(to)) {
        steps.push({
          currentLine: 7,
          explanation: `${to} is unvisited — recurse into it before exploring ${curr}'s other neighbors.`,
          action: 'Recurse',
          variables: { from: curr, to },
          graphVisited: [...visited],
          graphFrontier: [...stackTrace],
          graphCurrentId: curr,
          graphActiveEdge: [curr, to],
        })
        dfsVisit(to)
      }
    }
    stackTrace.pop()
  }

  dfsVisit(start)

  steps.push({
    currentLine: 9,
    explanation: `Backtracked all the way out — DFS complete. Visit order: ${visited.join(' → ')}.`,
    action: 'Done',
    variables: { order: visited.join(' → ') },
    graphVisited: [...visited],
    graphFrontier: [],
    graphCurrentId: null,
  })

  return steps
}

export const dfs: AlgorithmInfo = {
  id: 'dfs',
  name: 'Depth-First Search',
  category: 'graph',
  groupLabel: 'Graphs',
  code,
  description:
    'DFS explores a graph by going as deep as possible along each branch before backtracking, typically implemented recursively or with an explicit stack.',
  whenToUse: 'Cycle detection, topological sorting, maze solving, and exploring connected components.',
  advantages: ['Low memory footprint relative to BFS on deep graphs', 'Simple recursive formulation', 'Natural fit for backtracking problems'],
  disadvantages: ['Does not guarantee shortest path', 'Can recurse very deep on large graphs, risking stack overflow'],
  complexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
  defaultInput: [],
  generateSteps,
}
