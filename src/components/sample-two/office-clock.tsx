"use client"

import { useSyncExternalStore } from "react"

const TICK_MS = 15_000
const formatters = new Map<string, Intl.DateTimeFormat>()

function formatTime(timeZone: string): string {
  let formatter = formatters.get(timeZone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" })
    formatters.set(timeZone, formatter)
  }
  return formatter.format(new Date())
}

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, TICK_MS)
  return () => window.clearInterval(timer)
}

type OfficeClockProps = { city: string; timeZone: string }

/** Live local time for an SPL office. Renders a placeholder on the server. */
export function OfficeClock({ city, timeZone }: OfficeClockProps) {
  const time = useSyncExternalStore(subscribe, () => formatTime(timeZone), () => "--:--")

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span aria-hidden className="size-1.5 rounded-full bg-primary motion-safe:animate-pulse" />
      {city}
      <span className="text-foreground tabular-nums" suppressHydrationWarning>
        {time}
      </span>
    </span>
  )
}
