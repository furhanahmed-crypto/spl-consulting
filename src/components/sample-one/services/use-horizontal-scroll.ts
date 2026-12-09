"use client"

import { type RefObject, useEffect } from "react"

import { DESKTOP_MOTION_QUERY, gsap } from "@/lib/motion"

/**
 * Desktop + full motion only: pins `section` and scrubs `track` sideways
 * by its overflow width. Elsewhere the track stays a native swipe row.
 */
export function useHorizontalScroll(
  sectionRef: RefObject<HTMLElement | null>,
  trackRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const mm = gsap.matchMedia()
    mm.add(DESKTOP_MOTION_QUERY, () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })
    })
    return () => mm.revert()
  }, [sectionRef, trackRef])
}
