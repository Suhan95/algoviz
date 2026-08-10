import { AnimatePresence, motion } from 'framer-motion'
import type { VisualizationStep } from '../../types'

export default function QueueView({ step }: { step: VisualizationStep }) {
  const items = step.queueItems ?? []

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <div className="flex w-full items-center justify-between px-6 font-mono text-[11px] uppercase tracking-wider text-base-400">
        <span>front</span>
        <span>rear</span>
      </div>
      <div className="flex min-h-[80px] min-w-[280px] items-center gap-1.5 rounded-lg border border-dashed border-base-600 p-3">
        <AnimatePresence initial={false}>
          {items.map((value, idx) => {
            const isFront = idx === 0
            const isComparing = step.comparing?.includes(idx)
            return (
              <motion.div
                key={`${idx}-${value}`}
                layout
                initial={{ opacity: 0, x: 30, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -30, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-md border-2 font-mono text-sm font-semibold ${
                  isComparing
                    ? 'border-amber bg-amber/20 text-amber shadow-glow-amber'
                    : isFront
                      ? 'border-accent bg-accent/15 text-accent-soft shadow-glow'
                      : 'border-base-600 bg-base-800 text-base-100'
                }`}
              >
                {value}
              </motion.div>
            )
          })}
        </AnimatePresence>
        {items.length === 0 && <span className="px-8 text-[12px] text-base-500">empty queue</span>}
      </div>
    </div>
  )
}
