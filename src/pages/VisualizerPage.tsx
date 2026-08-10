import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import CodeEditor from '../components/CodeEditor'
import Visualizer from '../components/Visualizer'
import Controls from '../components/Controls'
import BottomPanel from '../components/BottomPanel'
import InputControls from '../components/InputControls'
import { algorithms } from '../algorithms'
import { usePlayback } from '../hooks/usePlayback'
import type { AlgorithmInfo } from '../types'

function randomArray(size: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 45) + 1)
}

export default function VisualizerPage() {
  const [searchParams] = useSearchParams()
  const initial = useMemo(() => {
    const requested = searchParams.get('algo')
    return algorithms.find((a) => a.id === requested) ?? algorithms[0]
  }, [searchParams])

  const [algorithm, setAlgorithm] = useState<AlgorithmInfo>(initial)
  const [input, setInput] = useState<number[]>(initial.defaultInput)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const needsInput = algorithm.category === 'sorting' || algorithm.category === 'searching' || ['stack', 'queue', 'linkedlist', 'tree'].includes(algorithm.category)

  const steps = useMemo(() => algorithm.generateSteps(input), [algorithm, input])
  const playback = usePlayback(steps)

  const selectAlgorithm = (algo: AlgorithmInfo) => {
    setAlgorithm(algo)
    setInput(algo.defaultInput)
    setMobileSidebarOpen(false)
  }

  return (
    <div className="flex h-screen flex-col bg-base-900">
      <Navbar />

      {/* Sub-header: algorithm title + input controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-base-700/80 bg-base-850/50 px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileSidebarOpen((o) => !o)}
            className="focus-ring rounded-md border border-base-600 p-1.5 text-base-300 lg:hidden"
          >
            {mobileSidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-[15px] font-semibold text-base-100">{algorithm.name}</h1>
              <span className="rounded bg-base-700 px-1.5 py-0.5 font-mono text-[10.5px] text-base-300">
                {algorithm.groupLabel}
              </span>
            </div>
          </div>
        </div>
        {needsInput && (
          <InputControls
            disabled={playback.isPlaying}
            onRandom={(size) => setInput(randomArray(size))}
            onCustom={(values) => setInput(values)}
          />
        )}
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Sidebar - desktop always visible, mobile toggled */}
        <Sidebar
          activeId={algorithm.id}
          onSelect={selectAlgorithm}
          className={`w-64 shrink-0 ${mobileSidebarOpen ? 'fixed inset-y-0 left-0 top-[113px] z-30 lg:static lg:top-0' : 'hidden lg:flex'}`}
        />
        {mobileSidebarOpen && (
          <div
            className="fixed inset-0 top-[113px] z-20 bg-black/50 lg:hidden"
            onClick={() => setMobileSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-2">
            <div className="min-h-[260px] border-b border-base-700/80 md:border-b-0 md:border-r">
              <CodeEditor code={algorithm.code} currentLine={playback.currentStep?.currentLine ?? 1} />
            </div>
            <div className="min-h-[260px] bg-base-900">
              <Visualizer category={algorithm.category} step={playback.currentStep} />
            </div>
          </div>

          <Controls
            isPlaying={playback.isPlaying}
            stepIndex={playback.stepIndex}
            totalSteps={playback.totalSteps}
            speed={playback.speed}
            onTogglePlay={playback.togglePlay}
            onNext={playback.next}
            onPrevious={playback.previous}
            onReset={playback.reset}
            onSpeedChange={playback.setSpeed}
            onScrub={playback.goTo}
          />

          <div className="h-56 shrink-0 md:h-48">
            <BottomPanel step={playback.currentStep} stepIndex={playback.stepIndex} algorithm={algorithm} />
          </div>
        </div>
      </div>
    </div>
  )
}
