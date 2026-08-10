import { motion } from 'framer-motion'
import type { VisualizationStep } from '../../types'
import { sampleEdges, sampleNodes } from '../../algorithms/graphs/graphData'

export default function GraphView({ step }: { step: VisualizationStep }) {
  const visited = step.graphVisited ?? []
  const frontier = step.graphFrontier ?? []
  const activeEdge = step.graphActiveEdge

  const isEdgeActive = (from: string, to: string) =>
    activeEdge && ((activeEdge[0] === from && activeEdge[1] === to) || (activeEdge[0] === to && activeEdge[1] === from))

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4">
      <svg viewBox="0 0 100 100" className="w-full max-w-lg">
        {sampleEdges.map((edge) => {
          const from = sampleNodes.find((n) => n.id === edge.from)!
          const to = sampleNodes.find((n) => n.id === edge.to)!
          const active = isEdgeActive(edge.from, edge.to)
          return (
            <g key={`${edge.from}-${edge.to}`}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={active ? '#FFB454' : '#262B36'}
                strokeWidth={active ? 1 : 0.6}
              />
              <text
                x={(from.x + to.x) / 2}
                y={(from.y + to.y) / 2 - 2}
                fontSize={3}
                textAnchor="middle"
                fill={active ? '#FFB454' : '#5B6478'}
                fontFamily="'JetBrains Mono', monospace"
              >
                {edge.weight}
              </text>
            </g>
          )
        })}
        {sampleNodes.map((node) => {
          const isVisited = visited.includes(node.id)
          const isFrontier = frontier.includes(node.id)
          const isCurrent = step.graphCurrentId === node.id
          const dist = step.distances?.[node.id]

          let fill = '#131720'
          let stroke = '#3A4152'
          let textColor = '#E6E9EF'
          if (isCurrent) {
            fill = 'rgba(124,92,255,0.3)'
            stroke = '#7C5CFF'
            textColor = '#9B82FF'
          } else if (isVisited) {
            fill = 'rgba(74,222,128,0.15)'
            stroke = '#4ADE80'
            textColor = '#4ADE80'
          } else if (isFrontier) {
            fill = 'rgba(255,180,84,0.15)'
            stroke = '#FFB454'
            textColor = '#FFB454'
          }

          return (
            <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
              <motion.circle
                r={5.4}
                fill={fill}
                stroke={stroke}
                strokeWidth={isCurrent ? 1 : 0.7}
                animate={{ scale: isCurrent ? 1.15 : 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              />
              <text
                textAnchor="middle"
                dy="1.4"
                fontSize={4.2}
                fontWeight={700}
                fontFamily="'JetBrains Mono', monospace"
                fill={textColor}
              >
                {node.label}
              </text>
              {dist !== undefined && (
                <text textAnchor="middle" y={9.5} fontSize={3} fontFamily="'JetBrains Mono', monospace" fill="#8B93A7">
                  {dist === null ? '∞' : dist}
                </text>
              )}
            </g>
          )
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11px] text-base-400">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-accent" /> current
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber" /> frontier
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-mint" /> visited
        </span>
      </div>
    </div>
  )
}
