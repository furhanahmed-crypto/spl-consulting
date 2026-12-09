"use client"

import { useEffect, useRef } from "react"

import { FULL_MOTION_QUERY, gsap } from "@/lib/motion"

const WORD = "PROPEL"

/** Giant outlined wordmark that fills with brand colour as it crosses the viewport. */
export function PropelWordmark() {
  const fillRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const fill = fillRef.current
    if (!fill) return

    const mm = gsap.matchMedia()
    mm.add(FULL_MOTION_QUERY, () => {
      gsap.fromTo(
        fill,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          ease: "none",
          scrollTrigger: { trigger: fill, start: "top 85%", end: "top 25%", scrub: true },
        },
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <p
      aria-hidden
      className="relative font-heading text-[clamp(4rem,17vw,15rem)] leading-[0.8] tracking-tight select-none"
    >
      <span className="s1-outline-text">{WORD}</span>
      <span ref={fillRef} className="absolute inset-0 text-foreground">
        {WORD}
      </span>
    </p>
  )
}
