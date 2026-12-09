"use client"

import { Fragment, useEffect, useRef } from "react"

import { SectionHead } from "../section-head"
import { useEditorialMotion } from "../use-editorial-motion"
import { INDUSTRY_ICONS } from "@/components/shared/content-icons"
import { INDUSTRIES } from "@/constants/brandContent"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { FULL_MOTION_QUERY, gsap, ScrollTrigger } from "@/lib/motion"
import { cn } from "@/lib/utils"

const copy = SECTION_COPY.industries
const LOOP_SECONDS = 38
const MAX_BOOST = 5
const ROWS = [INDUSTRIES.slice(0, 4), INDUSTRIES.slice(4)] as const

/** Two giant opposing marquees; scrolling faster makes them run faster. */
export function IndustriesMarquee() {
  const rootRef = useRef<HTMLElement>(null)
  useEditorialMotion(rootRef)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const mm = gsap.matchMedia()
    mm.add(FULL_MOTION_QUERY, () => {
      const loops = Array.from(root.querySelectorAll<HTMLElement>("[data-track]")).map((track, index) =>
        gsap.fromTo(track, { xPercent: index ? -50 : 0 }, { xPercent: index ? 0 : -50, duration: LOOP_SECONDS, ease: "none", repeat: -1 }),
      )
      // After scrolling stops, ease the loops back to their resting speed.
      const settle = gsap.delayedCall(0.25, () => gsap.to(loops, { timeScale: 1, duration: 1.2, overwrite: true })).pause()
      ScrollTrigger.create({
        trigger: root,
        onUpdate: (self) => {
          const boost = Math.min(MAX_BOOST, 1 + Math.abs(self.getVelocity()) / 400)
          gsap.to(loops, { timeScale: boost, duration: 0.25, overwrite: true })
          settle.restart(true)
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={rootRef} id="industries" className="overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead index="04" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
      </div>
      <div className="mt-16 space-y-4">
        {ROWS.map((row, rowIndex) => (
          <ul key={rowIndex} data-track className="flex w-max items-center gap-10 py-2">
            {[...row, ...row].map((industry, index) => {
              const Icon = INDUSTRY_ICONS[INDUSTRIES.indexOf(industry)]
              const isCopy = index >= row.length
              return (
                <Fragment key={`${industry.title}-${index}`}>
                  <li aria-hidden={isCopy} className={cn("font-heading text-6xl whitespace-nowrap sm:text-8xl", rowIndex === 1 && "s2-outline")}>
                    {industry.title}
                  </li>
                  <li aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground sm:size-20">
                    <Icon className="size-6 sm:size-8" strokeWidth={1.5} />
                  </li>
                </Fragment>
              )
            })}
          </ul>
        ))}
      </div>
    </section>
  )
}
