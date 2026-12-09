"use client"

import { type RefObject, useEffect } from "react"

import { FULL_MOTION_QUERY, gsap } from "@/lib/motion"

/** Counts the element's text from 0 to `value` when it scrolls into view. Server HTML keeps the real value. */
export function useCountUp(ref: RefObject<HTMLElement | null>, value: number) {
  useEffect(() => {
    const el = ref.current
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
  }, [ref, value])
}
