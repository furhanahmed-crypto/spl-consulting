"use client"

import { useEffect, useRef } from "react"

import { FULL_MOTION_QUERY, gsap } from "@/lib/motion"

const WORD = "PROPEL"
const WAVE_AMPLITUDE = 3 // % of width the wave edge swings
const WAVE_CYCLES = 1.5 // crests down the height of the word
const WAVE_SPEED = 14 // radians of drift across the whole scrub
const EDGE_STEPS = 24 // polygon points along the wavy edge

/** Clip polygon covering everything left of a sine-wave edge at `front` %. */
function waveClip(front: number, phase: number): string {
  const edge = Array.from({ length: EDGE_STEPS + 1 }, (_, step) => {
    const y = (step / EDGE_STEPS) * 100
    const x = front + WAVE_AMPLITUDE * Math.sin((y / 100) * Math.PI * 2 * WAVE_CYCLES + phase)
    return `${x.toFixed(2)}% ${y.toFixed(2)}%`
  })
  return `polygon(0% 0%, ${edge.join(", ")}, 0% 100%)`
}

/**
 * Giant outlined wordmark that fills with the orange-to-red brand gradient as it
 * crosses the viewport. The fill's leading edge is a wave that rolls left to right.
 */
export function PropelWordmark() {
  const fillRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const fill = fillRef.current
    if (!fill) return

    const mm = gsap.matchMedia()
    mm.add(FULL_MOTION_QUERY, () => {
      const state = { progress: 0 }
      const render = () => {
        const front = -WAVE_AMPLITUDE + state.progress * (100 + WAVE_AMPLITUDE * 2)
        fill.style.clipPath = waveClip(front, state.progress * WAVE_SPEED)
      }
      render()
      gsap.to(state, {
        progress: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: { trigger: fill, start: "top 85%", end: "top 20%", scrub: 0.6 },
      })
      return () => {
        fill.style.clipPath = ""
      }
    })
    return () => mm.revert()
  }, [])

  return (
    <p
      aria-hidden
      className="relative inline-block font-heading text-[clamp(4rem,17vw,15rem)] leading-[0.8] tracking-tight select-none"
    >
      <span className="s1-outline-text">{WORD}</span>
      <span
        ref={fillRef}
        className="absolute inset-0 bg-gradient-to-r from-primary to-brand-red bg-clip-text text-transparent"
      >
        {WORD}
      </span>
    </p>
  )
}
