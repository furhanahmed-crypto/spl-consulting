"use client"

import { useRef } from "react"

import { useHorizonRise } from "./use-horizon-rise"
import { CtaLink } from "../cta-link"
import { Horizon } from "../horizon"
import { Stars } from "../stars"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { BRAND } from "../../../../brand_manifest"

const copy = SECTION_COPY.ending
const TITLE_WORDS = copy.title.split(" ")
const telHref = `tel:${BRAND.contact.phone.replace(/\s|-/g, "")}`

/** Finale: the hero's dawn horizon completes its rise as the closing line lights up. */
export function EndingSection() {
  const rootRef = useRef<HTMLElement>(null)
  useHorizonRise(rootRef)

  return (
    <section ref={rootRef} id="contact" className="relative isolate flex min-h-svh flex-col items-center overflow-hidden pt-36 pb-[40svh]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="s1-top-light absolute inset-x-0 top-0 h-2/3 opacity-60" />
        <Stars />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="font-mono text-xs tracking-[0.3em] text-primary uppercase">{copy.eyebrow}</p>
        <h2 className="mt-6 text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.02] tracking-tight text-balance">
          {TITLE_WORDS.map((word, index) => (
            <span key={`${word}-${index}`} data-rise-word className="inline-block pr-[0.24em]">
              {word}
            </span>
          ))}
        </h2>
        <p data-rise-finale className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          {copy.lede}
        </p>
        <div data-rise-finale className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <CtaLink href={`mailto:${BRAND.contact.email}`}>Talk to our expert</CtaLink>
          <CtaLink href={telHref} variant="quiet">
            {BRAND.contact.phone}
          </CtaLink>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[34svh]">
        <Horizon className="top-0" />
        <p
          aria-hidden
          className="s1-watermark absolute inset-x-0 top-[18%] text-center font-heading text-[24vw] leading-none whitespace-nowrap select-none"
        >
          {BRAND.shortName}
        </p>
      </div>
    </section>
  )
}
