"use client"

import { ArrowRight } from "lucide-react"
import { type CSSProperties, useRef } from "react"

import { SECTION_COPY } from "@/constants/sectionCopy"
import { telHref } from "@/constants/offices"
import { useSectionMotion } from "@/hooks/useSectionMotion"
import { BRAND } from "../../../../brand_manifest"

const copy = SECTION_COPY.ending
/** Beams from the panel's edges converging on the CTA (viewBox 1000 x 500). */
const BEAMS = [
  "M 0 80 C 300 80, 350 250, 500 250",
  "M 0 250 C 250 250, 300 250, 500 250",
  "M 0 420 C 300 420, 350 250, 500 250",
  "M 1000 80 C 700 80, 650 250, 500 250",
  "M 1000 250 C 750 250, 700 250, 500 250",
  "M 1000 420 C 700 420, 650 250, 500 250",
] as const

/** Closing panel: every beam in the grid converges on the call to action. */
export function EndingSection() {
  const rootRef = useRef<HTMLElement>(null)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="contact" className="px-4 py-20 sm:py-28">
      <div data-reveal className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-2xl border border-border/70 px-6 py-24 text-center sm:py-32">
        <div aria-hidden className="s3-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <svg aria-hidden viewBox="0 0 1000 500" preserveAspectRatio="none" className="absolute inset-0 -z-10 hidden size-full md:block">
          <defs>
            <linearGradient id="s3-ending-beam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="var(--brand-red)" />
            </linearGradient>
          </defs>
          {BEAMS.map((d, index) => (
            <g key={d}>
              <path d={d} fill="none" vectorEffect="non-scaling-stroke" className="stroke-foreground/10" />
              <path d={d} fill="none" pathLength={100} vectorEffect="non-scaling-stroke" strokeWidth={1.5} stroke="url(#s3-ending-beam)" className="s3-beam-path" style={{ animationDelay: `${index * -0.6}s` } as CSSProperties} />
            </g>
          ))}
        </svg>

        <div className="relative mx-auto max-w-2xl rounded-xl bg-background/80 p-8 backdrop-blur-sm">
          <p className="font-mono text-xs text-primary">06 / {copy.eyebrow.toLowerCase().replace(/\s+/g, "-")}</p>
          <h2 className="mt-5 text-4xl leading-tight tracking-tight text-balance sm:text-6xl">{copy.title}</h2>
          <p className="mt-5 text-lg text-muted-foreground">{copy.lede}</p>
          <a href={`mailto:${BRAND.contact.email}`} className="group mt-9 inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm text-primary-foreground transition-colors hover:bg-primary/90">
            {SECTION_COPY.hero.primaryCta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <p className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground">
            <a href={`mailto:${BRAND.contact.email}`} className="hover:text-foreground">{BRAND.contact.email}</a>
            <a href={telHref(BRAND.contact.phone)} className="hover:text-foreground">{BRAND.contact.phone}</a>
            <a href={telHref(BRAND.contact.phoneUk)} className="hover:text-foreground">{BRAND.contact.phoneUk}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
