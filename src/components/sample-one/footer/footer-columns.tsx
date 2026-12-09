import { NAV_LINKS } from "@/constants/brandContent"
import { BRAND } from "../../../../brand_manifest"

const OFFICES = [
  { label: "United States (HQ)", address: BRAND.contact.addresses.usHq },
  { label: "United Kingdom", address: BRAND.contact.addresses.uk },
  { label: "India", address: BRAND.contact.addresses.india },
  { label: "United Arab Emirates", address: BRAND.contact.addresses.uae },
] as const

const SOCIALS = [
  { label: "LinkedIn", href: BRAND.social.linkedin },
  { label: "X", href: BRAND.social.twitter },
  { label: "Facebook", href: BRAND.social.facebook },
  { label: "Instagram", href: BRAND.social.instagram },
  { label: "YouTube", href: BRAND.social.youtube },
] as const

const telHref = (phone: string) => `tel:${phone.replace(/\s|-/g, "")}`
const headingClass = "mb-5 font-mono text-[0.65rem] tracking-[0.3em] text-primary uppercase"
const linkClass = "text-muted-foreground transition-colors hover:text-foreground"

/** Explore, offices and connect columns for the footer. */
export function FooterColumns() {
  return (
    <>
      <nav aria-label="Footer">
        <h3 className={headingClass}>Explore</h3>
        <ul className="space-y-3 text-sm">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sm:col-span-2 lg:col-span-1">
        <h3 className={headingClass}>Offices</h3>
        <ul className="space-y-4 text-sm">
          {OFFICES.map((office) => (
            <li key={office.label}>
              <p className="text-foreground">{office.label}</p>
              <address className="mt-1 leading-relaxed text-muted-foreground not-italic">{office.address}</address>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className={headingClass}>Connect</h3>
        <ul className="space-y-3 text-sm">
          <li><a href={`mailto:${BRAND.contact.email}`} className={linkClass}>{BRAND.contact.email}</a></li>
          <li><a href={telHref(BRAND.contact.phone)} className={linkClass}>{BRAND.contact.phone} (US)</a></li>
          <li><a href={telHref(BRAND.contact.phoneUk)} className={linkClass}>{BRAND.contact.phoneUk} (UK)</a></li>
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="s1-glass inline-flex h-11 items-center rounded-full px-4 text-xs transition-colors hover:text-primary"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
