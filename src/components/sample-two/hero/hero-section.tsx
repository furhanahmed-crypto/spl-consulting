"use client"

import { ArrowUpRight } from "lucide-react"
import { useRef } from "react"

import { HeroHeadline } from "./hero-headline"
import { HeroMeta } from "./hero-meta"
import { Magnetic } from "../magnetic"
import { useEditorialMotion } from "../use-editorial-motion"
import { MediaImage } from "@/components/shared/MediaImage"
import { STATS } from "@/constants/brandContent"
import { HERO_PHOTOS } from "@/constants/photos"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"

const copy = SECTION_COPY.hero
const [experts, customers] = STATS

/** Magazine-cover hero: masthead, giant headline, magnetic CTA, curtain-revealed image. */
export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null)
  useEditorialMotion(rootRef)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="top" className="relative pt-28 pb-10 sm:pt-32">
      <div className="mx-auto max-w-7xl px-6">
        <HeroMeta />
        <HeroHeadline />

        <div className="mt-12 grid items-end gap-10 md:grid-cols-12">
          <p data-fade="0.2" className="max-w-md text-lg leading-relaxed text-pretty text-muted-foreground md:col-span-5">
            {copy.lede}
          </p>
          <dl data-fade="0.3" className="grid grid-cols-2 gap-6 md:col-span-4">
            {[customers, experts].map((stat) => (
              <div key={stat.label} className="border-l border-border pl-4">
                <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="font-heading text-4xl">
                  {stat.value}
                  <span className="text-primary">+</span>
                </dd>
              </div>
            ))}
          </dl>
          <div data-fade="0.4" className="md:col-span-3 md:justify-self-end">
            <Magnetic>
              <a
                href="#contact"
                className="group grid size-36 place-items-center rounded-full bg-primary p-6 text-center text-sm leading-snug text-primary-foreground transition-transform duration-500 hover:scale-105"
              >
                <span>
                  {copy.primaryCta}
                  <ArrowUpRight className="mx-auto mt-2 size-5 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div data-curtain className="relative mt-14 overflow-hidden rounded-[2rem] border border-border">
          <div data-curtain-zoom>
            <MediaImage photo={HERO_PHOTOS.boardroom} speed={0.25} bordered={false} priority sizes="(min-width: 1280px) 1200px, 100vw" position="center 35%" className="aspect-[4/3] sm:aspect-[21/9]" />
          </div>
          <p className="absolute bottom-5 left-5 rounded-full bg-background/80 px-4 py-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase backdrop-blur">
            {copy.eyebrow}
          </p>
        </div>
      </div>
    </section>
  )
}
