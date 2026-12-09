"use client"

import { useRef } from "react"

import { INDUSTRY_ICONS } from "@/components/shared/content-icons"
import { ParallaxBackdrop } from "../parallax-backdrop"
import { MediaImage } from "@/components/shared/MediaImage"
import { SectionHeading } from "../section-heading"
import { SpotlightList } from "../spotlight-list"
import { INDUSTRIES } from "@/constants/brandContent"
import { INDUSTRY_PHOTOS } from "@/constants/photos"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"

const copy = SECTION_COPY.industries
const COLUMNS = 4

/** Industries over drifting glass shards, in the spirit of a lit stage set. */
export function IndustriesSection() {
  const rootRef = useRef<HTMLElement>(null)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="industries" className="relative isolate overflow-hidden py-24 sm:py-36">
      <ParallaxBackdrop watermark="Industries" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="04" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} align="center" />

        <SpotlightList className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {INDUSTRIES.map((industry, index) => {
            const Icon = INDUSTRY_ICONS[index]
            return (
            <li
              key={industry.title}
              data-reveal={(index % COLUMNS) * 0.07}
              className="s1-spot-card group relative flex min-h-60 flex-col justify-end gap-4 overflow-hidden rounded-[1.5rem] border border-border/70 p-5 transition-colors hover:border-primary/40 sm:min-h-72"
            >
              <div className="absolute inset-0 -z-20 transition-transform duration-700 group-hover:scale-105">
                <MediaImage photo={INDUSTRY_PHOTOS[index]} bordered={false} speed={0.25} sizes="(min-width: 1024px) 25vw, 50vw" className="size-full">
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-background/95 via-background/60 to-transparent" />
                </MediaImage>
              </div>
              <span className="grid size-12 place-items-center rounded-xl border border-foreground/10 bg-background/40 text-primary backdrop-blur transition-transform duration-500 group-hover:-translate-y-1">
                <Icon className="size-5" strokeWidth={1.5} />
              </span>
              <span aria-hidden className="h-0.5 w-8 bg-gradient-to-r from-primary to-brand-red transition-all duration-500 group-hover:w-14" />
              <h3 className="text-lg leading-snug sm:text-xl">{industry.title}</h3>
            </li>
            )
          })}
        </SpotlightList>
      </div>
    </section>
  )
}
