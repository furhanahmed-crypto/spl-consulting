"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
import { useRef, useState } from "react"

import { SectionLabel } from "../section-label"
import { MediaImage } from "@/components/shared/MediaImage"
import { CASE_STUDIES } from "@/constants/caseStudies"
import { CASE_STUDY_PHOTOS } from "@/constants/photos"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"
import { cn } from "@/lib/utils"

const copy = SECTION_COPY.caseStudies
const pad = (value: number) => String(value).padStart(2, "0")
const controlClass = "grid size-11 place-items-center rounded-md border border-border/70 transition-colors hover:border-primary/60 hover:text-primary disabled:opacity-30"

/** Snap-scrolling case-study slider with step buttons and a live position readout. */
export function CaseCarousel() {
  const rootRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)
  useSectionMotion(rootRef)

  const cardWidth = () => trackRef.current?.querySelector("li")?.getBoundingClientRect().width ?? 0
  const step = (direction: 1 | -1) => trackRef.current?.scrollBy({ left: direction * cardWidth(), behavior: "smooth" })
  const onScroll = () => {
    const width = cardWidth()
    if (width) setCurrent(Math.round((trackRef.current?.scrollLeft ?? 0) / width))
  }

  return (
    <section ref={rootRef} id="case-studies" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionLabel index="05" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
          <div data-reveal className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted-foreground" aria-live="polite">
              <span className="text-primary">{pad(current + 1)}</span> / {pad(CASE_STUDIES.length)}
            </span>
            <button type="button" aria-label="Previous case study" onClick={() => step(-1)} disabled={current === 0} className={controlClass}><ArrowLeft className="size-4" /></button>
            <button type="button" aria-label="Next case study" onClick={() => step(1)} disabled={current >= CASE_STUDIES.length - 1} className={controlClass}><ArrowRight className="size-4" /></button>
          </div>
        </div>

        <ul ref={trackRef} onScroll={onScroll} className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none]">
          {CASE_STUDIES.map((study, index) => (
            <li key={study.title} className={cn("w-[88%] shrink-0 snap-start rounded-xl border p-2 transition-colors duration-500 md:w-[62%] lg:w-[48%]", index === current ? "border-primary/40" : "border-border/70")}>
              <MediaImage photo={CASE_STUDY_PHOTOS[index]} sizes="(min-width: 1024px) 48vw, 88vw" className="aspect-[16/9] rounded-lg" />
              <div className="space-y-3 p-5">
                <p className="font-mono text-xs text-muted-foreground">
                  <span className="text-primary">case.{pad(index + 1)}</span> · {study.tags.join(" · ")}
                </p>
                <h3 className="text-2xl leading-snug text-balance">{study.title}</h3>
                <p className="text-muted-foreground">{study.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
