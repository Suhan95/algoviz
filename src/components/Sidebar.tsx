import { useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { sidebarGroups } from '../algorithms'
import type { AlgorithmInfo } from '../types'

interface SidebarProps {
  activeId: string
  onSelect: (algo: AlgorithmInfo) => void
  className?: string
}

export default function Sidebar({ activeId, onSelect, className = '' }: SidebarProps) {
  const [query, setQuery] = useState('')
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  const toggle = (label: string) => setCollapsed((c) => ({ ...c, [label]: !c[label] }))

  const filteredGroups = sidebarGroups
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => i.name.toLowerCase().includes(query.toLowerCase())),
    }))
    .filter((g) => g.items.length > 0)

  return (
    <aside className={`flex h-full flex-col border-r border-base-700/80 bg-base-850/60 ${className}`}>
      <div className="border-b border-base-700/80 p-3">
        <div className="flex items-center gap-2 rounded-md border border-base-600 bg-base-800 px-2.5 py-1.5">
          <Search size={14} className="text-base-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search algorithms..."
            className="focus-ring w-full bg-transparent text-[13px] text-base-100 placeholder:text-base-400"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-3">
        {filteredGroups.map((group) => (
          <div key={group.label} className="mb-1">
            <button
              onClick={() => toggle(group.label)}
              className="focus-ring flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-[11px] font-semibold uppercase tracking-wider text-base-400 hover:text-base-200"
            >
              {group.label}
              <ChevronDown
                size={13}
                className={`transition-transform ${collapsed[group.label] ? '-rotate-90' : ''}`}
              />
            </button>
            {!collapsed[group.label] && (
              <ul className="mt-0.5 space-y-0.5">
                {group.items.map((item) => {
                  const active = item.id === activeId
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => onSelect(item)}
                        className={`focus-ring group flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors ${
                          active
                            ? 'bg-accent/15 text-accent-soft'
                            : 'text-base-300 hover:bg-base-700/50 hover:text-base-100'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            active ? 'bg-accent' : 'bg-base-500 group-hover:bg-base-300'
                          }`}
                        />
                        {item.name}
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        ))}
        {filteredGroups.length === 0 && (
          <p className="px-2.5 py-4 text-[13px] text-base-400">No algorithms match "{query}".</p>
        )}
      </div>
    </aside>
  )
}
