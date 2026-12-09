"use client"

import { useRef, useState } from "react"

import { CasePanel } from "./case-panel"
import { SectionHead } from "../section-head"
import { useEditorialMotion } from "../use-editorial-motion"
import { CASE_STUDIES } from "@/constants/caseStudies"
import { SECTION_COPY } from "@/constants/sectionCopy"

const copy = SECTION_COPY.caseStudies

/** Horizontal accordion: the hovered or focused case study widens, the rest fold to spines. */
export function CaseAccordion() {
  const rootRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  useEditorialMotion(rootRef)

  return (
    <section ref={rootRef} id="case-studies" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead index="05" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
        <ul data-fade className="mt-14 flex flex-col gap-4 lg:h-[34rem] lg:flex-row">
          {CASE_STUDIES.map((study, index) => (
            <CasePanel
              key={study.title}
              index={index}
              title={study.title}
              summary={study.summary}
              tags={study.tags}
              isActive={active === index}
              onActivate={() => setActive(index)}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
