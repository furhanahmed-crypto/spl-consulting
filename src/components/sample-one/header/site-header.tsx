"use client"

import Image from "next/image"
import Link from "next/link"
import { useSyncExternalStore } from "react"

import { ThemeToggle } from "@/components/theme-toggle"
import { NAV_LINKS } from "@/constants/brandContent"
import { ROUTES } from "@/constants/routes"
import { cn } from "@/lib/utils"
import { BRAND } from "../../../../brand_manifest"
import { CtaLink } from "../cta-link"
import { MobileNav } from "@/components/shared/mobile-nav"
import { ScrollProgress } from "./scroll-progress"

const SCROLLED_AFTER_PX = 24

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  return () => window.removeEventListener("scroll", onChange)
}

/** Floating glass header that tightens once the page scrolls. */
export function SiteHeader() {
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SCROLLED_AFTER_PX,
    () => false,
  )

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-6 motion-safe:duration-1000">
      <div
        className={cn(
          "relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl border pr-2 pl-5 transition-all duration-500",
          scrolled ? "s1-glass h-14" : "h-16 border-transparent",
        )}
      >
        <Link href={ROUTES.home} aria-label={`${BRAND.name} samples hub`}>
          <Image
            src={BRAND.logo.dark}
            alt={BRAND.name}
            width={BRAND.logo.width}
            height={BRAND.logo.height}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
              <span className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r from-primary to-brand-red transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <CtaLink href="#contact" size="sm" className="hidden sm:inline-flex">
            Contact us
          </CtaLink>
          <MobileNav />
        </div>
        <ScrollProgress />
      </div>
    </header>
  )
}
