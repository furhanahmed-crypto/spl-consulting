import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: string
  lede?: string
  align?: "left" | "center"
  className?: string
}

/** Numbered eyebrow, display title and optional lede shared by every section. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  lede,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center"

  return (
    <div
      className={cn("max-w-3xl space-y-5", centered && "mx-auto text-center", className)}
    >
      <p
        data-reveal
        className={cn(
          "flex items-center gap-3 text-xs tracking-[0.3em] text-primary uppercase",
          centered && "justify-center",
        )}
      >
        <span className="font-mono text-muted-foreground">{index}</span>
        <span aria-hidden className="h-px w-8 bg-gradient-to-r from-primary to-brand-red" />
        {eyebrow}
      </p>
      <h2
        data-reveal="0.08"
        className="text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl xl:text-[3.5rem]"
      >
        {title}
      </h2>
      {lede && (
        <p
          data-reveal="0.16"
          className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
        >
          {lede}
        </p>
      )}
    </div>
  )
}
