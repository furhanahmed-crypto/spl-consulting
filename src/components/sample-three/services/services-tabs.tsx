"use client"

import { type CSSProperties, useRef } from "react"

import { useAutoAdvance } from "./use-auto-advance"
import { SectionLabel } from "../section-label"
import { SERVICE_ICONS } from "@/components/shared/content-icons"
import { MediaImage } from "@/components/shared/MediaImage"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SERVICES } from "@/constants/brandContent"
import { SERVICE_PHOTOS } from "@/constants/photos"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { useSectionMotion } from "@/hooks/useSectionMotion"

const copy = SECTION_COPY.services
const ADVANCE_MS = 6000

/** Vertical service tabs that auto-advance with a progress bar; hover pauses them. */
export function ServicesTabs() {
  const rootRef = useRef<HTMLElement>(null)
  const { index, setIndex, paused, setPaused } = useAutoAdvance(SERVICES.length, ADVANCE_MS)
  useSectionMotion(rootRef)

  return (
    <section ref={rootRef} id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel index="01" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

        <Tabs
          data-reveal="0.15"
          orientation="vertical"
          value={String(index)}
          onValueChange={(value) => setIndex(Number(value))}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          className="mt-14 grid gap-6 rounded-xl border border-border/70 p-2 lg:grid-cols-[22rem_1fr]"
        >
          <TabsList variant="line" className="h-auto w-full flex-col items-stretch gap-1 bg-transparent p-0">
            {SERVICES.map((service, serviceIndex) => {
              const Icon = SERVICE_ICONS[serviceIndex]
              const isActive = serviceIndex === index
              return (
                <TabsTrigger
                  key={service.title}
                  value={String(serviceIndex)}
                  className="relative h-auto justify-start gap-3 overflow-hidden rounded-lg px-4 py-3 font-mono text-xs whitespace-normal data-active:bg-foreground/[0.06] data-active:text-foreground"
                >
                  <Icon className="size-4 text-primary" strokeWidth={1.5} />
                  <span className="text-left">{service.title}</span>
                  {isActive && (
                    <span
                      aria-hidden
                      data-paused={paused}
                      className="s3-progress absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-primary to-brand-red"
                      style={{ "--progress-duration": `${ADVANCE_MS}ms` } as CSSProperties}
                    />
                  )}
                </TabsTrigger>
              )
            })}
          </TabsList>

          {SERVICES.map((service, serviceIndex) => (
            <TabsContent key={service.title} value={String(serviceIndex)} className="grid gap-6 p-2 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4 motion-safe:duration-500 lg:grid-cols-[1fr_16rem]">
              <MediaImage photo={SERVICE_PHOTOS[serviceIndex]} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[16/10] rounded-lg lg:aspect-auto lg:min-h-[24rem]" />
              <div className="flex flex-col justify-end gap-4 p-2">
                <p className="font-mono text-xs text-primary">{String(serviceIndex + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}</p>
                <h3 className="text-3xl leading-tight">{service.title}</h3>
                <p className="text-muted-foreground">{service.summary}</p>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
