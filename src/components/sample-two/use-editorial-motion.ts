"use client"

import { type RefObject, useEffect } from "react"

import { FULL_MOTION_QUERY, gsap } from "@/lib/motion"

const EDITORIAL_EASE = "power4.out"

/**
 * Editorial reveals inside `scope`:
 * - `[data-lines]` groups: each child `[data-line]` rises out of its masked row.
 * - `[data-curtain]`: clip-path wipes up; `[data-curtain-zoom]` inside settles from 1.2x.
 * - `[data-fade]`: soft rise and fade.
 */
export function useEditorialMotion(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = scope.current
    if (!root) return

    const mm = gsap.matchMedia()
    mm.add(FULL_MOTION_QUERY, () => {
      root.querySelectorAll<HTMLElement>("[data-lines]").forEach((group) => {
        gsap.from(group.querySelectorAll("[data-line]"), {
          yPercent: 110,
          duration: 1.3,
          stagger: 0.09,
          ease: EDITORIAL_EASE,
          scrollTrigger: { trigger: group, start: "top 88%", once: true },
        })
      })

      root.querySelectorAll<HTMLElement>("[data-curtain]").forEach((curtain) => {
        const trigger = { trigger: curtain, start: "top 85%", once: true }
        gsap.fromTo(
          curtain,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: trigger },
        )
        const zoom = curtain.querySelector("[data-curtain-zoom]")
        if (zoom) gsap.from(zoom, { scale: 1.2, duration: 2.2, ease: "expo.out", scrollTrigger: trigger })
      })

      root.querySelectorAll<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, {
          y: 24,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          delay: Number(el.dataset.fade) || 0,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        })
      })
    })
    return () => mm.revert()
  }, [scope])
}
