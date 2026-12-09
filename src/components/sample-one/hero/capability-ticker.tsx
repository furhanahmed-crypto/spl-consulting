import { Fragment } from "react"

import { SERVICES } from "@/constants/brandContent"
import { cn } from "@/lib/utils"

const LOOPED = [...SERVICES, ...SERVICES]

/** Slow, faded ticker of SPL services under the hero copy. A static, edge-faded row with reduced motion. */
export function CapabilityTicker() {
  return (
    <div
      aria-label="Services"
      className="relative overflow-hidden border-y border-foreground/[0.06] py-4 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]"
    >
      <ul className="s1-marquee flex w-max items-center gap-8">
        {LOOPED.map((service, index) => {
          const isCopy = index >= SERVICES.length
          return (
            <Fragment key={`${service.title}-${index}`}>
              <li aria-hidden={isCopy} className={cn("font-mono text-[0.7rem] tracking-[0.25em] whitespace-nowrap text-muted-foreground uppercase", isCopy && "motion-reduce:hidden")}>
                {service.title}
              </li>
              <li aria-hidden className={cn("size-1.5 rotate-45", index % 2 ? "bg-brand-red" : "bg-primary", isCopy && "motion-reduce:hidden")} />
            </Fragment>
          )
        })}
      </ul>
    </div>
  )
}
