"use client"

import { useRef } from "react"

import { useCountUp } from "@/hooks/useCountUp"

type MetricCellProps = { value: number; label: string }

/** Ledger cell: snake-case key above a mono count-up figure. */
export function MetricCell({ value, label }: MetricCellProps) {
  const numberRef = useRef<HTMLSpanElement>(null)
  useCountUp(numberRef, value)

  return (
    <div className="relative space-y-3 p-6">
      <p className="font-mono text-[0.65rem] tracking-wider text-muted-foreground uppercase">
        {label.toLowerCase().replace(/\s+/g, "_")}
      </p>
      <p className="font-mono text-4xl tracking-tight tabular-nums sm:text-5xl">
        <span ref={numberRef}>{value}</span>
        <span className="text-primary">+</span>
      </p>
    </div>
  )
}
