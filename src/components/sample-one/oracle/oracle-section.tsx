"use client"

import { useRef } from "react"

import { ORACLE_ICONS } from "@/components/shared/content-icons"
import { MediaImage } from "@/components/shared/MediaImage"
import { SectionHeading } from "../section-heading"
import { SpotlightList } from "../spotlight-list"
import { ORACLE_SOLUTIONS } from "@/constants/brandContent"
import { ORACLE_PHOTOS, ORACLE_STORY_PHOTO } from "@/constants/photos"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"

const copy = SECTION_COPY.oracle

/** Sticky story column with layered parallax photos beside Oracle solution cards. */
export function OracleSection() {
  const rootRef = useRef<HTMLElement>(null)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="oracle" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2">
        <div className="space-y-10 lg:sticky lg:top-24 lg:self-start">
          <SectionHeading index="02" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
          <div data-reveal="0.2" className="relative h-64 sm:h-72">
            <div data-speed="0.4" className="absolute inset-y-0 left-0 w-[78%]">
              <MediaImage photo={ORACLE_STORY_PHOTO} sizes="(min-width: 1024px) 30vw, 70vw" className="size-full rounded-[1.5rem]" />
            </div>
            <div data-speed="-0.6" className="s1-glass absolute right-0 bottom-[-12%] w-[46%] rounded-[1.25rem] p-1.5">
              <MediaImage photo={ORACLE_PHOTOS[2]} sizes="(min-width: 1024px) 15vw, 35vw" className="aspect-[4/3] rounded-[1rem]" />
            </div>
          </div>
        </div>

        <SpotlightList className="space-y-4 lg:pt-24">
          {ORACLE_SOLUTIONS.map((solution, index) => {
            const Icon = ORACLE_ICONS[index]
            return (
              <li
                key={solution.title}
                data-reveal={index * 0.08}
                className="s1-spot-card flex gap-6 rounded-[1.5rem] border border-border/70 bg-card/50 p-7 transition-colors hover:border-foreground/20 sm:p-8"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-foreground/10 text-primary">
                  <Icon className="size-5" strokeWidth={1.5} />
                </span>
                <div className="space-y-2">
                  <p className="font-mono text-xs tracking-widest text-primary">0{index + 1}</p>
                  <h3 className="text-2xl leading-tight">{solution.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{solution.summary}</p>
                </div>
              </li>
            )
          })}
        </SpotlightList>
      </div>
    </section>
  )
}
