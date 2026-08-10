import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { bubbleSort } from '../algorithms/sorting/bubbleSort'

const demoInput = [5, 2, 8, 1, 9, 4]
const demoSteps = bubbleSort.generateSteps(demoInput)

export default function HeroPreview() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % demoSteps.length)
    }, 750)
    return () => window.clearInterval(id)
  }, [])

  const step = demoSteps[idx]
  const arr = step.array ?? demoInput
  const max = Math.max(...arr)

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-base-700 bg-base-850/80 shadow-panel">
      <div className="flex items-center gap-1.5 border-b border-base-700/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-coral/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
        <span className="ml-2 font-mono text-[11px] text-base-400">bubbleSort.cpp</span>
      </div>
      <div className="flex h-40 items-end justify-center gap-2 px-6 pb-5 pt-8">
        {arr.map((value, i) => {
          const isCompare = step.comparing?.includes(i)
          const isSwap = step.swapping?.includes(i)
          const isSorted = step.sorted?.includes(i)
          let color = 'bg-base-700 border-base-600 text-base-200'
          if (isSorted) color = 'bg-mint/15 border-mint text-mint'
          if (isCompare) color = 'bg-amber/20 border-amber text-amber'
          if (isSwap) color = 'bg-coral/20 border-coral text-coral'
          return (
            <motion.div
              key={i}
              layout
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className={`flex w-8 items-end justify-center rounded-md border-2 font-mono text-[11px] font-semibold ${color}`}
              style={{ height: `${20 + (value / max) * 75}px` }}
            >
              <span className="mb-1">{value}</span>
            </motion.div>
          )
        })}
      </div>
      <div className="border-t border-base-700/80 px-4 py-2.5">
        <p className="truncate font-mono text-[11px] text-base-400">{step.explanation}</p>
      </div>
    </div>
  )
}
