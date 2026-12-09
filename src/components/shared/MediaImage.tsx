import Image from "next/image"
import type { ReactNode } from "react"

import type { Photo } from "@/constants/photos"
import { cn } from "@/lib/utils"

type MediaImageProps = {
  photo: Photo
  /** Parallax depth for the inner layer (read by useSectionMotion). */
  speed?: number
  /** Hairline frame. Turn off when the image is a background behind other content. */
  bordered?: boolean
  /** Optional dark tint; photos are untinted by default, use a bottom gradient under text instead. */
  scrim?: "none" | "soft" | "strong"
  /** Responsive hint for next/image; default suits half-width slots. */
  sizes?: string
  priority?: boolean
  /** CSS object-position, e.g. "center 30%". */
  position?: string
  className?: string
  children?: ReactNode
}

const SCRIMS = {
  none: "",
  soft: "bg-black/15 dark:bg-black/30",
  strong: "bg-black/35 dark:bg-black/55",
} as const

/**
 * Photo slot. The inner layer is oversized only when `speed` is set, so it can
 * drift for parallax without showing its edges.
 */
export function MediaImage({
  photo,
  speed,
  bordered = true,
  scrim = "none",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  position,
  className,
  children,
}: MediaImageProps) {
  return (
    <div className={cn("relative isolate overflow-hidden bg-card", bordered && "border border-border", className)}>
      <div data-speed={speed} className={cn("absolute -z-10", speed ? "-inset-[15%]" : "inset-0")}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectPosition: position }}
          className="object-cover"
        />
        <div aria-hidden className={cn("absolute inset-0", SCRIMS[scrim])} />
      </div>
      {children}
    </div>
  )
}
