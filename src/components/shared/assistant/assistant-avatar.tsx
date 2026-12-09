import { Sparkles } from "lucide-react"

import { cn } from "@/lib/utils"

/** Small brand-gradient mark used for the assistant in the header and beside replies. */
export function AssistantAvatar({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-brand-red text-primary-foreground", className)}>
      <Sparkles className="size-3.5" />
    </span>
  )
}
