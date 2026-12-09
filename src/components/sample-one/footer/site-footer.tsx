"use client"

import Image from "next/image"
import { ArrowUp } from "lucide-react"
import { useRef, useSyncExternalStore } from "react"

import { FooterColumns } from "./footer-columns"
import { TRUST_BADGES } from "@/constants/brandContent"
import { useSectionMotion } from "@/hooks/useSectionMotion"
import { BRAND } from "../../../../brand_manifest"

const subscribeNoop = () => () => {}
const currentYear = () => String(new Date().getFullYear())

/** Closing credits: columns, then the slogan as a giant lit wordmark. */
export function SiteFooter() {
  const rootRef = useRef<HTMLElement>(null)
  useSectionMotion(rootRef)
  // Read on the client only: the year must not be frozen into the prerender.
  const year = useSyncExternalStore(subscribeNoop, currentYear, () => "")

  return (
    <footer ref={rootRef} className="relative isolate overflow-hidden border-t border-foreground/10 pt-20">
      
      <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.4fr_1fr]">
        <div data-reveal className="space-y-6">
          <Image src={BRAND.logo.dark} alt={BRAND.name} width={BRAND.logo.width} height={BRAND.logo.height} className="h-10 w-auto" />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{BRAND.description}</p>
          <div className="flex gap-3">
            {TRUST_BADGES.map((badge) => (
              <Image key={badge.name} src={badge.image} alt={badge.name} width={56} height={56} className="size-14 object-contain" />
            ))}
          </div>
        </div>
        <FooterColumns />
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-border/60 px-6 py-6 text-xs text-muted-foreground">
        <p>
          © {year} {BRAND.legalName}. All rights reserved.
        </p>
        <a href={`${BRAND.domain}/privacy-policy/`} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          Privacy & Terms
        </a>
        <a href="#top" className="inline-flex h-11 items-center gap-2 hover:text-primary">
          Back to top <ArrowUp className="size-3.5" />
        </a>
      </div>

      {/* Closing title card: fully visible, softly lit from the top. */}
      <p
        aria-hidden
        className="bg-gradient-to-b from-foreground/30 to-foreground/[0.06] bg-clip-text px-6 pt-6 pb-[3vw] text-center font-heading text-[7.4vw] leading-[1.1] tracking-tight whitespace-nowrap text-transparent select-none"
      >
        {BRAND.slogan}
      </p>
    </footer>
  )
}
