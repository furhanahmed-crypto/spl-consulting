"use client"

import Lenis from "lenis"
import "lenis/dist/lenis.css"
import { type ReactNode, useEffect } from "react"

import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/motion"

const HEADER_OFFSET = -96

/** Lenis smooth scroll driven by the GSAP ticker so ScrollTrigger stays in sync. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: HEADER_OFFSET } })
    const tick = (seconds: number) => lenis.raf(seconds * 1000)

    lenis.on("scroll", ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
    }
  }, [])

  return children
}
