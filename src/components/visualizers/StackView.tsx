import { AnimatePresence, motion } from 'framer-motion'
import type { VisualizationStep } from '../../types'

export default function StackView({ step }: { step: VisualizationStep }) {
  const items = step.stackItems ?? []

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <span className="font-mono text-[11px] uppercase tracking-wider text-base-400">top of stack</span>
      <div className="flex min-h-[280px] w-32 flex-col-reverse items-center justify-start gap-1.5 rounded-lg border border-dashed border-base-600 p-2">
        <AnimatePresence initial={false}>
          {items.map((value, idx) => {
            const isTop = idx === items.length - 1
            const isComparing = step.comparing?.includes(idx)
            return (
              <motion.div
                key={`${idx}-${value}`}
                layout
                initial={{ opacity: 0, y: -16, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                className={`flex w-full items-center justify-center rounded-md border-2 py-2.5 font-mono text-sm font-semibold ${
                  isComparing
                    ? 'border-amber bg-amber/20 text-amber shadow-glow-amber'
                    : isTop
                      ? 'border-accent bg-accent/15 text-accent-soft shadow-glow'
                      : 'border-base-600 bg-base-800 text-base-100'
                }`}
              >
                {value}
              </motion.div>
            )
          })}
        </AnimatePresence>
        {items.length === 0 && <span className="pt-24 text-[12px] text-base-500">empty stack</span>}
      </div>
      <span className="font-mono text-[11px] text-base-400">bottom</span>
    </div>
  )
}
