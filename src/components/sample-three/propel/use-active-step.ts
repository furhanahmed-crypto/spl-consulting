"use client"

import { type RefObject, useEffect, useState } from "react"

/** Index of the `[data-step]` child of `list` currently crossing the viewport middle. */
export function useActiveStep(list: RefObject<HTMLElement | null>): number {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const steps = Array.from(list.current?.querySelectorAll<HTMLElement>("[data-step]") ?? [])
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(steps.indexOf(visible.target as HTMLElement))
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    steps.forEach((step) => observer.observe(step))
    return () => observer.disconnect()
  }, [list])

  return active
}
