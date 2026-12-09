"use client"

import { useRef } from "react"

import { useEditorialMotion } from "../use-editorial-motion"
import { ORACLE_ICONS } from "@/components/shared/content-icons"
import { MediaImage } from "@/components/shared/MediaImage"
import { ORACLE_SOLUTIONS } from "@/constants/brandContent"
import { ORACLE_PHOTOS } from "@/constants/photos"
import { SECTION_COPY } from "@/constants/sectionCopy"

const copy = SECTION_COPY.oracle

/** Bento: a solid brand-orange statement tile beside four Oracle solution tiles. */
export function OracleBento() {
  const rootRef = useRef<HTMLElement>(null)
  useEditorialMotion(rootRef)

  return (
    <section ref={rootRef} id="oracle" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-4 px-6 lg:grid-cols-4">
        <div
          data-fade
          className="flex flex-col justify-between gap-10 rounded-[2rem] bg-gradient-to-br from-primary to-[color-mix(in_oklch,var(--primary),var(--brand-red)_30%)] p-8 text-primary-foreground sm:p-10 lg:col-span-2 lg:row-span-2"
        >
          <p className="font-mono text-xs tracking-[0.25em] uppercase">(02) {copy.eyebrow}</p>
          <div className="space-y-6">
            <h2 className="text-4xl leading-[1.02] tracking-[-0.02em] text-balance sm:text-5xl">{copy.title}</h2>
            <p className="max-w-md text-lg leading-relaxed text-primary-foreground/80">{copy.lede}</p>
          </div>
        </div>

        {ORACLE_SOLUTIONS.map((solution, index) => {
          const Icon = ORACLE_ICONS[index]
          return (
            <article key={solution.title} data-fade={index * 0.08} className="group flex flex-col gap-5 rounded-[2rem] border border-border/70 bg-card/40 p-3">
              <div data-curtain className="overflow-hidden rounded-[1.5rem] border border-border">
                <div data-curtain-zoom>
                  <MediaImage photo={ORACLE_PHOTOS[index]} bordered={false} sizes="(min-width: 1024px) 25vw, 100vw" className="aspect-[16/10]" />
                </div>
              </div>
              <div className="space-y-2 px-4 pb-4">
                <p className="flex items-center gap-2 font-mono text-xs text-primary">
                  <Icon className="size-4" strokeWidth={1.5} aria-hidden />
                  0{index + 1}
                </p>
                <h3 className="text-xl leading-snug">{solution.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{solution.summary}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
