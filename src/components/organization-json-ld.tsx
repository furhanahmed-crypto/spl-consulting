import { BRAND } from "../../brand_manifest"

const SOCIAL_LINKS = Object.values(BRAND.social)

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND.name,
  url: BRAND.domain,
  logo: `${BRAND.domain}/wp-content/uploads/2024/04/SPL-Vertical-Black.png`,
  description: BRAND.description,
  foundingDate: String(BRAND.founded),
  email: BRAND.contact.email,
  telephone: BRAND.contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "531 Silicon Dr Ste 102",
    addressLocality: "Southlake",
    addressRegion: "TX",
    postalCode: "76092",
    addressCountry: "US",
  },
  sameAs: SOCIAL_LINKS,
}

export function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  )
}
