import type { CSSProperties } from "react"

import { MediaImage } from "@/components/shared/MediaImage"
import { CASE_STUDY_PHOTOS } from "@/constants/photos"
import { cn } from "@/lib/utils"

type CaseStudyCardProps = {
  index: number
  title: string
  summary: string
  tags: readonly string[]
}

const STACK_OFFSET_REM = 1.75

/** Sticky card. Each one sits a little lower than the one before. */
export function CaseStudyCard({ index, title, summary, tags }: CaseStudyCardProps) {
  const style: CSSProperties = { top: `calc(6.5rem + ${index * STACK_OFFSET_REM}rem)` }

  return (
    <li data-case-card className="sticky pb-10" style={style}>
      <article
        data-case-inner
        className="relative grid origin-top gap-3 overflow-hidden rounded-[2rem] border border-border/80 bg-card p-3 shadow-[0_-30px_60px_-40px_black] md:grid-cols-[1.2fr_1fr]"
      >
        <div className="flex flex-col gap-8 p-5 sm:p-9">
          <div className="flex items-center justify-between">
            <span className="font-heading text-5xl text-primary">{String(index + 1).padStart(2, "0")}</span>
            <div className="flex flex-wrap justify-end gap-2">
              {tags.map((tag, tagIndex) => (
                <span
                  key={tag}
                  className={cn(
                    "rounded-full border px-3 py-1 font-mono text-[0.65rem] tracking-widest uppercase",
                    tagIndex === 0 ? "border-primary/40 bg-primary/10 text-primary" : "border-border/70 bg-background/40 text-muted-foreground",
                  )}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <h3 className="text-2xl leading-tight text-balance sm:text-3xl lg:text-4xl">{title}</h3>
          <p className="relative mt-auto pl-5 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-gradient-to-b before:from-primary before:to-brand-red text-base leading-relaxed text-muted-foreground">
            {summary}
          </p>
        </div>

        <MediaImage photo={CASE_STUDY_PHOTOS[index]} sizes="(min-width: 768px) 40vw, 100vw" className="min-h-60 rounded-[1.5rem] md:min-h-[26rem]" />

        <div data-case-shade aria-hidden className="pointer-events-none absolute inset-0 bg-background opacity-0" />
      </article>
    </li>
  )
}
