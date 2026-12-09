"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { ASSISTANT } from "@/constants/assistant"
import { prefersReducedMotion } from "@/lib/motion"

export type ChatRole = "user" | "assistant"

export type ChatMessage = {
  id: number
  role: ChatRole
  text: string
}

export type ChatStatus = "idle" | "thinking" | "streaming"

/**
 * Local, UI-only chat. Every question gets ASSISTANT.sampleReply, streamed
 * letter by letter after a short "thinking" pause. No network calls.
 */
export function useAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [status, setStatus] = useState<ChatStatus>("idle")
  const nextId = useRef(0)
  const timers = useRef<number[]>([])

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    timers.current = []
  }

  useEffect(() => clearTimers, [])

  const streamReply = useCallback(() => {
    const id = nextId.current++
    const reply = ASSISTANT.sampleReply
    const instant = prefersReducedMotion()
    setMessages((current) => [...current, { id, role: "assistant", text: instant ? reply : "" }])
    if (instant) {
      setStatus("idle")
      return
    }

    setStatus("streaming")
    Array.from(reply).forEach((_, index) => {
      const timer = window.setTimeout(() => {
        const text = reply.slice(0, index + 1)
        setMessages((current) => current.map((message) => (message.id === id ? { ...message, text } : message)))
        if (index === reply.length - 1) setStatus("idle")
      }, index * ASSISTANT.charMs)
      timers.current.push(timer)
    })
  }, [])

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim().slice(0, ASSISTANT.maxInputLength)
      if (!text || status !== "idle") return

      setMessages((current) => [...current, { id: nextId.current++, role: "user", text }])
      setStatus("thinking")
      timers.current.push(window.setTimeout(streamReply, ASSISTANT.thinkingMs))
    },
    [status, streamReply],
  )

  const reset = useCallback(() => {
    clearTimers()
    setMessages([])
    setStatus("idle")
  }, [])

  return { messages, status, send, reset }
}
