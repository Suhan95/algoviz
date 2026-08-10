import type { ComplexityInfo } from '../types'

function barWidth(label: string) {
  if (label.includes('n²') || label.includes('n^2')) return '90%'
  if (label.includes('n log n')) return '65%'
  if (label.includes('V+E') || label.includes('log V')) return '65%'
  if (label === 'O(n)') return '45%'
  if (label.includes('log n')) return '30%'
  return '15%'
}

export default function ComplexityPanel({ complexity }: { complexity: ComplexityInfo }) {
  const rows: { label: string; value: string; color: string }[] = [
    { label: 'Best', value: complexity.best, color: 'bg-mint' },
    { label: 'Average', value: complexity.average, color: 'bg-amber' },
    { label: 'Worst', value: complexity.worst, color: 'bg-coral' },
  ]

  return (
    <div className="flex h-full flex-col gap-2.5 overflow-y-auto p-4">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center gap-3">
          <span className="w-14 shrink-0 text-[11.5px] text-base-400">{row.label}</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-base-700">
            <div className={`h-full rounded-full ${row.color}`} style={{ width: barWidth(row.value) }} />
          </div>
          <span className="w-16 shrink-0 text-right font-mono text-[12px] font-semibold text-base-100">{row.value}</span>
        </div>
      ))}
      <div className="mt-1 flex items-center justify-between border-t border-base-700 pt-2.5">
        <span className="text-[11.5px] text-base-400">Space</span>
        <span className="font-mono text-[12px] font-semibold text-accent-soft">{complexity.space}</span>
      </div>
    </div>
  )
}
