"use client"

import { useEffect, useState } from "react"

import { prefersReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

type RotatingWordProps = { words: readonly string[]; intervalMs?: number }

const DEFAULT_INTERVAL_MS = 2400

/** Cycles through `words` with a short slide-up. Holds the first word when motion is reduced. */
export function RotatingWord({ words, intervalMs = DEFAULT_INTERVAL_MS }: RotatingWordProps) {
  // Counts every change; the first word renders without an entrance animation.
  const [tick, setTick] = useState(0)
  const index = tick % words.length

  useEffect(() => {
    if (words.length < 2 || prefersReducedMotion()) return
    const timer = window.setInterval(() => setTick((current) => current + 1), intervalMs)
    return () => window.clearInterval(timer)
  }, [words.length, intervalMs])

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <span className="sr-only">{words.join(", ")}</span>
      <span
        key={tick}
        aria-hidden
        className={cn(
          "bg-gradient-to-r from-primary to-brand-red bg-clip-text whitespace-nowrap text-transparent",
          tick > 0 && "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500",
        )}
      >
        {words[index]}
      </span>
    </span>
  )
}
