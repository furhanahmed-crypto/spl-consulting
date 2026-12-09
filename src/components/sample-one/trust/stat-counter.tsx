"use client"

import { useEffect, useRef } from "react"

import { FULL_MOTION_QUERY, gsap } from "@/lib/motion"

type StatCounterProps = { value: number; label: string }

/** Counts up from zero when scrolled into view. Server HTML shows the real value. */
export function StatCounter({ value, label }: StatCounterProps) {
  const numberRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = numberRef.current
    if (!el) return

    const mm = gsap.matchMedia()
    mm.add(FULL_MOTION_QUERY, () => {
      const counter = { current: 0 }
      el.textContent = "0"
      gsap.to(counter, {
        current: value,
        duration: 2.2,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate: () => {
          el.textContent = String(Math.round(counter.current))
        },
      })
      return () => {
        el.textContent = String(value)
      }
    })
    return () => mm.revert()
  }, [value])

  return (
    <div className="space-y-2 px-6 py-8">
      <span aria-hidden className="block h-0.5 w-6 bg-primary" />
      <p className="font-heading text-5xl tracking-tight text-foreground sm:text-6xl">
        <span ref={numberRef}>{value}</span>
        <span className="text-primary">+</span>
      </p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
