import { ArrowUpRight } from "lucide-react"

import { AssistantAvatar } from "./assistant-avatar"
import { ASSISTANT } from "@/constants/assistant"

type EmptyStateProps = { onPick: (question: string) => void }

/** Greeting and suggested questions shown before the first message. */
export function EmptyState({ onPick }: EmptyStateProps) {
  return (
    <div className="flex h-full flex-col justify-end gap-6 p-5 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500">
      <div className="space-y-3">
        <AssistantAvatar className="size-10" />
        <p className="font-heading text-2xl leading-tight">{ASSISTANT.greeting}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{ASSISTANT.intro}</p>
      </div>
      <ul className="space-y-2">
        {ASSISTANT.suggestions.map((question, index) => (
          <li key={question} className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2" style={{ animationDelay: `${120 + index * 80}ms`, animationFillMode: "both" }}>
            <button
              type="button"
              onClick={() => onPick(question)}
              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-border/70 px-3.5 py-2.5 text-left text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              {question}
              <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:rotate-45 group-hover:text-primary" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
