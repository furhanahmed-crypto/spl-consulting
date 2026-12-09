import { cn } from "@/lib/utils"

type ParallaxBackdropProps = {
  /** Oversized faded word that drifts behind the section. */
  watermark?: string
  className?: string
}

/** Reusable section background: top light, grid and a drifting watermark word. */
export function ParallaxBackdrop({ watermark, className }: ParallaxBackdropProps) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <div className="s1-top-light absolute inset-x-0 top-0 h-2/3 opacity-70" />
      <div className="s1-grid absolute inset-0" />
      {watermark && (
        <p
          data-speed="1"
          className="s1-watermark absolute inset-x-0 top-[8%] text-center font-heading text-[18vw] leading-none whitespace-nowrap select-none"
        >
          {watermark}
        </p>
      )}
    </div>
  )
}
