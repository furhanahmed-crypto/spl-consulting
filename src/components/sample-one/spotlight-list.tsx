"use client"

import type { PointerEvent, ReactNode } from "react"

type SpotlightListProps = { className?: string; children: ReactNode }

/** List wrapper that feeds the pointer position to `.s1-spot-card` children. */
export function SpotlightList({ className, children }: SpotlightListProps) {
  const handlePointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const card = (event.target as HTMLElement).closest<HTMLElement>(".s1-spot-card")
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`)
    card.style.setProperty("--my", `${event.clientY - rect.top}px`)
  }

  return (
    <ul className={className} onPointerMove={handlePointerMove}>
      {children}
    </ul>
  )
}
