import { ImageIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type LogoPlaceholderProps = {
  name: string
  /** "tile" for logo strips and grids, "avatar" for small round stacks. */
  variant?: "tile" | "avatar"
  className?: string
}

/** Stand-in for a client logo until approved artwork is supplied. */
export function LogoPlaceholder({ name, variant = "tile", className }: LogoPlaceholderProps) {
  if (variant === "avatar") {
    return (
      <span
        role="img"
        aria-label={`${name} logo placeholder`}
        className={cn("grid size-11 place-items-center rounded-full border border-border bg-card font-mono text-[0.6rem] tracking-wider text-muted-foreground uppercase ring-2 ring-background", className)}
      >
        {name.slice(0, 2)}
      </span>
    )
  }

  return (
    <span
      role="img"
      aria-label={`${name} logo placeholder`}
      className={cn("flex h-16 w-44 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase", className)}
    >
      <ImageIcon aria-hidden className="size-3.5 shrink-0 opacity-60" strokeWidth={1.5} />
      <span className="truncate">{name}</span>
    </span>
  )
}
