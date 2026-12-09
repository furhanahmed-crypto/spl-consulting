import { cn } from "@/lib/utils"

type HorizonProps = { className?: string }

/**
 * A planet-sized arc with a thin lit rim. Used in the hero (dawn) and the
 * ending (full rise). Position it with `className`; motion targets the
 * `data-horizon` and `data-horizon-glow` hooks.
 */
export function Horizon({ className }: HorizonProps) {
  return (
    <div
      aria-hidden
      data-horizon
      className={cn(
        "pointer-events-none absolute left-1/2 aspect-square w-[max(1100px,170vw)] -translate-x-1/2",
        className,
      )}
    >
      <div
        data-horizon-glow
        className="absolute inset-0 rounded-full shadow-[0_-24px_120px_-40px_color-mix(in_oklch,var(--foreground)_40%,transparent)]"
      />
      <div className="absolute inset-0 rounded-full border-t border-foreground/40 bg-background" />
      <div className="absolute inset-x-[30%] top-0 h-px bg-gradient-to-r from-transparent via-foreground/80 to-transparent" />
    </div>
  )
}
