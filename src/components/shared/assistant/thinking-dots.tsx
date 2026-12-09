import { AssistantAvatar } from "./assistant-avatar"

const DOTS = [0, 150, 300] as const

/** Three bouncing dots shown before a reply starts streaming. */
export function ThinkingDots() {
  return (
    <li className="flex gap-2.5 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300">
      <AssistantAvatar className="mt-0.5" />
      <span role="status" className="flex items-center gap-1 rounded-2xl rounded-tl-md bg-foreground/[0.06] px-3.5 py-3">
        <span className="sr-only">Assistant is typing</span>
        {DOTS.map((delay) => (
          <span key={delay} aria-hidden className="size-1.5 rounded-full bg-muted-foreground motion-safe:animate-bounce" style={{ animationDelay: `${delay}ms` }} />
        ))}
      </span>
    </li>
  )
}
