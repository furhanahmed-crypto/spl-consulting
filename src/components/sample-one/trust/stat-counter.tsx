"use client"

import { useRef } from "react"

import { useCountUp } from "@/hooks/useCountUp"

type StatCounterProps = { value: number; label: string }

/** Counts up from zero when scrolled into view. Server HTML shows the real value. */
export function StatCounter({ value, label }: StatCounterProps) {
  const numberRef = useRef<HTMLSpanElement>(null)

  useCountUp(numberRef, value)

  return (
    <div className="space-y-2 px-6 py-8">
      <span aria-hidden className="block h-0.5 w-6 bg-gradient-to-r from-primary to-brand-red" />
      <p className="font-heading text-5xl tracking-tight text-foreground sm:text-6xl">
        <span ref={numberRef}>{value}</span>
        <span className="text-primary">+</span>
      </p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
