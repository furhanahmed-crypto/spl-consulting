"use client"

import { type RefObject, useEffect } from "react"

import { FULL_MOTION_QUERY, gsap, ScrollTrigger } from "@/lib/motion"

/** Scrubs the timeline rail and lights each `[data-node]` as the reader passes it. */
export function useTimelineFill(listRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const list = listRef.current
    const rail = list?.querySelector<HTMLElement>("[data-rail-fill]")
    if (!list || !rail) return

    const mm = gsap.matchMedia()
    mm.add(FULL_MOTION_QUERY, () => {
      gsap.fromTo(
        rail,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: true } },
      )
      list.querySelectorAll<HTMLElement>("[data-node]").forEach((node) => {
        ScrollTrigger.create({ trigger: node, start: "top 60%", toggleClass: { targets: node, className: "s2-node-active" } })
      })
    })
    return () => mm.revert()
  }, [listRef])
}
