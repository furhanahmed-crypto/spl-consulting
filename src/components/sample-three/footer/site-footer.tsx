import Image from "next/image"

import { NAV_LINKS, TRUST_BADGES } from "@/constants/brandContent"
import { OFFICES, SOCIAL_LINKS } from "@/constants/offices"
import { BRAND } from "../../../../brand_manifest"

const headingClass = "mb-4 font-mono text-xs text-primary"

/** Compact spec-style footer with a status line of credentials. */
export function SiteFooter() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.6fr_1fr]">
        <div className="space-y-4">
          <Image src={BRAND.logo.dark} alt={BRAND.name} width={BRAND.logo.width} height={BRAND.logo.height} className="h-8 w-auto" />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{BRAND.description}</p>
        </div>
        <nav aria-label="Footer">
          <p className={headingClass}>/sitemap</p>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((link) => <li key={link.href}><a href={link.href} className="text-muted-foreground hover:text-foreground">{link.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <p className={headingClass}>/offices</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {OFFICES.map((office) => <li key={office.city}>{office.city}</li>)}
          </ul>
        </div>
        <div>
          <p className={headingClass}>/social</p>
          <ul className="space-y-2 text-sm">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.label}><a href={social.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">{social.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 font-mono text-xs text-muted-foreground">
          <p className="flex items-center gap-3">
            <span aria-hidden className="size-1.5 rounded-full bg-primary motion-safe:animate-pulse" />
            {TRUST_BADGES.map((badge) => badge.name).join(" · ")}
            <span className="flex gap-2">
              {TRUST_BADGES.map((badge) => <Image key={badge.name} src={badge.image} alt="" width={24} height={24} className="size-6 object-contain" />)}
            </span>
          </p>
          <p>© {BRAND.legalName} · {BRAND.slogan}</p>
          <a href={`${BRAND.domain}/privacy-policy/`} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">privacy &amp; terms</a>
        </div>
      </div>
    </footer>
  )
}
