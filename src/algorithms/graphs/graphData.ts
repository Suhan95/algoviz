import type { GraphEdgeState, GraphNodeState } from '../../types'

// A small fixed sample graph, laid out on a 0-100 coordinate grid so it
// can be rendered inside any size SVG viewport via percentages.
export const sampleNodes: GraphNodeState[] = [
  { id: 'A', label: 'A', x: 12, y: 50 },
  { id: 'B', label: 'B', x: 32, y: 18 },
  { id: 'C', label: 'C', x: 32, y: 82 },
  { id: 'D', label: 'D', x: 55, y: 18 },
  { id: 'E', label: 'E', x: 55, y: 82 },
  { id: 'F', label: 'F', x: 76, y: 50 },
  { id: 'G', label: 'G', x: 92, y: 50 },
]

export const sampleEdges: GraphEdgeState[] = [
  { from: 'A', to: 'B', weight: 4 },
  { from: 'A', to: 'C', weight: 2 },
  { from: 'B', to: 'D', weight: 5 },
  { from: 'C', to: 'B', weight: 1 },
  { from: 'C', to: 'E', weight: 8 },
  { from: 'D', to: 'F', weight: 3 },
  { from: 'E', to: 'F', weight: 2 },
  { from: 'D', to: 'E', weight: 1 },
  { from: 'F', to: 'G', weight: 4 },
]

export function buildAdjacency(): Record<string, { to: string; weight: number }[]> {
  const adj: Record<string, { to: string; weight: number }[]> = {}
  sampleNodes.forEach((n) => (adj[n.id] = []))
  sampleEdges.forEach((e) => {
    adj[e.from].push({ to: e.to, weight: e.weight ?? 1 })
    adj[e.to].push({ to: e.from, weight: e.weight ?? 1 })
  })
  return adj
}
