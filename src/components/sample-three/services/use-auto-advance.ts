"use client"

import { useEffect, useState } from "react"

import { prefersReducedMotion } from "@/lib/motion"

/** Index that advances every `intervalMs` unless paused or motion is reduced. */
export function useAutoAdvance(count: number, intervalMs: number) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || prefersReducedMotion()) return
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), intervalMs)
    return () => window.clearTimeout(timer)
  }, [index, paused, count, intervalMs])

  return { index, setIndex, paused, setPaused }
}
