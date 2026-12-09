"use client"

import { type ReactNode, useEffect, useRef } from "react"

import { FULL_MOTION_QUERY, gsap } from "@/lib/motion"

const PULL = 0.35

type MagneticProps = { children: ReactNode; className?: string }

/** Child drifts toward the pointer while hovered, then springs back. */
export function Magnetic({ children, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const mm = gsap.matchMedia()
    mm.add(FULL_MOTION_QUERY, () => {
      const moveX = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" })
      const moveY = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" })
      const onMove = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect()
        moveX((event.clientX - rect.left - rect.width / 2) * PULL)
        moveY((event.clientY - rect.top - rect.height / 2) * PULL)
      }
      const onLeave = () => {
        moveX(0)
        moveY(0)
      }
      el.addEventListener("pointermove", onMove)
      el.addEventListener("pointerleave", onLeave)
      return () => {
        el.removeEventListener("pointermove", onMove)
        el.removeEventListener("pointerleave", onLeave)
      }
    })
    return () => mm.revert()
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
