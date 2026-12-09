import { MediaImage } from "@/components/shared/MediaImage"
import { CASE_STUDY_PHOTOS } from "@/constants/photos"
import { cn } from "@/lib/utils"

type CasePanelProps = {
  index: number
  title: string
  summary: string
  tags: readonly string[]
  isActive: boolean
  onActivate: () => void
}

/** One accordion panel. On desktop inactive panels collapse to a numbered spine. */
export function CasePanel({ index, title, summary, tags, isActive, onActivate }: CasePanelProps) {
  const number = String(index + 1).padStart(2, "0")

  return (
    <li
      onPointerEnter={onActivate}
      className={cn(
        "relative min-h-[26rem] overflow-hidden rounded-[1.75rem] border border-border transition-[flex-grow] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] lg:min-h-0",
        isActive ? "lg:grow-[4]" : "lg:grow",
      )}
    >
      <button
        type="button"
        onFocus={onActivate}
        onClick={onActivate}
        aria-expanded={isActive}
        className="absolute inset-0 z-10 text-left focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <span className="sr-only">Show case study {number}: {title}</span>
      </button>

      <div className="absolute inset-0 -z-10">
        <MediaImage photo={CASE_STUDY_PHOTOS[index]} bordered={false} sizes="(min-width: 1024px) 60vw, 100vw" className="size-full" />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      <span className={cn("absolute top-6 left-6 font-heading text-4xl text-primary transition-opacity duration-500")}>{number}</span>

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 space-y-4 p-6 transition-all duration-700 sm:p-8",
          !isActive && "lg:translate-y-6 lg:opacity-0",
        )}
      >
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, tagIndex) => (
            <span
              key={tag}
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[0.65rem] tracking-widest uppercase",
                tagIndex === 0 ? "border-primary/40 bg-primary/10 text-primary" : "border-border/70 bg-background/50 text-muted-foreground",
              )}
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="max-w-xl text-2xl leading-tight text-balance sm:text-3xl">{title}</h3>
        <p className="max-w-lg text-muted-foreground">{summary}</p>
      </div>

      <p
        aria-hidden
        className={cn(
          "absolute bottom-8 left-6 hidden origin-bottom-left -rotate-90 translate-x-8 font-mono text-xs tracking-[0.25em] whitespace-nowrap text-muted-foreground uppercase transition-opacity duration-500 lg:block",
          isActive && "lg:opacity-0",
        )}
      >
        {tags[0]}
      </p>
    </li>
  )
}
