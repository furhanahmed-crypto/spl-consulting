"use client"

import { ArrowRight } from "lucide-react"
import { useRef } from "react"

import { IntegrationMap } from "./integration-map"
import { WordReveal } from "./word-reveal"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"
import { BRAND } from "../../../../brand_manifest"

const copy = SECTION_COPY.hero
const [LINE_ONE, LINE_TWO] = ["Driving Business Growth", "with Strategic Solutions"]

/** Centred systems hero: headline words sharpen into view over a dot grid, then the integration map. */
export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="top" className="relative isolate overflow-hidden pt-36 pb-24 sm:pt-44">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="s3-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_20%,black,transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(50%_60%_at_50%_0%,color-mix(in_oklch,var(--foreground)_9%,transparent),transparent_75%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-5xl text-center">
          <p data-reveal className="inline-flex items-center gap-2 rounded-md border border-border/70 bg-background/60 px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <span className="text-primary">[</span> {copy.eyebrow} <span className="text-primary">]</span>
            <span aria-hidden className="s3-blink h-3.5 w-1.5 bg-primary" />
          </p>
          <h1 className="mt-8 text-[clamp(2.4rem,5.2vw,4.75rem)] leading-[1.04] tracking-tight">
            <span className="sr-only">{BRAND.tagline}</span>
            <WordReveal text={LINE_ONE} className="block lg:whitespace-nowrap" />
            <WordReveal text={LINE_TWO} delay={0.3} className="block text-muted-foreground lg:whitespace-nowrap" />
          </h1>
          <p data-reveal="0.1" className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {copy.lede}
          </p>
          <div data-reveal="0.2" className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href="#contact" className="group inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm text-primary-foreground transition-colors hover:bg-primary/90">
              {copy.primaryCta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#case-studies" className="s3-beam-border inline-flex h-12 items-center rounded-md bg-foreground/[0.03] px-6 font-mono text-xs transition-colors hover:bg-foreground/[0.07]">
              {copy.secondaryCta}
            </a>
          </div>
        </div>
        <IntegrationMap />
      </div>
    </section>
  )
}
