import { ArrowUpRight } from "lucide-react"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type CtaLinkProps = {
  href: string
  children: ReactNode
  variant?: "solid" | "quiet"
  size?: "md" | "sm"
  className?: string
}

/** Dark hairline button with a small brand-coloured icon tile, or a quiet text link. */
export function CtaLink({ href, children, variant = "solid", size = "md", className }: CtaLinkProps) {
  if (variant === "quiet") {
    return (
      <a
        href={href}
        className={cn(
          "group inline-flex h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
          className,
        )}
      >
        {children}
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    )
  }

  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 rounded-xl border border-foreground/15 bg-foreground/[0.03] pr-5 pl-1.5 text-sm text-foreground backdrop-blur transition-colors hover:border-foreground/30 hover:bg-foreground/[0.07] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
        size === "md" ? "h-12" : "h-10",
        className,
      )}
    >
      <span className={cn("grid place-items-center rounded-lg bg-primary text-primary-foreground", size === "md" ? "size-9" : "size-7")}>
        <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
      </span>
      {children}
    </a>
  )
}
