import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { VisualizationStep } from '../../types'

export default function LinkedListView({ step }: { step: VisualizationStep }) {
  const nodes = step.listNodes ?? []

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 overflow-x-auto p-6">
      <span className="font-mono text-[11px] uppercase tracking-wider text-base-400">head</span>
      <div className="flex items-center gap-1.5">
        {nodes.length === 0 && <span className="text-[12px] text-base-500">empty list</span>}
        {nodes.map((node, idx) => {
          const active = node.id === step.activeNodeId
          const isHead = node.id === step.headId
          return (
            <div key={node.id} className="flex items-center gap-1.5">
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: active ? 1.06 : 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className={`flex items-stretch overflow-hidden rounded-md border-2 font-mono text-sm font-semibold ${
                  active ? 'border-accent shadow-glow' : 'border-base-600'
                }`}
              >
                <div
                  className={`flex w-12 items-center justify-center py-3 ${
                    active ? 'bg-accent/20 text-accent-soft' : 'bg-base-800 text-base-100'
                  }`}
                >
                  {node.value}
                </div>
                <div
                  className={`flex w-8 items-center justify-center border-l-2 ${
                    active ? 'border-accent bg-accent/10' : 'border-base-600 bg-base-750'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-base-400" />
                </div>
              </motion.div>
              {idx < nodes.length - 1 ? (
                <ArrowRight size={16} className="text-base-500" />
              ) : (
                <span className="ml-1 font-mono text-[11px] text-base-500">null</span>
              )}
              {isHead && idx === 0 && (
                <span className="sr-only">head node</span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
