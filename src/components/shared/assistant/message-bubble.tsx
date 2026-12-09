import { AssistantAvatar } from "./assistant-avatar"
import type { ChatMessage } from "./use-assistant-chat"
import { cn } from "@/lib/utils"

type MessageBubbleProps = { message: ChatMessage; isStreaming: boolean }

/** One chat turn. Replies show a blinking caret while they stream in. */
export function MessageBubble({ message, isStreaming }: MessageBubbleProps) {
  const isUser = message.role === "user"

  return (
    <li
      className={cn(
        "flex gap-2.5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300",
        isUser && "justify-end",
      )}
    >
      {!isUser && <AssistantAvatar className="mt-0.5" />}
      <p
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed break-words whitespace-pre-wrap",
          isUser ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-tl-md bg-foreground/[0.06] text-foreground",
        )}
      >
        {message.text}
        {isStreaming && <span aria-hidden className="ml-0.5 inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-primary motion-safe:animate-pulse" />}
      </p>
    </li>
  )
}
