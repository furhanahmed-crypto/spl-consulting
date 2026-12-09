"use client"

import Image from "next/image"
import { type CSSProperties, useRef } from "react"

import { useBeamPaths } from "./use-beam-paths"
import { SERVICE_ICONS } from "@/components/shared/content-icons"
import { MediaImage } from "@/components/shared/MediaImage"
import { SERVICES } from "@/constants/brandContent"
import { HERO_PHOTOS } from "@/constants/photos"
import { BRAND } from "../../../../brand_manifest"

/** Service order index → which side of the hero visual it plugs into. */
const LEFT = [0, 6, 5] // Oracle, Salesforce, Data Analytics
const RIGHT = [4, 3, 2] // Managed, Business Transformation, Engineering

function Node({ index }: { index: number }) {
  const Icon = SERVICE_ICONS[index]
  return (
    <li data-beam-node className="flex items-center gap-3 rounded-lg border border-border/70 bg-background/80 px-3 py-2.5 backdrop-blur">
      <span className="grid size-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
        <Icon className="size-4" strokeWidth={1.5} aria-hidden />
      </span>
      <span className="font-mono text-xs leading-tight">{SERVICES[index].title}</span>
    </li>
  )
}

/** Hero visual: service nodes stream animated beams into a framed image slot. */
export function IntegrationMap() {
  const rootRef = useRef<HTMLDivElement>(null)
  const paths = useBeamPaths(rootRef)

  return (
    <div ref={rootRef} data-hero-map className="relative mt-20 grid items-center gap-8 lg:grid-cols-[1fr_2fr_1fr] lg:gap-28">
      <svg aria-hidden className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block">
        <defs>
          <linearGradient id="s3-beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--brand-red)" />
          </linearGradient>
        </defs>
        {paths.map((d, index) => (
          <g key={d}>
            <path d={d} fill="none" strokeWidth={1} className="stroke-foreground/20" />
            <path
              d={d}
              fill="none"
              pathLength={100}
              strokeWidth={2}
              strokeLinecap="round"
              stroke="url(#s3-beam)"
              className="s3-beam-path"
              style={{ animationDelay: `${index * -0.55}s`, "--beam-duration": `${2.6 + (index % 3) * 0.5}s` } as CSSProperties}
            />
          </g>
        ))}
      </svg>

      <ul className="relative flex flex-wrap gap-3 lg:flex-col lg:gap-14">{LEFT.map((index) => <Node key={index} index={index} />)}</ul>

      <div data-beam-target className="relative overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-border/70 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            {[0, 1, 2].map((dot) => <span key={dot} className="size-2.5 rounded-full bg-foreground/15" />)}
          </span>
          <span className="font-mono text-[0.65rem] tracking-wider text-muted-foreground">spl / hero-visual</span>
          <span className="flex items-center gap-1.5 font-mono text-[0.65rem] text-primary">
            <span className="size-1.5 rounded-full bg-primary motion-safe:animate-pulse" /> live
          </span>
        </div>
        <MediaImage photo={HERO_PHOTOS.team} speed={0.2} bordered={false} priority sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[16/10]" />
        <span className="absolute top-14 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-xl border border-border bg-background shadow-lg">
          <Image src={BRAND.logo.mark} alt="" width={64} height={64} className="size-8" />
        </span>
      </div>

      <ul className="relative flex flex-wrap gap-3 lg:flex-col lg:gap-14">{RIGHT.map((index) => <Node key={index} index={index} />)}</ul>
    </div>
  )
}
