"use client"

import { useRef } from "react"

import { SectionLabel } from "../section-label"
import { ORACLE_ICONS } from "@/components/shared/content-icons"
import { ORACLE_SOLUTIONS } from "@/constants/brandContent"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"

const copy = SECTION_COPY.oracle

/** "ORA-PPM" style id from the acronym in a solution title, e.g. "(PPM)". */
function moduleId(title: string): string {
  const acronym = title.match(/\(([^)]+)\)/)?.[1] ?? title.split(" ").at(-2)?.slice(0, 3) ?? "MOD"
  return `ORA-${acronym.toUpperCase()}`
}

/** Spec-sheet grid of Oracle modules; hovering a cell sweeps a scan line across it. */
export function OracleGrid() {
  const rootRef = useRef<HTMLElement>(null)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="oracle" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.6fr]">
        <SectionLabel index="02" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} className="lg:sticky lg:top-28 lg:self-start" />

        <ul className="grid border-t border-l border-border/70 sm:grid-cols-2">
          {ORACLE_SOLUTIONS.map((solution, index) => {
            const Icon = ORACLE_ICONS[index]
            return (
              <li
                key={solution.title}
                data-reveal={index * 0.08}
                className="group relative flex min-h-72 flex-col justify-between gap-10 overflow-hidden border-r border-b border-border/70 p-7"
              >
                <span aria-hidden className="s3-dots absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px -translate-y-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 motion-safe:transition-[translate,opacity] motion-safe:duration-[1200ms] group-hover:translate-y-[18rem]"
                />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">{moduleId(solution.title)}</span>
                  <Icon className="size-6 text-primary" strokeWidth={1.25} aria-hidden />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl leading-snug">{solution.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{solution.summary}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
