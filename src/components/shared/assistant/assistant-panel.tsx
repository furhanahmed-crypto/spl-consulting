"use client"

import { RotateCcw, X } from "lucide-react"
import { type RefObject, useEffect, useRef } from "react"

import { AssistantAvatar } from "./assistant-avatar"
import { Composer } from "./composer"
import { EmptyState } from "./empty-state"
import { MessageBubble } from "./message-bubble"
import { ThinkingDots } from "./thinking-dots"
import { useAssistantChat } from "./use-assistant-chat"
import { PopoverClose } from "@/components/ui/popover"
import { ASSISTANT } from "@/constants/assistant"

const iconButton = "grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground disabled:opacity-40"

/** Chat surface: header, message log (or empty state) and composer. */
export function AssistantPanel({ inputRef }: { inputRef: RefObject<HTMLTextAreaElement | null> }) {
  const { messages, status, send, reset } = useAssistantChat()
  const logRef = useRef<HTMLDivElement>(null)
  const lastId = messages.at(-1)?.id

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: "smooth" })
  }, [messages, status])

  return (
    <div className="flex h-[min(34rem,calc(100svh-8rem))] flex-col">
      <header className="flex items-center gap-3 border-b border-border/70 px-4 py-3">
        <AssistantAvatar />
        <div className="min-w-0 flex-1">
          <p className="text-sm text-foreground">{ASSISTANT.name}</p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-primary" /> {ASSISTANT.status}
          </p>
        </div>
        <button type="button" onClick={reset} disabled={messages.length === 0} aria-label="Start a new chat" className={iconButton}>
          <RotateCcw className="size-4" />
        </button>
        <PopoverClose aria-label="Close assistant" className={iconButton}>
          <X className="size-4" />
        </PopoverClose>
      </header>

      <div ref={logRef} data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {messages.length === 0 ? (
          <EmptyState onPick={send} />
        ) : (
          <ol role="log" aria-live="polite" aria-busy={status !== "idle"} className="space-y-4 p-4">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} isStreaming={status === "streaming" && message.id === lastId} />
            ))}
            {status === "thinking" && <ThinkingDots />}
          </ol>
        )}
      </div>

      <Composer inputRef={inputRef} busy={status !== "idle"} onSend={send} />
    </div>
  )
}
