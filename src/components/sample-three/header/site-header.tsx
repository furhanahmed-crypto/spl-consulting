"use client"

import Image from "next/image"
import Link from "next/link"

import { useActiveSection } from "../use-active-section"
import { MobileNav } from "@/components/shared/mobile-nav"
import { ThemeToggle } from "@/components/theme-toggle"
import { NAV_LINKS } from "@/constants/brandContent"
import { ROUTES } from "@/constants/routes"
import { cn } from "@/lib/utils"
import { BRAND } from "../../../../brand_manifest"

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1))
const floating = "border border-border/70 bg-background/70 backdrop-blur-xl"

/** Three floating islands: logo, scroll-spy segmented nav, and a beam-bordered CTA. */
export function SiteHeader() {
  const active = useActiveSection(SECTION_IDS)

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link href={ROUTES.home} aria-label={`${BRAND.name} samples hub`} className={cn("flex h-11 items-center rounded-lg px-3", floating)}>
          <Image src={BRAND.logo.dark} alt={BRAND.name} width={BRAND.logo.width} height={BRAND.logo.height} priority className="h-6 w-auto" />
        </Link>

        <nav aria-label="Primary" className={cn("hidden h-11 items-center gap-1 rounded-lg p-1 lg:flex", floating)}>
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "flex h-full items-center gap-2 rounded-md px-3 font-mono text-xs tracking-wide transition-colors",
                  isActive ? "bg-foreground/[0.08] text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span aria-hidden className={cn("size-1 rounded-full transition-colors", isActive ? "bg-primary" : "bg-transparent")} />
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className={cn("flex h-11 items-center gap-1 rounded-lg p-1", floating)}>
          <ThemeToggle />
          <a
            href="#contact"
            className="s3-beam-border hidden h-full items-center rounded-md bg-foreground/[0.04] px-4 font-mono text-xs transition-colors hover:bg-foreground/[0.08] sm:flex"
          >
            Talk to an expert
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
