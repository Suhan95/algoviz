import { useCallback, useEffect, useRef, useState } from 'react'
import type { VisualizationStep } from '../types'

export function usePlayback(steps: VisualizationStep[]) {
  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  // speed: 1 (slow) - 5 (fast). Maps to a delay in ms.
  const [speed, setSpeed] = useState(3)
  const timerRef = useRef<number | null>(null)

  const clampIndex = useCallback(
    (idx: number) => Math.max(0, Math.min(steps.length - 1, idx)),
    [steps.length]
  )

  const next = useCallback(() => {
    setStepIndex((i) => {
      const nextIdx = i + 1
      if (nextIdx >= steps.length) {
        setIsPlaying(false)
        return i
      }
      return nextIdx
    })
  }, [steps.length])

  const previous = useCallback(() => {
    setIsPlaying(false)
    setStepIndex((i) => clampIndex(i - 1))
  }, [clampIndex])

  const reset = useCallback(() => {
    setIsPlaying(false)
    setStepIndex(0)
  }, [])

  const play = useCallback(() => {
    if (stepIndex >= steps.length - 1) setStepIndex(0)
    setIsPlaying(true)
  }, [stepIndex, steps.length])

  const pause = useCallback(() => setIsPlaying(false), [])

  const togglePlay = useCallback(() => {
    if (isPlaying) pause()
    else play()
  }, [isPlaying, pause, play])

  const goTo = useCallback(
    (idx: number) => {
      setIsPlaying(false)
      setStepIndex(clampIndex(idx))
    },
    [clampIndex]
  )

  useEffect(() => {
    if (!isPlaying) return
    const delay = 1200 - speed * 200 // speed 1 -> 1000ms, speed 5 -> 200ms
    timerRef.current = window.setTimeout(() => {
      next()
    }, Math.max(120, delay))
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [isPlaying, speed, stepIndex, next])

  // Reset playback whenever the underlying steps array changes (new algorithm/input)
  useEffect(() => {
    setStepIndex(0)
    setIsPlaying(false)
  }, [steps])

  const currentStep = steps[stepIndex] ?? steps[steps.length - 1]

  return {
    stepIndex,
    currentStep,
    isPlaying,
    speed,
    setSpeed,
    next,
    previous,
    reset,
    play,
    pause,
    togglePlay,
    goTo,
    totalSteps: steps.length,
  }
}
