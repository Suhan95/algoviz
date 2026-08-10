import { useState } from 'react'
import { Shuffle, Wand2 } from 'lucide-react'

interface InputControlsProps {
  onRandom: (size: number) => void
  onCustom: (values: number[]) => void
  disabled?: boolean
}

export default function InputControls({ onRandom, onCustom, disabled }: InputControlsProps) {
  const [size, setSize] = useState(7)
  const [customText, setCustomText] = useState('')
  const [error, setError] = useState<string | null>(null)

  const applyCustom = () => {
    const cleaned = customText.replace(/[[\]]/g, '')
    const values = cleaned
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean)
      .map(Number)

    if (values.length === 0 || values.some((v) => Number.isNaN(v))) {
      setError('Enter comma-separated numbers, e.g. 5, 2, 8, 1')
      return
    }
    if (values.length > 14) {
      setError('Please use 14 numbers or fewer.')
      return
    }
    setError(null)
    onCustom(values)
  }

  return (
    <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
      <div className="flex items-center gap-1.5 rounded-md border border-base-600 bg-base-800 px-2 py-1">
        <span className="text-base-400">Size</span>
        <input
          type="range"
          min={4}
          max={12}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="h-1.5 w-20 cursor-pointer appearance-none rounded-full bg-base-700 accent-accent"
        />
        <span className="w-4 font-mono text-base-200">{size}</span>
      </div>
      <button
        disabled={disabled}
        onClick={() => onRandom(size)}
        className="focus-ring flex items-center gap-1.5 rounded-md border border-base-600 bg-base-800 px-3 py-1.5 font-medium text-base-200 transition-colors hover:border-accent/60 hover:text-accent-soft disabled:opacity-40"
      >
        <Shuffle size={13} /> Generate Random Array
      </button>

      <div className="flex items-center gap-1.5">
        <input
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="[5, 2, 8, 1, 9]"
          className="focus-ring w-36 rounded-md border border-base-600 bg-base-800 px-2.5 py-1.5 font-mono text-base-100 placeholder:text-base-500"
        />
        <button
          disabled={disabled}
          onClick={applyCustom}
          className="focus-ring flex items-center gap-1.5 rounded-md border border-base-600 bg-base-800 px-3 py-1.5 font-medium text-base-200 transition-colors hover:border-accent/60 hover:text-accent-soft disabled:opacity-40"
        >
          <Wand2 size={13} /> Use Input
        </button>
      </div>
      {error && <span className="text-coral">{error}</span>}
    </div>
  )
}
