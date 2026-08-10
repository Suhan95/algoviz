import { motion } from 'framer-motion'
import type { TreeNodeState, VisualizationStep } from '../../types'

interface PositionedNode extends TreeNodeState {
  px: number
  py: number
}

function layoutTree(nodes: TreeNodeState[], rootId: string | null): PositionedNode[] {
  if (!rootId) return []
  const map = new Map(nodes.map((n) => [n.id, n]))
  const positioned: PositionedNode[] = []
  let xCounter = 0

  function walk(id: string | null, depth: number) {
    if (!id) return
    const node = map.get(id)
    if (!node) return
    walk(node.left, depth + 1)
    const x = xCounter++
    positioned.push({ ...node, px: x, py: depth })
    walk(node.right, depth + 1)
  }
  walk(rootId, 0)

  const width = Math.max(xCounter - 1, 1)
  return positioned.map((n) => ({ ...n, px: (n.px / width) * 84 + 8 }))
}

export default function TreeView({ step }: { step: VisualizationStep }) {
  const nodes = step.treeNodes ?? []
  const positioned = layoutTree(nodes, step.rootId ?? null)
  const map = new Map(positioned.map((n) => [n.id, n]))
  const maxDepth = Math.max(0, ...positioned.map((n) => n.py))
  const rowHeight = 62

  if (positioned.length === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="text-[13px] text-base-500">empty tree</span>
      </div>
    )
  }

  return (
    <div className="flex h-full w-full items-center justify-center overflow-auto p-6">
      <svg
        viewBox={`0 0 100 ${(maxDepth + 1) * (rowHeight / 4) + 10}`}
        className="w-full max-w-xl"
        style={{ minHeight: (maxDepth + 1) * rowHeight }}
      >
        {positioned.map((node) => {
          if (!node.left && !node.right) return null
          return [node.left, node.right].map((childId) => {
            if (!childId) return null
            const child = map.get(childId)
            if (!child) return null
            return (
              <line
                key={`${node.id}-${childId}`}
                x1={node.px}
                y1={node.py * (rowHeight / 4) + 6}
                x2={child.px}
                y2={child.py * (rowHeight / 4) + 6}
                stroke="#262B36"
                strokeWidth={0.6}
              />
            )
          })
        })}
        {positioned.map((node) => {
          const active = node.id === step.activeTreeNodeId
          return (
            <g key={node.id} transform={`translate(${node.px}, ${node.py * (rowHeight / 4) + 6})`}>
              <motion.circle
                r={4.2}
                fill={active ? 'rgba(124,92,255,0.25)' : '#131720'}
                stroke={active ? '#7C5CFF' : '#3A4152'}
                strokeWidth={active ? 0.8 : 0.5}
                animate={{ scale: active ? 1.15 : 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              />
              <text
                textAnchor="middle"
                dy="1.4"
                fontSize={3.6}
                fontFamily="'JetBrains Mono', monospace"
                fill={active ? '#9B82FF' : '#E6E9EF'}
                fontWeight={600}
              >
                {node.value}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
