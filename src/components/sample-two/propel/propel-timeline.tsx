"use client"

import { useRef } from "react"

import { useTimelineFill } from "./use-timeline-fill"
import { SectionHead } from "../section-head"
import { useEditorialMotion } from "../use-editorial-motion"
import { PROPEL_PHASES } from "@/constants/propel"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { cn } from "@/lib/utils"

const copy = SECTION_COPY.propel

/** Zig-zag timeline: a centre rail fills with scroll and each phase node lights up. */
export function PropelTimeline() {
  const rootRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  useEditorialMotion(rootRef)
  useTimelineFill(listRef)

  return (
    <section ref={rootRef} id="propel" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead index="03" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

        <ol ref={listRef} className="relative mt-16 space-y-10 md:space-y-4">
          <span aria-hidden className="absolute top-0 bottom-0 left-5 w-px bg-border md:left-1/2" />
          <span
            aria-hidden
            data-rail-fill
            className="absolute top-0 bottom-0 left-5 w-px origin-top bg-gradient-to-b from-primary to-brand-red md:left-1/2"
          />
          {PROPEL_PHASES.map((phase, index) => {
            const onRight = index % 2 === 1
            return (
              <li key={phase.title} className="relative grid pl-16 md:grid-cols-2 md:gap-24 md:pl-0">
                <span
                  data-node
                  className="absolute top-1 left-0 z-10 grid size-10 place-items-center rounded-full border border-border bg-background font-mono text-xs transition-colors duration-500 md:left-1/2 md:-translate-x-1/2"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div data-fade className={cn("space-y-3 md:py-6", onRight ? "md:col-start-2" : "md:text-right")}>
                  <h3 className="text-2xl leading-snug sm:text-3xl">{phase.title}</h3>
                  <ul className={cn("flex flex-wrap gap-2", !onRight && "md:justify-end")}>
                    {phase.steps.map((step) => (
                      <li key={step.slug} className="rounded-full border border-border/70 px-3 py-1 text-sm text-muted-foreground">
                        {step.title}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
