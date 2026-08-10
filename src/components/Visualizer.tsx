import { AnimatePresence, motion } from 'framer-motion'
import type { AlgorithmCategory, VisualizationStep } from '../types'
import ArrayView from './visualizers/ArrayView'
import StackView from './visualizers/StackView'
import QueueView from './visualizers/QueueView'
import LinkedListView from './visualizers/LinkedListView'
import TreeView from './visualizers/TreeView'
import GraphView from './visualizers/GraphView'

interface VisualizerProps {
  category: AlgorithmCategory
  step: VisualizationStep
}

export default function Visualizer({ category, step }: VisualizerProps) {
  return (
    <div className="relative h-full w-full">
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={category}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="relative h-full w-full"
        >
          {(category === 'sorting' || category === 'searching') && <ArrayView step={step} />}
          {category === 'stack' && <StackView step={step} />}
          {category === 'queue' && <QueueView step={step} />}
          {category === 'linkedlist' && <LinkedListView step={step} />}
          {category === 'tree' && <TreeView step={step} />}
          {category === 'graph' && <GraphView step={step} />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
