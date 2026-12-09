"use client"

import { type RefObject, useEffect, useState } from "react"

/**
 * Measures `[data-beam-node]` chips and the `[data-beam-target]` frame inside `container`
 * and returns curved SVG paths from each chip to the frame's nearest edge.
 */
export function useBeamPaths(container: RefObject<HTMLElement | null>): string[] {
  const [paths, setPaths] = useState<string[]>([])

  useEffect(() => {
    const root = container.current
    const target = root?.querySelector<HTMLElement>("[data-beam-target]")
    if (!root || !target) return

    const measure = () => {
      const base = root.getBoundingClientRect()
      const frame = target.getBoundingClientRect()
      const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-beam-node]"))
      setPaths(
        nodes.map((node, index) => {
          const rect = node.getBoundingClientRect()
          const fromLeft = rect.right <= frame.left
          const startX = (fromLeft ? rect.right : rect.left) - base.left
          const startY = rect.top + rect.height / 2 - base.top
          const endX = (fromLeft ? frame.left : frame.right) - base.left
          const endY = frame.top - base.top + frame.height * (0.3 + 0.2 * (index % 3))
          const midX = (startX + endX) / 2
          return `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`
        }),
      )
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    return () => observer.disconnect()
  }, [container])

  return paths
}
