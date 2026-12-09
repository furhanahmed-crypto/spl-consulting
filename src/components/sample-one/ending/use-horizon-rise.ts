"use client"

import { type RefObject, useEffect } from "react"

import { DESKTOP_MOTION_QUERY, FULL_MOTION_QUERY, gsap } from "@/lib/motion"

const PIN_LENGTH = "+=140%"
const DIM_WORD_OPACITY = 0.12
const HORIZON_START_PX = 160

/**
 * The ending's sunrise: scroll lights the headline word by word while the
 * horizon climbs and its rim brightens, then the CTA arrives.
 * Desktop pins the stage; small screens scrub as it passes; reduced motion shows the end state.
 */
export function useHorizonRise(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current
    const horizon = root?.querySelector<HTMLElement>("[data-horizon]")
    const glow = root?.querySelector<HTMLElement>("[data-horizon-glow]")
    if (!root || !horizon || !glow) return

    const mm = gsap.matchMedia()
    mm.add({ motion: FULL_MOTION_QUERY, desktop: DESKTOP_MOTION_QUERY }, (context) => {
      if (!context.conditions?.motion) return

      const scrollTrigger = context.conditions.desktop
        ? { trigger: root, start: "top top", end: PIN_LENGTH, pin: true, scrub: 1 }
        : { trigger: root, start: "top 70%", end: "bottom bottom", scrub: 1 }

      gsap
        .timeline({ scrollTrigger, defaults: { ease: "none" } })
        .fromTo(root.querySelectorAll("[data-rise-word]"), { opacity: DIM_WORD_OPACITY }, { opacity: 1, stagger: 0.1, duration: 0.4 }, 0)
        .fromTo(horizon, { y: HORIZON_START_PX }, { y: 0, duration: 1 }, 0)
        .fromTo(glow, { opacity: 0.15 }, { opacity: 1, duration: 1 }, 0)
        .from(root.querySelectorAll("[data-rise-finale]"), { y: 24, autoAlpha: 0, stagger: 0.08, duration: 0.25 }, 0.75)
    })
    return () => mm.revert()
  }, [rootRef])
}
