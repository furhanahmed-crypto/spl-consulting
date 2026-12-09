import { cn } from "@/lib/utils"

type SectionLabelProps = {
  index: string
  eyebrow: string
  title: string
  lede?: string
  align?: "left" | "center"
  className?: string
}

/** Mono "file path" eyebrow, headline and lede for Sample Three sections. */
export function SectionLabel({ index, eyebrow, title, lede, align = "left", className }: SectionLabelProps) {
  const centered = align === "center"
  return (
    <div className={cn("max-w-3xl space-y-5", centered && "mx-auto text-center", className)}>
      <p data-reveal className="font-mono text-xs text-muted-foreground">
        <span className="text-primary">{index}</span> / {eyebrow.toLowerCase().replace(/\s+/g, "-")}
      </p>
      <h2 data-reveal="0.06" className="text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {lede && (
        <p data-reveal="0.12" className="text-lg leading-relaxed text-muted-foreground">
          {lede}
        </p>
      )}
    </div>
  )
}
