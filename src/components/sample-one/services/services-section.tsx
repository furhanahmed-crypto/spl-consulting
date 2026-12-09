"use client"

import { useRef } from "react"

import { ServiceCard } from "./service-card"
import { useHorizontalScroll } from "./use-horizontal-scroll"
import { SERVICE_ICONS } from "@/components/shared/content-icons"
import { SectionHeading } from "../section-heading"
import { SERVICES } from "@/constants/brandContent"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"

const copy = SECTION_COPY.services
const EDGE_PADDING = "lg:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"

/** Services as a pinned horizontal reel on desktop, a swipe row elsewhere. */
export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  useSectionMotion(sectionRef)
  useHorizontalScroll(sectionRef, trackRef)

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative overflow-hidden py-24 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-28 lg:pb-10"
    >
      <div aria-hidden className="s1-top-light absolute inset-x-0 top-0 -z-10 h-2/3 opacity-60" />
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-6 px-6">
        <SectionHeading index="01" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
        <p data-reveal className="hidden font-mono text-xs tracking-[0.3em] text-muted-foreground uppercase lg:block">
          Scroll to explore →
        </p>
      </div>

      <ul
        ref={trackRef}
        aria-label="Services"
        className={`mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 motion-safe:lg:snap-none motion-safe:lg:overflow-visible ${EDGE_PADDING}`}
      >
        {SERVICES.map((service, index) => (
          <ServiceCard
            key={service.title}
            index={index}
            total={SERVICES.length}
            title={service.title}
            summary={service.summary}
            icon={SERVICE_ICONS[index]}
          />
        ))}
      </ul>
    </section>
  )
}
