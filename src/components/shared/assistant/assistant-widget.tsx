"use client"

import { Sparkles, X } from "lucide-react"
import { useRef, useState } from "react"

import { AssistantPanel } from "./assistant-panel"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ASSISTANT } from "@/constants/assistant"
import { cn } from "@/lib/utils"

type AssistantWidgetProps = { className?: string }

/** Floating launcher that opens the assistant as a popover above it. UI only. */
export function AssistantWidget({ className }: AssistantWidgetProps) {
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className={cn("fixed right-5 bottom-5 z-50 sm:right-8 sm:bottom-8", className)}>
        <PopoverTrigger
          aria-label={open ? `Close ${ASSISTANT.name}` : `Open ${ASSISTANT.name}`}
          className="group relative grid size-14 place-items-center rounded-full bg-gradient-to-br from-primary to-[color-mix(in_oklch,var(--primary),var(--brand-red)_35%)] text-primary-foreground shadow-lg transition-transform duration-300 hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:fade-in motion-safe:duration-700"
        >
          {!open && <span aria-hidden className="absolute inset-0 rounded-full bg-primary/40 motion-safe:animate-ping [animation-iteration-count:3]" />}
          <Sparkles className={cn("absolute size-5 transition-all duration-300", open ? "scale-50 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100")} />
          <X className={cn("absolute size-5 transition-all duration-300", open ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0")} />
        </PopoverTrigger>
      </div>
      <PopoverContent
        side="top"
        align="end"
        sideOffset={14}
        aria-label={ASSISTANT.name}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          inputRef.current?.focus()
        }}
        className="w-[min(24rem,calc(100vw-2.5rem))] gap-0 overflow-hidden rounded-2xl border border-border/70 bg-popover/95 p-0 shadow-2xl backdrop-blur-xl data-open:duration-300 data-closed:duration-200"
      >
        <AssistantPanel inputRef={inputRef} />
      </PopoverContent>
    </Popover>
  )
}
