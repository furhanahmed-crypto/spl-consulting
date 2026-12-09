import type { Metadata } from "next"

import { CaseCarousel } from "@/components/sample-three/case-studies/case-carousel"
import { EndingSection } from "@/components/sample-three/ending/ending-section"
import { SiteFooter } from "@/components/sample-three/footer/site-footer"
import { SiteHeader } from "@/components/sample-three/header/site-header"
import { HeroSection } from "@/components/sample-three/hero/hero-section"
import { IndustriesMatrix } from "@/components/sample-three/industries/industries-matrix"
import { OracleGrid } from "@/components/sample-three/oracle/oracle-grid"
import { PropelScrolly } from "@/components/sample-three/propel/propel-scrolly"
import { ServicesTabs } from "@/components/sample-three/services/services-tabs"
import { MetricsLedger } from "@/components/sample-three/trust/metrics-ledger"
import { AssistantWidget } from "@/components/shared/assistant/assistant-widget"
import { FontScope } from "@/components/shared/font-scope"
import { SmoothScroll } from "@/components/shared/smooth-scroll"
import { sampleThreeHeading } from "@/lib/fonts"
import "@/components/sample-three/sample-three.css"

export const metadata: Metadata = {
  title: "Sample Three",
  description: "Systems-inspired, blueprint-style homepage direction for SPL Consulting.",
}

export default function SampleThreePage() {
  return (
    <FontScope variableClass={sampleThreeHeading.variable}>
      <SmoothScroll>
        <SiteHeader />
        <main className="overflow-x-clip">
          <HeroSection />
          <MetricsLedger />
          <ServicesTabs />
          <OracleGrid />
          <PropelScrolly />
          <IndustriesMatrix />
          <CaseCarousel />
          <EndingSection />
        </main>
        <SiteFooter />
        <AssistantWidget />
      </SmoothScroll>
    </FontScope>
  )
}
