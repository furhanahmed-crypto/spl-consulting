import { cn } from "@/lib/utils"

type SectionHeadProps = {
  index: string
  eyebrow: string
  title: string
  lede?: string
  className?: string
}

/** Editorial section opener: index label in the margin, masked headline beside it. */
export function SectionHead({ index, eyebrow, title, lede, className }: SectionHeadProps) {
  return (
    <div className={cn("grid gap-6 border-t border-border/70 pt-6 md:grid-cols-12", className)}>
      <p data-fade className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase md:col-span-3">
        <span className="text-primary">({index})</span> {eyebrow}
      </p>
      <div className="space-y-5 md:col-span-9">
        <h2 data-lines className="text-4xl leading-[1.02] tracking-[-0.02em] text-balance sm:text-6xl">
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-line className="block">
              {title}
            </span>
          </span>
        </h2>
        {lede && (
          <p data-fade="0.15" className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            {lede}
          </p>
        )}
      </div>
    </div>
  )
}
