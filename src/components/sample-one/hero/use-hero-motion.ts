"use client"

import { type RefObject, useEffect } from "react"

import { FULL_MOTION_QUERY, gsap } from "@/lib/motion"

/** Hero entrance (words, horizon, visual), white cursor light and a gentle scroll-out. */
export function useHeroMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current
    const copy = root?.querySelector<HTMLElement>("[data-hero-copy]")
    const media = root?.querySelector<HTMLElement>("[data-hero-media]")
    const horizon = root?.querySelector<HTMLElement>("[data-horizon]")
    const glow = root?.querySelector<HTMLElement>("[data-horizon-glow]")
    if (!root || !copy || !media || !horizon || !glow) return

    const mm = gsap.matchMedia()
    mm.add(FULL_MOTION_QUERY, () => {
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from(copy.querySelectorAll("[data-word]"), { yPercent: 110, duration: 1.2, stagger: 0.06 })
        .from(copy.querySelectorAll("[data-intro]"), { y: 20, autoAlpha: 0, duration: 1, stagger: 0.1 }, "-=0.9")
        .from(horizon, { y: 140, autoAlpha: 0, duration: 2.4, ease: "expo.out" }, 0.2)
        .from(glow, { opacity: 0, duration: 2.4, ease: "power2.inOut" }, 0.6)
        .from(media, { y: 90, autoAlpha: 0, duration: 1.6 }, 0.7)

      const onPointerMove = (event: PointerEvent) => {
        const rect = root.getBoundingClientRect()
        gsap.to(root, {
          "--sx": `${event.clientX - rect.left}px`,
          "--sy": `${event.clientY - rect.top}px`,
          duration: 0.9,
          ease: "power3.out",
          overwrite: true,
        })
      }
      root.addEventListener("pointermove", onPointerMove)

      const pastHero = { trigger: root, start: "top top", end: "bottom top", scrub: true }
      gsap.to(copy, { y: -70, autoAlpha: 0.25, ease: "none", scrollTrigger: pastHero })
      gsap.to(media, { y: -60, ease: "none", scrollTrigger: pastHero })

      return () => root.removeEventListener("pointermove", onPointerMove)
    })

    return () => mm.revert()
  }, [rootRef])
}
