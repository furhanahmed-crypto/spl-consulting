"use client"

import { useEffect, useRef } from "react"

import { FULL_MOTION_QUERY, gsap } from "@/lib/motion"

type WordRevealProps = { text: string; delay?: number; className?: string }

/** Words rise into focus one after another (blur to sharp). Static with reduced motion. */
export function WordReveal({ text, delay = 0, className }: WordRevealProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add(FULL_MOTION_QUERY, () => {
      gsap.from(el.querySelectorAll("[data-word]"), {
        yPercent: 35,
        autoAlpha: 0,
        filter: "blur(12px)",
        duration: 1.1,
        delay,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "filter",
      })
    })
    return () => mm.revert()
  }, [delay])

  return (
    <span ref={ref} aria-hidden className={className}>
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} data-word className="inline-block pr-[0.24em] last:pr-0">
          {word}
        </span>
      ))}
    </span>
  )
}
