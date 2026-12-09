"use client"

import Image from "next/image"
import { useRef } from "react"

import { MetricCell } from "./metric-cell"
import { CLIENTS, STATS } from "@/constants/brandContent"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"

const copy = SECTION_COPY.trust
const CORNERS = ["-top-1.5 -left-1.5", "-top-1.5 -right-1.5", "-bottom-1.5 -left-1.5", "-bottom-1.5 -right-1.5"] as const

/** Blueprint ledger: metrics in a ruled grid with "+" registration marks, then client logos. */
export function MetricsLedger() {
  const rootRef = useRef<HTMLElement>(null)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="trust" aria-labelledby="s3-trust-title" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p data-reveal className="text-center font-mono text-xs text-primary">{copy.eyebrow}</p>
        <h2 id="s3-trust-title" data-reveal="0.06" className="mx-auto mt-4 max-w-3xl text-center text-3xl leading-tight text-balance sm:text-4xl">
          {copy.title}
        </h2>

        <div data-reveal="0.12" className="relative mt-12 grid grid-cols-2 divide-border/70 border border-border/70 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
          {CORNERS.map((position) => (
            <span key={position} aria-hidden className={`absolute ${position} font-mono text-xs leading-none text-primary`}>+</span>
          ))}
          {STATS.map((stat) => <MetricCell key={stat.label} value={stat.value} label={stat.label} />)}
        </div>

        <ul data-reveal="0.18" className="grid grid-cols-2 border-x border-b border-border/70 sm:grid-cols-4 lg:grid-cols-7">
          {CLIENTS.map((client) => (
            <li key={client.name} className="grid place-items-center border-border/70 p-5 not-last:border-r">
              <Image src={client.logo} alt={client.name} width={227} height={101} className="h-10 w-auto rounded-md opacity-75 transition-opacity hover:opacity-100" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
