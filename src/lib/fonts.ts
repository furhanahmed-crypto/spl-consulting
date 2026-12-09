import { Geist, Ovo } from "next/font/google"

/**
 * Per-sample heading fonts. Each one is published under the same CSS variable
 * the global `font-heading` token reads (`--font-young-serif`), so a sample can
 * swap its heading face by scoping the variable. Body text stays Libre Baskerville.
 */
export const sampleOneHeading = Ovo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-young-serif",
})

export const sampleThreeHeading = Geist({
  subsets: ["latin"],
  variable: "--font-young-serif",
})
