"use client"

import { useRef } from "react"

import { HeroCopy } from "./hero-copy"
import { useHeroMotion } from "./use-hero-motion"
import { Horizon } from "../horizon"
import { HeroPlaceholder } from "../placeholders/HeroPlaceholder"
import { Stars } from "../stars"
import { useSectionMotion } from "@/hooks/useSectionMotion"

/** Night-sky opening: top light, stars, headline, then the hero visual rising off a lit horizon. */
export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null)
  useHeroMotion(rootRef)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="top" className="relative isolate overflow-hidden pt-36 sm:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-svh">
        <div className="s1-top-light absolute inset-0" />
        <div className="s1-grid absolute inset-0" />
        <Stars />
      </div>

      <HeroCopy />

      <div className="relative mt-20 sm:mt-28">
        <Horizon className="top-0" />
        <div data-hero-media className="relative mx-auto max-w-6xl px-6 pt-14 pb-24 sm:pt-20">
          <HeroPlaceholder />
        </div>
      </div>
    </section>
  )
}
