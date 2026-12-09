"use client"

import { ArrowUpRight } from "lucide-react"
import { useRef } from "react"

import { Magnetic } from "../magnetic"
import { useEditorialMotion } from "../use-editorial-motion"
import { OFFICES, telHref } from "@/constants/offices"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { BRAND } from "../../../../brand_manifest"

const copy = SECTION_COPY.ending

/** Closing spread: a full brand-colour block with a giant sign-off and direct contacts. */
export function EndingBand() {
  const rootRef = useRef<HTMLElement>(null)
  useEditorialMotion(rootRef)

  return (
    <section ref={rootRef} id="contact" className="px-3 py-10 sm:px-4">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-primary to-[color-mix(in_oklch,var(--primary),var(--brand-red)_45%)] px-6 py-16 text-primary-foreground sm:px-12 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p data-fade className="font-mono text-xs tracking-[0.25em] uppercase">(06) {copy.eyebrow}</p>
          <h2 data-lines className="mt-8 text-[clamp(3.5rem,13vw,13rem)] leading-[0.85] tracking-[-0.04em]">
            <span className="block overflow-hidden pb-[0.05em]">
              <span data-line className="block">
                Let&apos;s talk.
              </span>
            </span>
          </h2>

          <div className="mt-14 grid items-end gap-10 md:grid-cols-12">
            <div data-fade className="space-y-4 md:col-span-8">
              <p className="max-w-lg text-lg text-primary-foreground/80">{copy.lede}</p>
              <a href={`mailto:${BRAND.contact.email}`} className="s2-underline block w-fit font-heading text-3xl sm:text-5xl">
                {BRAND.contact.email}
              </a>
              <a href={telHref(BRAND.contact.phone)} className="s2-underline block w-fit text-lg">
                {BRAND.contact.phone}
              </a>
            </div>
            <div data-fade="0.2" className="md:col-span-4 md:justify-self-end">
              <Magnetic>
                <a
                  href={`mailto:${BRAND.contact.email}`}
                  className="group grid size-40 place-items-center rounded-full bg-primary-foreground text-center text-sm text-primary transition-transform duration-500 hover:scale-105"
                >
                  <span>
                    {SECTION_COPY.hero.primaryCta}
                    <ArrowUpRight className="mx-auto mt-2 size-5 transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>

          <ul className="mt-16 grid gap-8 border-t border-primary-foreground/20 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {OFFICES.map((office) => (
              <li key={office.city} data-fade className="space-y-2 text-sm">
                <p className="font-mono text-xs tracking-[0.2em] uppercase">{office.city}</p>
                <address className="leading-relaxed text-primary-foreground/75 not-italic">{office.address}</address>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
