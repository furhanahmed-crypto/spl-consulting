"use client"

import { ArrowUp } from "lucide-react"
import { useEffect, useRef, useSyncExternalStore } from "react"

import { gsap } from "@/lib/motion"
import { cn } from "@/lib/utils"

const SHOW_AFTER_PX = 600
const RING_RADIUS = 22

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  return () => window.removeEventListener("scroll", onChange)
}

/** Floating bottom-right button with a ring that fills with page scroll progress. */
export function BackToTop() {
  const ringRef = useRef<SVGCircleElement>(null)
  const visible = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SHOW_AFTER_PX,
    () => false,
  )

  useEffect(() => {
    const ring = ringRef.current
    if (!ring) return
    const tween = gsap.fromTo(
      ring,
      { strokeDashoffset: 100 },
      { strokeDashoffset: 0, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <a
      href="#top"
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "s1-glass group fixed right-5 bottom-24 z-40 grid size-14 place-items-center rounded-full transition-all duration-500 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:right-8 sm:bottom-28",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <svg viewBox="0 0 48 48" aria-hidden className="absolute inset-0 size-full -rotate-90">
        <defs>
          <linearGradient id="s1-back-to-top-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--brand-red)" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r={RING_RADIUS} fill="none" strokeWidth="1.5" className="stroke-foreground/10" />
        <circle
          ref={ringRef}
          cx="24"
          cy="24"
          r={RING_RADIUS}
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100"
          stroke="url(#s1-back-to-top-ring)"
        />
      </svg>
      <ArrowUp className="size-4 text-primary transition-transform group-hover:-translate-y-0.5" />
    </a>
  )
}
