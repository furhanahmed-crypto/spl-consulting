import type { Metadata } from "next"

import { SiteHeader } from "@/components/sample-one/header/site-header"
import { BackToTop } from "@/components/sample-one/back-to-top"
import { CaseStudiesSection } from "@/components/sample-one/case-studies/case-studies-section"
import { EndingSection } from "@/components/sample-one/ending/ending-section"
import { SiteFooter } from "@/components/sample-one/footer/site-footer"
import { HeroSection } from "@/components/sample-one/hero/hero-section"
import { IndustriesSection } from "@/components/sample-one/industries/industries-section"
import { OracleSection } from "@/components/sample-one/oracle/oracle-section"
import { PropelSection } from "@/components/sample-one/propel/propel-section"
import { ServicesSection } from "@/components/sample-one/services/services-section"
import { TrustBand } from "@/components/sample-one/trust/trust-band"
import { AssistantWidget } from "@/components/shared/assistant/assistant-widget"
import { FontScope } from "@/components/shared/font-scope"
import { SmoothScroll } from "@/components/shared/smooth-scroll"
import { sampleOneHeading } from "@/lib/fonts"
import "@/components/sample-one/sample-one.css"

export const metadata: Metadata = {
  title: "Sample One",
  description: "Cinematic, dark-first homepage direction for SPL Consulting.",
}

export default function SampleOnePage() {
  return (
    <FontScope variableClass={sampleOneHeading.variable}>
      <SmoothScroll>
        <SiteHeader />
        <main className="overflow-x-clip">
          <HeroSection />
          <TrustBand />
          <ServicesSection />
          <OracleSection />
          <PropelSection />
          <IndustriesSection />
          <CaseStudiesSection />
          <EndingSection />
        </main>
        <SiteFooter />
        <BackToTop />
        <AssistantWidget />
      </SmoothScroll>
    </FontScope>
  )
}
