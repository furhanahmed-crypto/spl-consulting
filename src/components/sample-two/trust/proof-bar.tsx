"use client"

import { useRef } from "react"

import { useEditorialMotion } from "../use-editorial-motion"
import { LogoPlaceholder } from "@/components/shared/LogoPlaceholder"
import { CLIENTS, STATS } from "@/constants/brandContent"
import { SECTION_COPY } from "@/constants/sectionCopy"

const copy = SECTION_COPY.trust

/** Ruled stats ledger and a grid of client logo slots. */
export function ProofBar() {
  const rootRef = useRef<HTMLElement>(null)
  useEditorialMotion(rootRef)

  return (
    <section ref={rootRef} id="trust" aria-labelledby="s2-trust-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 md:grid-cols-12">
          <p data-fade className="font-mono text-xs tracking-[0.25em] text-primary uppercase md:col-span-3">
            {copy.eyebrow}
          </p>
          <h2 id="s2-trust-title" data-lines className="text-3xl leading-tight text-balance sm:text-5xl md:col-span-9">
            <span className="block overflow-hidden">
              <span data-line className="block">
                {copy.title}
              </span>
            </span>
          </h2>
        </div>

        <dl className="mt-14 grid grid-cols-2 border-y border-border/70 sm:grid-cols-3 lg:grid-cols-5">
          {STATS.map((stat, index) => (
            <div key={stat.label} data-fade={index * 0.06} className="border-border/70 py-8 pr-4 not-first:pl-4 lg:not-first:border-l">
              <dd className="font-heading text-5xl tracking-tight sm:text-6xl">
                {stat.value}
                <span className="text-primary">+</span>
              </dd>
              <dt className="mt-2 text-sm text-muted-foreground">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/70 bg-border/70 sm:grid-cols-4 lg:grid-cols-7">
          {CLIENTS.map((client) => (
            <li key={client.name} className="grid place-items-center bg-background p-6">
              <LogoPlaceholder name={client.name} className="h-12 w-full border-0 bg-transparent" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
