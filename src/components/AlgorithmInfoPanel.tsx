import { CheckCircle2, XCircle } from 'lucide-react'
import type { AlgorithmInfo } from '../types'

export default function AlgorithmInfoPanel({ algorithm }: { algorithm: AlgorithmInfo }) {
  return (
    <div className="flex h-full flex-col gap-3 overflow-y-auto p-4 text-[12.5px]">
      <p className="leading-relaxed text-base-200">{algorithm.description}</p>
      <div>
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-base-400">When to use</p>
        <p className="leading-relaxed text-base-300">{algorithm.whenToUse}</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-mint">
            <CheckCircle2 size={12} /> Advantages
          </p>
          <ul className="space-y-1">
            {algorithm.advantages.map((a) => (
              <li key={a} className="text-base-300">
                • {a}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-coral">
            <XCircle size={12} /> Disadvantages
          </p>
          <ul className="space-y-1">
            {algorithm.disadvantages.map((d) => (
              <li key={d} className="text-base-300">
                • {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
