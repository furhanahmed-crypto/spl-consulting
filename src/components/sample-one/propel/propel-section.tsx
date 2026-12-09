"use client"

import { useRef } from "react"

import { PropelWordmark } from "./propel-wordmark"
import { PHASE_ICONS } from "@/components/shared/content-icons"
import { SectionHeading } from "../section-heading"
import { SpotlightList } from "../spotlight-list"
import { PROPEL_PHASES } from "@/constants/propel"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"

const copy = SECTION_COPY.propel
const COLUMNS = 4

/** PROPEL framework: scrubbed wordmark over eight phase cards with their steps. */
export function PropelSection() {
  const rootRef = useRef<HTMLElement>(null)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="propel" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="s1-top-light absolute inset-x-0 top-0 -z-10 h-1/2 opacity-60" />
      <div className="mx-auto max-w-6xl px-6">
        <PropelWordmark />
        <SectionHeading index="03" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} className="mt-10" />

        <SpotlightList className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROPEL_PHASES.map((phase, index) => {
            const Icon = PHASE_ICONS[index]
            return (
            <li
              key={phase.title}
              data-reveal={(index % COLUMNS) * 0.08}
              className="s1-spot-card flex flex-col gap-6 rounded-[1.5rem] border border-border/70 bg-card/50 p-6 transition-colors hover:border-foreground/20"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs tracking-[0.25em] text-primary">
                  PHASE {String(index + 1).padStart(2, "0")}
                </span>
                <Icon className="size-5 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl leading-snug">{phase.title}</h3>
              <ul className="mt-auto space-y-3 border-t border-border/60 pt-5">
                {phase.steps.map((step) => (
                  <li key={step.slug} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span aria-hidden className="size-1 rounded-full bg-brand-red" />
                    {step.title}
                  </li>
                ))}
              </ul>
            </li>
            )
          })}
        </SpotlightList>
      </div>
    </section>
  )
}
