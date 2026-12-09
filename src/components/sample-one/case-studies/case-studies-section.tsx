"use client"

import { useEffect, useRef } from "react"

import { CaseStudyCard } from "./case-study-card"
import { SectionHeading } from "../section-heading"
import { CASE_STUDIES } from "@/constants/caseStudies"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"
import { FULL_MOTION_QUERY, gsap } from "@/lib/motion"

const copy = SECTION_COPY.caseStudies
const RECEDE_SCALE_STEP = 0.05
const RECEDE_SHADE = 0.55

/** Sticky stack: as each card arrives, the cards beneath shrink and dim. */
export function CaseStudiesSection() {
  const rootRef = useRef<HTMLElement>(null)
  useSectionMotion(rootRef)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-case-card]"))

    const mm = gsap.matchMedia()
    mm.add(FULL_MOTION_QUERY, () => {
      cards.slice(0, -1).forEach((card, index) => {
        const depth = cards.length - 1 - index
        const trigger = {
          trigger: cards[index + 1],
          start: "top bottom",
          end: "top 30%",
          scrub: true,
        }
        gsap.to(card.querySelector("[data-case-inner]"), {
          scale: 1 - depth * RECEDE_SCALE_STEP,
          ease: "none",
          scrollTrigger: trigger,
        })
        gsap.to(card.querySelector("[data-case-shade]"), {
          opacity: RECEDE_SHADE,
          ease: "none",
          scrollTrigger: trigger,
        })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={rootRef} id="case-studies" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="05" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
        <ol className="mt-16">
          {CASE_STUDIES.map((study, index) => (
            <CaseStudyCard key={study.title} index={index} {...study} />
          ))}
        </ol>
      </div>
    </section>
  )
}
