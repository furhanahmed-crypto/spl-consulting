"use client"

import { useRef } from "react"

import { useActiveStep } from "./use-active-step"
import { SectionLabel } from "../section-label"
import { MediaImage } from "@/components/shared/MediaImage"
import { PROPEL_PHOTOS } from "@/constants/photos"
import { PROPEL_PHASES } from "@/constants/propel"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"
import { cn } from "@/lib/utils"

const copy = SECTION_COPY.propel
const pad = (value: number) => String(value).padStart(2, "0")

/** Scrollytelling: a sticky phase readout updates as each PROPEL phase scrolls past. */
export function PropelScrolly() {
  const rootRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const active = useActiveStep(listRef)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="propel" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel index="03" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="hidden lg:block">
            <div aria-hidden className="sticky top-24 space-y-6 rounded-xl border border-border/70 p-8">
              <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                <span>phase.{pad(active + 1)}</span>
                <span>{pad(PROPEL_PHASES.length)} total</span>
              </div>
              <MediaImage key={active} photo={PROPEL_PHOTOS[active]} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[16/9] rounded-lg motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500" />
              <p key={active} className="font-heading text-4xl leading-tight motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500">
                {PROPEL_PHASES[active].title}
              </p>
              <div className="flex gap-1.5">
                {PROPEL_PHASES.map((phase, index) => (
                  <span key={phase.title} className={cn("h-1 flex-1 rounded-full transition-colors duration-500", index <= active ? "bg-gradient-to-r from-primary to-brand-red" : "bg-foreground/10")} />
                ))}
              </div>
            </div>
          </div>

          <ol ref={listRef} className="space-y-4">
            {PROPEL_PHASES.map((phase, index) => (
              <li
                key={phase.title}
                data-step
                className={cn(
                  "rounded-xl border p-6 transition-colors duration-500 lg:min-h-[38vh]",
                  index === active ? "border-primary/40 bg-foreground/[0.03]" : "border-border/70",
                )}
              >
                <p className="font-mono text-xs text-primary">phase.{pad(index + 1)}</p>
                <h3 className="mt-3 text-2xl leading-snug">{phase.title}</h3>
                <ul className="mt-5 space-y-2 font-mono text-xs text-muted-foreground">
                  {phase.steps.map((step) => <li key={step.slug}>→ {step.title}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
