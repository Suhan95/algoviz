import type { VisualizationStep } from '../types'

export default function VariablesPanel({ step }: { step: VisualizationStep }) {
  const entries = Object.entries(step.variables ?? {})

  return (
    <div className="flex h-full flex-col gap-2 overflow-y-auto p-4">
      {entries.length === 0 && <p className="text-[12px] text-base-500">No variables at this step.</p>}
      {entries.map(([key, value]) => (
        <div
          key={key}
          className="flex items-center justify-between rounded-md border border-base-700 bg-base-800/70 px-3 py-2 font-mono text-[12.5px]"
        >
          <span className="text-base-300">{key}</span>
          <span className="font-semibold text-accent-soft">{String(value)}</span>
        </div>
      ))}
    </div>
  )
}
