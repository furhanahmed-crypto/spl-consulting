import type { Metadata } from "next"

import { CaseAccordion } from "@/components/sample-two/case-studies/case-accordion"
import { EndingBand } from "@/components/sample-two/ending/ending-band"
import { SiteFooter } from "@/components/sample-two/footer/site-footer"
import { SiteHeader } from "@/components/sample-two/header/site-header"
import { HeroSection } from "@/components/sample-two/hero/hero-section"
import { IndustriesMarquee } from "@/components/sample-two/industries/industries-marquee"
import { OracleBento } from "@/components/sample-two/oracle/oracle-bento"
import { PropelTimeline } from "@/components/sample-two/propel/propel-timeline"
import { ServicesIndex } from "@/components/sample-two/services/services-index"
import { ProofBar } from "@/components/sample-two/trust/proof-bar"
import { AssistantWidget } from "@/components/shared/assistant/assistant-widget"
import { SmoothScroll } from "@/components/shared/smooth-scroll"
import "@/components/sample-two/sample-two.css"

export const metadata: Metadata = {
  title: "Sample Two",
  description: "Editorial, magazine-style homepage direction for SPL Consulting.",
}

export default function SampleTwoPage() {
  return (
    <SmoothScroll>
      <div aria-hidden className="s2-grain pointer-events-none fixed inset-0 z-[60]" />
      <SiteHeader />
      <main className="overflow-x-clip">
        <HeroSection />
        <ProofBar />
        <ServicesIndex />
        <OracleBento />
        <PropelTimeline />
        <IndustriesMarquee />
        <CaseAccordion />
        <EndingBand />
      </main>
      <SiteFooter />
      <AssistantWidget />
    </SmoothScroll>
  )
}
