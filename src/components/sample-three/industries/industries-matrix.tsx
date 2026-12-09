"use client"

import { ArrowUpRight } from "lucide-react"
import { useRef } from "react"

import { SectionLabel } from "../section-label"
import { INDUSTRY_ICONS } from "@/components/shared/content-icons"
import { MediaImage } from "@/components/shared/MediaImage"
import { INDUSTRIES } from "@/constants/brandContent"
import { INDUSTRY_PHOTOS } from "@/constants/photos"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"

const copy = SECTION_COPY.industries

/** Ruled matrix of sectors; hovering a cell slides its image slot up from below. */
export function IndustriesMatrix() {
  const rootRef = useRef<HTMLElement>(null)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="industries" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionLabel index="04" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
          <p data-reveal className="font-mono text-xs text-muted-foreground">
            <span className="text-primary">{String(INDUSTRIES.length).padStart(2, "0")}</span> sectors
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 border-t border-l border-border/70 lg:grid-cols-4">
          {INDUSTRIES.map((industry, index) => {
            const Icon = INDUSTRY_ICONS[index]
            return (
              <li key={industry.title} data-reveal={(index % 4) * 0.06} className="group relative flex aspect-square flex-col justify-between overflow-hidden border-r border-b border-border/70 p-5 sm:p-7">
                <div aria-hidden className="absolute inset-0 -z-10 translate-y-full transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-y-0">
                  <MediaImage photo={INDUSTRY_PHOTOS[index]} bordered={false} sizes="(min-width: 1024px) 25vw, 50vw" className="size-full" />
                  <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-background/95 via-background/60 to-transparent" />
                </div>
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs text-muted-foreground">IND-{String(index + 1).padStart(2, "0")}</span>
                  <ArrowUpRight aria-hidden className="size-4 text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:text-primary" />
                </div>
                <Icon aria-hidden className="size-10 text-primary transition-transform duration-500 group-hover:-translate-y-2 sm:size-12" strokeWidth={1} />
                <h3 className="text-lg leading-snug sm:text-xl">{industry.title}</h3>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
