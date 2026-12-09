import Image from "next/image"
import { ArrowUp } from "lucide-react"

import { NAV_LINKS, TRUST_BADGES } from "@/constants/brandContent"
import { SOCIAL_LINKS } from "@/constants/offices"
import { BRAND } from "../../../../brand_manifest"

/** Quiet editorial colophon: logo, index, socials and the legal line. */
export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-7xl px-6 pt-16 pb-10">
      <div className="grid gap-10 border-b border-border/70 pb-12 md:grid-cols-12">
        <div className="space-y-5 md:col-span-5">
          <Image src={BRAND.logo.dark} alt={BRAND.name} width={BRAND.logo.width} height={BRAND.logo.height} className="h-9 w-auto" />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{BRAND.description}</p>
          <div className="flex gap-3">
            {TRUST_BADGES.map((badge) => (
              <Image key={badge.name} src={badge.image} alt={badge.name} width={48} height={48} className="size-12 object-contain" />
            ))}
          </div>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="mb-4 font-mono text-xs tracking-[0.25em] text-primary uppercase">Index</p>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="s2-underline text-muted-foreground hover:text-foreground">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="mb-4 font-mono text-xs tracking-[0.25em] text-primary uppercase">Follow</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="s2-underline text-muted-foreground hover:text-foreground">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-muted-foreground">
        <p>{BRAND.legalName} · {BRAND.slogan}</p>
        <a href={`${BRAND.domain}/privacy-policy/`} target="_blank" rel="noopener noreferrer" className="s2-underline">Privacy & Terms</a>
        <a href="#top" className="inline-flex h-11 items-center gap-2 hover:text-primary">Back to top <ArrowUp className="size-3.5" /></a>
      </div>
    </footer>
  )
}
