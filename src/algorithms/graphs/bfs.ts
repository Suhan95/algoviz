import type { AlgorithmInfo, VisualizationStep } from '../../types'
import { buildAdjacency, sampleNodes } from './graphData'

const code = `void bfs(Graph& g, Node start) {
    queue<Node> q;
    set<Node> visited;
    q.push(start);
    visited.insert(start);

    while (!q.empty()) {
        Node curr = q.front(); q.pop();
        visit(curr);
        for (Node neighbor : g.adjacent(curr)) {
            if (!visited.count(neighbor)) {
                visited.insert(neighbor);
                q.push(neighbor);
            }
        }
    }
}`

function generateSteps(): VisualizationStep[] {
  const adj = buildAdjacency()
  const start = sampleNodes[0].id
  const steps: VisualizationStep[] = []
  const visited: string[] = []
  const queue: string[] = [start]
  visited.push(start)

  steps.push({
    currentLine: 4,
    explanation: `Breadth-first search explores level by level. Start at node ${start}, add it to the queue and mark it visited.`,
    action: 'Start',
    variables: { start },
    graphVisited: [...visited],
    graphFrontier: [...queue],
    graphCurrentId: null,
  })

  while (queue.length) {
    const curr = queue.shift()!
    steps.push({
      currentLine: 8,
      explanation: `Dequeue node ${curr} and visit it.`,
      action: 'Visit',
      variables: { current: curr, queue: `[${queue.join(', ')}]` },
      graphVisited: [...visited],
      graphFrontier: [...queue],
      graphCurrentId: curr,
    })

    for (const { to } of adj[curr]) {
      steps.push({
        currentLine: 10,
        explanation: `Checking neighbor ${to} of ${curr}.`,
        action: 'Check neighbor',
        variables: { current: curr, neighbor: to },
        graphVisited: [...visited],
        graphFrontier: [...queue],
        graphCurrentId: curr,
        graphActiveEdge: [curr, to],
      })
      if (!visited.includes(to)) {
        visited.push(to)
        queue.push(to)
        steps.push({
          currentLine: 12,
          explanation: `${to} has not been visited — mark it visited and add it to the queue.`,
          action: 'Enqueue',
          variables: { neighbor: to, queue: `[${queue.join(', ')}]` },
          graphVisited: [...visited],
          graphFrontier: [...queue],
          graphCurrentId: curr,
          graphActiveEdge: [curr, to],
        })
      }
    }
  }

  steps.push({
    currentLine: 15,
    explanation: `Queue is empty — BFS complete. Visit order: ${visited.join(' → ')}.`,
    action: 'Done',
    variables: { order: visited.join(' → ') },
    graphVisited: [...visited],
    graphFrontier: [],
    graphCurrentId: null,
  })

  return steps
}

export const bfs: AlgorithmInfo = {
  id: 'bfs',
  name: 'Breadth-First Search',
  category: 'graph',
  groupLabel: 'Graphs',
  code,
  description:
    'BFS explores a graph level by level using a queue: it visits all neighbors of a node before moving on to the next level of neighbors.',
  whenToUse: 'Finding the shortest path in an unweighted graph, level-order traversal, and finding connected components.',
  advantages: ['Guarantees shortest path in unweighted graphs', 'Systematic, predictable exploration order'],
  disadvantages: ['O(V + E) space for the visited set and queue', 'Not suited for weighted shortest paths'],
  complexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
  defaultInput: [],
  generateSteps,
}
