import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import { sidebarGroups } from '../algorithms'

export default function Learn() {
  return (
    <div className="min-h-screen bg-base-900">
      <Navbar />
      <div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-accent-soft">Reference</p>
        <h1 className="mb-3 font-display text-3xl font-semibold text-base-100">Learn</h1>
        <p className="mb-10 max-w-xl text-[14px] text-base-300">
          A quick reference for every algorithm and data structure available in the visualizer. Click any card to
          open it directly in the interactive tool.
        </p>

        {sidebarGroups.map((group) => (
          <div key={group.label} className="mb-10">
            <h2 className="mb-3 font-display text-[15px] font-semibold text-base-100">{group.label}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {group.items.map((algo) => (
                <Link
                  key={algo.id}
                  to={`/visualizer?algo=${algo.id}`}
                  className="focus-ring group flex items-start justify-between gap-3 rounded-xl border border-base-700 bg-base-850/60 p-4 transition-all hover:-translate-y-0.5 hover:border-accent/40"
                >
                  <div>
                    <h3 className="mb-1 font-display text-[14px] font-semibold text-base-100">{algo.name}</h3>
                    <p className="line-clamp-2 text-[12.5px] text-base-300">{algo.description}</p>
                    <span className="mt-2 inline-block rounded bg-base-700 px-1.5 py-0.5 font-mono text-[10.5px] text-base-300">
                      avg {algo.complexity.average}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="mt-1 shrink-0 text-base-500 transition-colors group-hover:text-accent-soft"
                  />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
