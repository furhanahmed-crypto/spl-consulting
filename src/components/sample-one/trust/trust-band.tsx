"use client"

import { useRef } from "react"

import { LogoMarquee } from "./logo-marquee"
import { StatCounter } from "./stat-counter"
import { STATS } from "@/constants/brandContent"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"

const copy = SECTION_COPY.trust

/** Credibility band: count-up stats and the client logo marquee. */
export function TrustBand() {
  const rootRef = useRef<HTMLElement>(null)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="trust" aria-labelledby="trust-title" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p data-reveal className="text-center text-xs tracking-[0.3em] text-primary uppercase">
          {copy.eyebrow}
        </p>
        <h2 id="trust-title" data-reveal="0.08" className="mx-auto mt-5 max-w-3xl text-center text-3xl leading-tight text-balance sm:text-4xl">
          {copy.title}
        </h2>

        <div
          data-reveal="0.16"
          className="s1-glass mt-14 grid grid-cols-2 divide-border/60 overflow-hidden rounded-[2rem] sm:grid-cols-3 lg:grid-cols-5 lg:divide-x"
        >
          {STATS.map((stat) => (
            <StatCounter key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>

      <div data-reveal="0.24" className="mt-16">
        <p className="mb-6 text-center text-xs tracking-[0.3em] text-muted-foreground uppercase">
          Trusted by enterprise teams
        </p>
        <LogoMarquee />
      </div>
    </section>
  )
}
