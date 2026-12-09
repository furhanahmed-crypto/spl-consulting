"use client"

import { type RefObject, useEffect } from "react"

import { FULL_MOTION_QUERY, gsap } from "@/lib/motion"

const REVEAL_DISTANCE = 48
const PARALLAX_RANGE = 40

/**
 * Inside `scope`: fades up every `[data-reveal]` element (value = delay in s)
 * and drifts every `[data-speed]` layer (value = depth, e.g. 0.3) on scroll.
 * Does nothing when the user prefers reduced motion.
 */
export function useSectionMotion(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = scope.current
    if (!root) return

    const mm = gsap.matchMedia()
    mm.add(FULL_MOTION_QUERY, () => {
      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: REVEAL_DISTANCE,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          delay: Number(el.dataset.reveal) || 0,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        })
      })

      root.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
        const shift = (Number(el.dataset.speed) || 0) * PARALLAX_RANGE
        gsap.fromTo(
          el,
          { yPercent: -shift },
          {
            yPercent: shift,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        )
      })
    })

    return () => mm.revert()
  }, [scope])
}
