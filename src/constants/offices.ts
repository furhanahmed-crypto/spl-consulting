import { BRAND } from "../../brand_manifest"

/** SPL offices with IANA time zones for live local clocks. Addresses from brand_manifest. */
export const OFFICES = [
  { label: "United States (HQ)", city: "Southlake", timeZone: "America/Chicago", address: BRAND.contact.addresses.usHq },
  { label: "United Kingdom", city: "London", timeZone: "Europe/London", address: BRAND.contact.addresses.uk },
  { label: "India", city: "Hyderabad", timeZone: "Asia/Kolkata", address: BRAND.contact.addresses.india },
  { label: "United Arab Emirates", city: "Dubai", timeZone: "Asia/Dubai", address: BRAND.contact.addresses.uae },
] as const

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: BRAND.social.linkedin },
  { label: "X", href: BRAND.social.twitter },
  { label: "Facebook", href: BRAND.social.facebook },
  { label: "Instagram", href: BRAND.social.instagram },
  { label: "YouTube", href: BRAND.social.youtube },
] as const

export const telHref = (phone: string): string => `tel:${phone.replace(/\s|-/g, "")}`
