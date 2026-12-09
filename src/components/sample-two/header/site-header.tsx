"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useSyncExternalStore } from "react"

import { MobileNav } from "@/components/shared/mobile-nav"
import { ThemeToggle } from "@/components/theme-toggle"
import { NAV_LINKS } from "@/constants/brandContent"
import { ROUTES } from "@/constants/routes"
import { cn } from "@/lib/utils"
import { BRAND } from "../../../../brand_manifest"

const SCROLLED_AFTER_PX = 24

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  return () => window.removeEventListener("scroll", onChange)
}

/** Full-width editorial bar: logo, slash-separated index, orange pill CTA. */
export function SiteHeader() {
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > SCROLLED_AFTER_PX, () => false)

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        scrolled ? "border-border/70 bg-background/85 backdrop-blur-xl" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <Link href={ROUTES.home} aria-label={`${BRAND.name} samples hub`}>
          <Image src={BRAND.logo.dark} alt={BRAND.name} width={BRAND.logo.width} height={BRAND.logo.height} priority className="h-7 w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center text-sm lg:flex">
          {NAV_LINKS.map((link, index) => (
            <span key={link.href} className="flex items-center">
              {index > 0 && <span aria-hidden className="px-3 text-muted-foreground/40">/</span>}
              <a href={link.href} className="s2-underline py-1 text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </a>
            </span>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm text-primary-foreground transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Get in touch
            <ArrowUpRight className="size-4" />
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
