import type { Metadata } from "next";
import { Libre_Baskerville, Young_Serif } from "next/font/google";

import { BRAND } from "../../brand_manifest";
import { OrganizationJsonLd } from "@/components/organization-json-ld";
import { ThemeProvider } from "@/components/theme-provider";
import { THEME_MODE_SCRIPT } from "@/lib/themeMode";

import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-libre-baskerville",
});

const youngSerif = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-young-serif",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: BRAND.seo.title, template: `%s | ${BRAND.name}` },
  description: BRAND.seo.description,
  keywords: [...BRAND.seo.keywords],
  applicationName: BRAND.name,
  authors: [{ name: BRAND.name, url: BRAND.domain }],
  // Design samples for client review: keep out of search indexes.
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: BRAND.seo.title,
    description: BRAND.seo.description,
    images: [
      {
        url: BRAND.seo.ogImage,
        width: BRAND.seo.ogImageWidth,
        height: BRAND.seo.ogImageHeight,
        alt: BRAND.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND.seo.title,
    description: BRAND.seo.description,
    images: [BRAND.seo.ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${libreBaskerville.variable} ${youngSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col font-sans">
        {/* Must run before ThemeProvider reads the stored theme. Static string, no user input. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_MODE_SCRIPT }} />
        <OrganizationJsonLd />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
