import { ImageIcon, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type MediaPlaceholderProps = {
  /** What the final image should be, e.g. "Service image". */
  label: string
  /** Short art-direction hint shown under the label. */
  hint?: string
  icon?: LucideIcon
  /** Parallax depth for the inner layer (read by useSectionMotion). */
  speed?: number
  /** Hairline frame. Turn off when the slot is a background behind other content. */
  bordered?: boolean
  /** "corner" keeps the label small and out of the way when content sits on top. */
  labelPosition?: "center" | "corner" | "none"
  className?: string
  children?: ReactNode
}

const CROP_MARKS = [
  "top-3 left-3 border-t border-l",
  "top-3 right-3 border-t border-r",
  "bottom-3 left-3 border-b border-l",
  "bottom-3 right-3 border-b border-r",
] as const

/**
 * Stand-in for a photo until final imagery is supplied. The inner layer is
 * oversized so it can drift for parallax without showing its edges.
 */
export function MediaPlaceholder({
  label,
  hint,
  icon: Icon = ImageIcon,
  speed,
  labelPosition = "center",
  bordered = true,
  className,
  children,
}: MediaPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label}${hint ? `, ${hint}` : ""}`}
      className={cn("relative isolate overflow-hidden bg-card", bordered && "border border-border", className)}
    >
      <div data-speed={speed} aria-hidden className="absolute -inset-[15%] -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_30%_10%,color-mix(in_oklch,var(--foreground)_9%,transparent),transparent_65%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(color-mix(in_oklch,var(--foreground)_5%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklch,var(--foreground)_5%,transparent)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_40%_30%,black_10%,transparent_75%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,color-mix(in_oklch,var(--foreground)_5%,transparent)_50%,transparent_60%)]" />
      </div>

      {labelPosition !== "none" && CROP_MARKS.map((position) => (
        <span key={position} aria-hidden className={cn("absolute size-3 border-foreground/25", position)} />
      ))}

      {labelPosition === "none" ? null : labelPosition === "corner" ? (
        <p aria-hidden className="absolute top-4 right-5 flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.25em] text-muted-foreground/80 uppercase">
          <Icon className="size-3" strokeWidth={1.5} />
          {label}
        </p>
      ) : (
      <div aria-hidden className="absolute inset-0 grid place-items-center p-6 text-center">
        <div className="flex flex-col items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full border border-foreground/15 text-muted-foreground">
            <Icon className="size-4" strokeWidth={1.5} />
          </span>
          <p className="font-mono text-[0.65rem] tracking-[0.3em] text-muted-foreground uppercase">{label}</p>
          {hint && <p className="max-w-[16rem] text-xs text-muted-foreground/70">{hint}</p>}
        </div>
      </div>
      )}
      {children}
    </div>
  )
}
