import type { AlgorithmInfo, VisualizationStep } from '../../types'
import { buildAdjacency, sampleNodes } from './graphData'

const code = `void dijkstra(Graph& g, Node start) {
    map<Node, int> dist;
    for (Node n : g.nodes()) dist[n] = INF;
    dist[start] = 0;

    priority_queue<pair<int,Node>> pq;
    pq.push({0, start});

    while (!pq.empty()) {
        auto [d, curr] = pq.top(); pq.pop();
        if (d > dist[curr]) continue;

        for (auto [neighbor, weight] : g.adjacent(curr)) {
            int newDist = dist[curr] + weight;
            if (newDist < dist[neighbor]) {
                dist[neighbor] = newDist;
                pq.push({newDist, neighbor});
            }
        }
    }
}`

function generateSteps(): VisualizationStep[] {
  const adj = buildAdjacency()
  const start = sampleNodes[0].id
  const steps: VisualizationStep[] = []
  const dist: Record<string, number | null> = {}
  sampleNodes.forEach((n) => (dist[n.id] = n.id === start ? 0 : null))
  const visited: string[] = []

  steps.push({
    currentLine: 2,
    explanation: `Dijkstra finds shortest paths from ${start} to every other node. Initialize distance to ${start} as 0 and every other node as infinity.`,
    action: 'Initialize',
    variables: { start },
    graphVisited: [],
    graphFrontier: [start],
    graphCurrentId: null,
    distances: { ...dist },
  })

  const remaining = new Set(sampleNodes.map((n) => n.id))

  while (remaining.size > 0) {
    let curr: string | null = null
    let currDist = Infinity
    remaining.forEach((id) => {
      const d = dist[id]
      if (d !== null && d < currDist) {
        currDist = d
        curr = id
      }
    })
    if (curr === null) break
    remaining.delete(curr)
    visited.push(curr)

    steps.push({
      currentLine: 10,
      explanation: `Pick the unvisited node with the smallest known distance: ${curr} (distance ${dist[curr]}).`,
      action: 'Select min',
      variables: { current: curr, distance: dist[curr] ?? '∞' },
      graphVisited: [...visited],
      graphFrontier: [...remaining],
      graphCurrentId: curr,
      distances: { ...dist },
    })

    for (const { to, weight } of adj[curr]) {
      if (!remaining.has(to)) continue
      const newDist = (dist[curr] ?? 0) + weight
      steps.push({
        currentLine: 13,
        explanation: `Relax edge ${curr} → ${to} (weight ${weight}): candidate distance = ${dist[curr]} + ${weight} = ${newDist}.`,
        action: 'Relax edge',
        variables: { from: curr, to, candidate: newDist, current: dist[to] ?? '∞' },
        graphVisited: [...visited],
        graphFrontier: [...remaining],
        graphCurrentId: curr,
        graphActiveEdge: [curr, to],
        distances: { ...dist },
      })
      if (dist[to] === null || newDist < (dist[to] as number)) {
        dist[to] = newDist
        steps.push({
          currentLine: 15,
          explanation: `${newDist} improves the known distance to ${to}. Update it.`,
          action: 'Update distance',
          variables: { node: to, newDistance: newDist },
          graphVisited: [...visited],
          graphFrontier: [...remaining],
          graphCurrentId: curr,
          graphActiveEdge: [curr, to],
          distances: { ...dist },
        })
      }
    }
  }

  steps.push({
    currentLine: 18,
    explanation: `All nodes processed. Shortest distances from ${start}: ${sampleNodes.map((n) => `${n.id}=${dist[n.id]}`).join(', ')}.`,
    action: 'Done',
    variables: {},
    graphVisited: [...visited],
    graphFrontier: [],
    graphCurrentId: null,
    distances: { ...dist },
  })

  return steps
}

export const dijkstra: AlgorithmInfo = {
  id: 'dijkstra',
  name: "Dijkstra's Algorithm",
  category: 'graph',
  groupLabel: 'Graphs',
  code,
  description:
    "Dijkstra's algorithm finds the shortest path from a source node to every other node in a weighted graph with non-negative edge weights, by always expanding the closest unvisited node.",
  whenToUse: 'Routing and navigation, network cost optimization, and any weighted shortest-path problem without negative edges.',
  advantages: ['Finds optimal shortest paths for non-negative weights', 'Well suited to real-world weighted networks'],
  disadvantages: ['Does not work with negative edge weights', 'O((V+E) log V) with a priority queue — slower than BFS for unweighted graphs'],
  complexity: { best: 'O((V+E) log V)', average: 'O((V+E) log V)', worst: 'O((V+E) log V)', space: 'O(V)' },
  defaultInput: [],
  generateSteps,
}
