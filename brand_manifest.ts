/**
 * Single source of truth for SPL Consulting brand data.
 * Import from here — never hardcode brand values in app code.
 */
export const BRAND = {
  name: "SPL Consulting",
  shortName: "SPL",
  legalName: "SPL Consulting",
  tagline: "Driving Business Growth with Strategic Solutions",
  slogan: "Empowering Excellence",
  founded: 2010,
  description:
    "Trusted partner in digital transformation and enterprise solutions, specializing in Oracle, Salesforce, and Data Analytics.",
  domain: "https://splcg.com",
  audience: {
    primary:
      "Enterprise IT and business leaders evaluating Oracle, Salesforce, and analytics partners",
    secondary: "Prospects comparing digital transformation consultancies",
  },
  voiceAndTone: {
    voice: [
      "confident",
      "professional",
      "partner-oriented",
      "clear",
      "results-focused",
    ],
    tone: [
      "trustworthy",
      "specialist",
      "approachable without being casual",
      "enterprise-ready",
    ],
    wordsToUse: [
      "digital transformation",
      "enterprise solutions",
      "Oracle",
      "Salesforce",
      "data analytics",
      "partner",
      "tailored",
      "implementation",
      "managed services",
    ],
    wordsToAvoid: [
      "cheap",
      "hacky",
      "disruptor slang",
      "hype without proof",
      "generic AI buzzwords",
    ],
  },
  // Full-colour wordmark on transparent bg: reads on light and dark grounds.
  // logoWithTagline has black slogan text: light backgrounds only.
  logo: {
    light: "/brand/logo.png",
    dark: "/brand/logo.png",
    mark: "/brand/mark.png",
    favicon: "/brand/mark.png",
    withTagline: "/brand/logo-tagline.png",
    width: 869,
    height: 364,
  },
  seo: {
    title: "SPL Consulting | Oracle, Salesforce & Data Analytics Partner",
    description:
      "SPL Consulting is a trusted partner in digital transformation and enterprise solutions, specializing in Oracle, Salesforce, and Data Analytics.",
    keywords: [
      "Oracle consulting",
      "Oracle Cloud ERP",
      "Salesforce consulting",
      "data analytics",
      "digital transformation",
      "managed services",
      "enterprise solutions",
    ],
    ogImage: "/brand/og-image.jpg",
    ogImageWidth: 1200,
    ogImageHeight: 796,
  },
  colors: {
    primary: "#f7ab1d", // logo orange
    accentRed: "#ff1e22", // logo red, secondary accent
    primaryForeground: "#0f0f0f",
    backgroundLight: "#ffffff",
    foregroundLight: "#0a0a0a",
    backgroundDark: "#070707",
    foregroundDark: "#eeeeee",
    secondaryLight: "#ffdfb5",
    cardDark: "#141414",
    mutedDark: "#222222",
  },
  fonts: {
    body: "Libre Baskerville",
    heading: "Young Serif",
    mono: "IBM Plex Mono",
  },
  contact: {
    email: "hello@splcg.com",
    phone: "+1 817-410-7393",
    phoneUk: "+44 782 887 4060",
    addresses: {
      usHq: "531 Silicon Dr Ste 102, Southlake, TX 76092",
      uk: "182-184 High Street North, East Ham, London E6 2JA",
      india:
        "L-15, Sanali Spazio IT, Software Units Layout, Madhapur, Hyderabad, Telangana, India – 500081",
      uae: "Level 3, One Central, The Offices 3, Dubai World Trade Center, Sheikh Zayed Road, PO Box 9573, Dubai, United Arab Emirates",
    },
  },
  social: {
    linkedin: "https://www.linkedin.com/company/spl_consulting_group",
    facebook: "https://www.facebook.com/splconsultinggroup",
    twitter: "https://twitter.com/SPL_CG",
    instagram: "https://www.instagram.com/spl_consulting_/",
    youtube: "https://youtube.com/@SPLConsulting",
  },
} as const

export type Brand = typeof BRAND
