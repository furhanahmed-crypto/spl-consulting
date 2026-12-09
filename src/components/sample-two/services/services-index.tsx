"use client"

import { ArrowUpRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { CursorPreview } from "./cursor-preview"
import { SectionHead } from "../section-head"
import { useEditorialMotion } from "../use-editorial-motion"
import { SERVICE_ICONS } from "@/components/shared/content-icons"
import { SERVICES } from "@/constants/brandContent"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { gsap } from "@/lib/motion"

const copy = SECTION_COPY.services

/** Numbered services index. Hovering a row floats its image slot beside the cursor. */
export function ServicesIndex() {
  const rootRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)
  useEditorialMotion(rootRef)

  useEffect(() => {
    const list = listRef.current
    const preview = previewRef.current
    if (!list || !preview) return
    const moveX = gsap.quickTo(preview, "x", { duration: 0.55, ease: "power3" })
    const moveY = gsap.quickTo(preview, "y", { duration: 0.55, ease: "power3" })
    const onMove = (event: PointerEvent) => {
      const rect = list.getBoundingClientRect()
      moveX(event.clientX - rect.left)
      moveY(event.clientY - rect.top)
    }
    list.addEventListener("pointermove", onMove)
    return () => list.removeEventListener("pointermove", onMove)
  }, [])

  const current = SERVICES[active ?? 0]

  return (
    <section ref={rootRef} id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead index="01" eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

        <div ref={listRef} className="relative mt-14" onPointerLeave={() => setActive(null)}>
          <CursorPreview previewRef={previewRef} title={current.title} icon={SERVICE_ICONS[active ?? 0]} visible={active !== null} />
          <ol className="border-t border-border/70">
            {SERVICES.map((service, index) => (
              <li
                key={service.title}
                data-fade={index * 0.04}
                onPointerEnter={() => setActive(index)}
                className="group relative grid gap-3 border-b border-border/70 py-7 transition-colors md:grid-cols-12 md:items-center"
              >
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-primary/[0.06] transition-transform duration-500 group-hover:scale-y-100" />
                <span className="relative font-mono text-xs text-primary md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="relative text-3xl leading-tight transition-transform duration-500 group-hover:translate-x-3 sm:text-4xl md:col-span-6">
                  {service.title}
                </h3>
                <p className="relative text-muted-foreground md:col-span-4">{service.summary}</p>
                <ArrowUpRight
                  aria-hidden
                  className="relative hidden size-6 justify-self-end text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:text-primary md:col-span-1 md:block"
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
