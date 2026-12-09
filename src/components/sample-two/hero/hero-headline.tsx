import type { ReactNode } from "react"

import { MediaPlaceholder } from "@/components/shared/MediaPlaceholder"
import { BRAND } from "../../../../brand_manifest"

/** Masked row: its child rises into view (see useEditorialMotion). */
function Line({ children }: { children: ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <span data-line className="block">
        {children}
      </span>
    </span>
  )
}

/** Three-row editorial headline with an inline image capsule between words. */
export function HeroHeadline() {
  return (
    <h1 data-lines className="mt-10 text-[clamp(2.9rem,7.6vw,7.5rem)] leading-[0.95] tracking-[-0.03em]">
      <span className="sr-only">{BRAND.tagline}</span>
      <span aria-hidden>
        <Line>Driving Business</Line>
        <Line>
          <span className="text-primary">Growth</span>
          <span
            data-capsule
            className="mx-[0.18em] inline-block h-[0.74em] w-[1.9em] translate-y-[0.04em] overflow-hidden rounded-full border border-border align-baseline"
          >
            <MediaPlaceholder label="Hero inline image" labelPosition="none" bordered={false} className="size-full" />
          </span>
          with
        </Line>
        <Line>
          Strategic <span className="s2-outline">Solutions</span>
        </Line>
      </span>
    </h1>
  )
}
