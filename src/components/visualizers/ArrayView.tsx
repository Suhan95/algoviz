import { motion } from 'framer-motion'
import type { VisualizationStep } from '../../types'

interface ArrayViewProps {
  step: VisualizationStep
}

function barState(index: number, step: VisualizationStep) {
  if (step.found === index) return 'found'
  if (step.swapping?.includes(index)) return 'swapping'
  if (step.comparing?.includes(index)) return 'comparing'
  if (step.pivot === index) return 'pivot'
  if (step.sorted?.includes(index)) return 'sorted'
  if (step.range && (index < step.range[0] || index > step.range[1])) return 'excluded'
  return 'default'
}

const styles: Record<string, string> = {
  found: 'bg-mint/20 border-mint text-mint shadow-glow-mint',
  swapping: 'bg-coral/20 border-coral text-coral',
  comparing: 'bg-amber/20 border-amber text-amber shadow-glow-amber',
  pivot: 'bg-accent/25 border-accent text-accent-soft shadow-glow',
  sorted: 'bg-mint/10 border-mint/60 text-mint',
  excluded: 'border-base-700 text-base-500 opacity-30',
  default: 'border-base-600 text-base-100 bg-base-800',
}

export default function ArrayView({ step }: ArrayViewProps) {
  const arr = step.array ?? []
  const max = Math.max(...arr, 1)

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-8 p-6">
      <div className="flex items-end gap-2.5">
        {arr.map((value, index) => {
          const state = barState(index, step)
          const heightPct = 30 + (value / max) * 60
          return (
            <div key={index} className="flex flex-col items-center gap-2">
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className={`flex w-11 items-end justify-center rounded-lg border-2 font-mono text-sm font-semibold ${styles[state]}`}
                style={{ height: `${Math.max(heightPct, 22)}px`, minHeight: 36 }}
                animate={{
                  y: state === 'swapping' ? [-6, 0] : 0,
                  scale: state === 'comparing' || state === 'found' ? 1.06 : 1,
                }}
              >
                <span className="mb-1.5">{value}</span>
              </motion.div>
              <span className="font-mono text-[11px] text-base-400">{index}</span>
            </div>
          )
        })}
      </div>

      {(step.comparing || step.pivot !== undefined) && (
        <div className="flex gap-6 font-mono text-[11px] text-base-400">
          {step.comparing?.map((idx) => (
            <span key={idx} className="flex items-center gap-1.5 text-amber">
              <span className="h-2 w-2 rounded-full bg-amber" /> comparing[{idx}]
            </span>
          ))}
          {step.pivot !== undefined && (
            <span className="flex items-center gap-1.5 text-accent-soft">
              <span className="h-2 w-2 rounded-full bg-accent" /> pivot[{step.pivot}]
            </span>
          )}
        </div>
      )}
    </div>
  )
}
