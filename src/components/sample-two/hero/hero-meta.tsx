import { OfficeClock } from "../office-clock"
import { OFFICES } from "@/constants/offices"
import { BRAND } from "../../../../brand_manifest"

/** Masthead row: founding year and live local time in every SPL office. */
export function HeroMeta() {
  return (
    <div
      data-fade
      className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-border/70 pb-4 font-mono text-[0.65rem] tracking-[0.22em] text-muted-foreground uppercase"
    >
      <span>
        <span className="text-primary">(SPL)</span> Consulting — Est. {BRAND.founded}
      </span>
      <span className="flex flex-wrap gap-x-6 gap-y-2">
        {OFFICES.map((office) => (
          <OfficeClock key={office.city} city={office.city} timeZone={office.timeZone} />
        ))}
      </span>
    </div>
  )
}
