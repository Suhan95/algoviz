import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react'

interface ControlsProps {
  isPlaying: boolean
  stepIndex: number
  totalSteps: number
  speed: number
  onTogglePlay: () => void
  onNext: () => void
  onPrevious: () => void
  onReset: () => void
  onSpeedChange: (speed: number) => void
  onScrub: (index: number) => void
}

export default function Controls({
  isPlaying,
  stepIndex,
  totalSteps,
  speed,
  onTogglePlay,
  onNext,
  onPrevious,
  onReset,
  onSpeedChange,
  onScrub,
}: ControlsProps) {
  const atStart = stepIndex === 0
  const atEnd = stepIndex >= totalSteps - 1

  return (
    <div className="flex flex-col gap-2.5 border-t border-base-700/80 bg-base-850/70 px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="w-16 shrink-0 font-mono text-[11px] text-base-400">
          {stepIndex + 1}/{totalSteps}
        </span>
        <input
          type="range"
          min={0}
          max={Math.max(totalSteps - 1, 0)}
          value={stepIndex}
          onChange={(e) => onScrub(Number(e.target.value))}
          className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-base-700 accent-accent"
          aria-label="Scrub through steps"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <button
            onClick={onReset}
            title="Reset"
            className="focus-ring rounded-md border border-base-600 p-2 text-base-300 transition-colors hover:border-base-500 hover:text-base-100"
          >
            <RotateCcw size={15} />
          </button>
          <button
            onClick={onPrevious}
            disabled={atStart}
            title="Previous step"
            className="focus-ring rounded-md border border-base-600 p-2 text-base-300 transition-colors hover:border-base-500 hover:text-base-100 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <SkipBack size={15} />
          </button>
          <button
            onClick={onTogglePlay}
            title={isPlaying ? 'Pause' : 'Play'}
            className="focus-ring flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-[13px] font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={onNext}
            disabled={atEnd}
            title="Next step"
            className="focus-ring rounded-md border border-base-600 p-2 text-base-300 transition-colors hover:border-base-500 hover:text-base-100 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <SkipForward size={15} />
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[11px] text-base-400">Slow</span>
          <input
            type="range"
            min={1}
            max={5}
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-base-700 accent-amber"
            aria-label="Playback speed"
          />
          <span className="font-mono text-[11px] text-base-400">Fast</span>
        </div>
      </div>
    </div>
  )
}
