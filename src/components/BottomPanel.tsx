import { useState } from 'react'
import type { AlgorithmInfo, VisualizationStep } from '../types'
import VariablesPanel from './VariablesPanel'
import ExplanationPanel from './ExplanationPanel'
import ComplexityPanel from './ComplexityPanel'
import AlgorithmInfoPanel from './AlgorithmInfoPanel'

interface BottomPanelProps {
  step: VisualizationStep
  stepIndex: number
  algorithm: AlgorithmInfo
}

type TabId = 'variables' | 'explanation' | 'complexity' | 'about'

const tabs: { id: TabId; label: string }[] = [
  { id: 'explanation', label: 'Explanation' },
  { id: 'variables', label: 'Variables' },
  { id: 'complexity', label: 'Complexity' },
  { id: 'about', label: 'About' },
]

export default function BottomPanel({ step, stepIndex, algorithm }: BottomPanelProps) {
  const [active, setActive] = useState<TabId>('explanation')

  return (
    <div className="flex h-full flex-col border-t border-base-700/80 bg-base-850/60 md:h-full md:border-l md:border-t-0">
      <div className="flex shrink-0 border-b border-base-700/80">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`focus-ring flex-1 px-3 py-2.5 text-[12.5px] font-medium transition-colors md:flex-none md:px-4 ${
              active === tab.id
                ? 'border-b-2 border-accent text-base-100'
                : 'border-b-2 border-transparent text-base-400 hover:text-base-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="min-h-0 flex-1">
        {active === 'explanation' && <ExplanationPanel step={step} stepIndex={stepIndex} />}
        {active === 'variables' && <VariablesPanel step={step} />}
        {active === 'complexity' && <ComplexityPanel complexity={algorithm.complexity} />}
        {active === 'about' && <AlgorithmInfoPanel algorithm={algorithm} />}
      </div>
    </div>
  )
}
