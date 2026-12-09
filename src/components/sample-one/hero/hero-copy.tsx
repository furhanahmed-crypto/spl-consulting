import { CtaLink } from "../cta-link"
import { SECTION_COPY } from "@/constants/sectionCopy"
import { cn } from "@/lib/utils"
import { BRAND } from "../../../../brand_manifest"

const WORDS = BRAND.tagline.split(" ")
const FIRST_LINE_WORDS = 3
/** Two deliberate lines on desktop: statement, then a quieter completion. */
const LINES = [WORDS.slice(0, FIRST_LINE_WORDS), WORDS.slice(FIRST_LINE_WORDS)] as const
const copy = SECTION_COPY.hero

/** Badge, two-line headline, lede and CTAs. Animated by useHeroMotion. */
export function HeroCopy() {
  return (
    <div data-hero-copy className="relative z-10 mx-auto max-w-6xl px-6">
      <p
        data-intro
        className="inline-flex items-center gap-3 rounded-full border border-foreground/10 bg-foreground/[0.03] p-1 pr-4 text-xs"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-foreground/[0.08] px-3 py-1 whitespace-nowrap text-foreground">
          <span aria-hidden className="size-1.5 rounded-full bg-primary" />
          {BRAND.name}
        </span>
        <span className="text-muted-foreground">
          {copy.badge}
          <span className="hidden sm:inline"> since {BRAND.founded}</span>
        </span>
      </p>

      <h1 className="mt-8 text-[clamp(2.4rem,5.4vw,5rem)] leading-[1.05] tracking-tight">
        <span className="sr-only">{BRAND.tagline}</span>
        {LINES.map((line, lineIndex) => (
          <span key={line.join(" ")} aria-hidden className={cn("block lg:whitespace-nowrap", lineIndex === 1 && "text-foreground/45")}>
            {line.map((word) => (
              <span key={word} className="inline-block overflow-hidden pr-[0.24em] pb-[0.1em] align-bottom">
                <span data-word className="inline-block">
                  {word}
                </span>
              </span>
            ))}
          </span>
        ))}
      </h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,32rem)_auto] lg:items-end lg:justify-between">
        <p data-intro className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {copy.lede}
        </p>
        <div data-intro className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <CtaLink href="#contact">{copy.primaryCta}</CtaLink>
          <CtaLink href="#case-studies" variant="quiet">
            {copy.secondaryCta}
          </CtaLink>
        </div>
      </div>
    </div>
  )
}
