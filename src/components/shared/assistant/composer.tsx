"use client"

import { ArrowUp } from "lucide-react"
import { type FormEvent, type KeyboardEvent, type RefObject, useState } from "react"

import { ASSISTANT } from "@/constants/assistant"

type ComposerProps = {
  inputRef: RefObject<HTMLTextAreaElement | null>
  busy: boolean
  onSend: (text: string) => void
}

/** Message box: Enter sends, Shift+Enter adds a line. Locked while a reply streams. */
export function Composer({ inputRef, busy, onSend }: ComposerProps) {
  const [value, setValue] = useState("")
  const canSend = value.trim().length > 0 && !busy

  const submit = (event?: FormEvent) => {
    event?.preventDefault()
    if (!canSend) return
    onSend(value)
    setValue("")
  }

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) submit(event)
  }

  return (
    <form onSubmit={submit} className="border-t border-border/70 p-3">
      <div className="flex items-end gap-2 rounded-xl border border-border/70 bg-background px-3 py-2 transition-colors focus-within:border-primary/50">
        <label htmlFor="assistant-input" className="sr-only">Message {ASSISTANT.name}</label>
        <textarea
          id="assistant-input"
          ref={inputRef}
          rows={1}
          value={value}
          maxLength={ASSISTANT.maxInputLength}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={ASSISTANT.placeholder}
          className="max-h-28 min-h-6 flex-1 resize-none bg-transparent py-1 text-sm outline-none [field-sizing:content] placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground transition-all hover:bg-primary/90 disabled:bg-foreground/10 disabled:text-muted-foreground"
        >
          <ArrowUp className="size-4" />
        </button>
      </div>
      <p className="mt-2 text-center text-[0.65rem] text-muted-foreground">UI preview · replies are samples</p>
    </form>
  )
}
