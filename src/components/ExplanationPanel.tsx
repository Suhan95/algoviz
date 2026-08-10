import { motion, AnimatePresence } from 'framer-motion'
import type { VisualizationStep } from '../types'

export default function ExplanationPanel({ step, stepIndex }: { step: VisualizationStep; stepIndex: number }) {
  return (
    <div className="flex h-full flex-col gap-2 overflow-y-auto p-4">
      <div className="flex items-center gap-2">
        <span className="rounded bg-accent/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-accent-soft">
          Step {stepIndex + 1}
        </span>
        {step.action && (
          <span className="rounded bg-base-700 px-2 py-0.5 text-[11px] font-medium text-base-300">{step.action}</span>
        )}
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={stepIndex}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="text-[13.5px] leading-relaxed text-base-200"
        >
          {step.explanation}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
