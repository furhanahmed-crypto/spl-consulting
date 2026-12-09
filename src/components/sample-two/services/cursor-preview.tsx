import type { RefObject } from "react"

import { MediaImage } from "@/components/shared/MediaImage"
import type { Photo } from "@/constants/photos"
import { cn } from "@/lib/utils"

type CursorPreviewProps = {
  previewRef: RefObject<HTMLDivElement | null>
  photo: Photo
  visible: boolean
}

/** Floating photo that trails the pointer over the services index (desktop only). */
export function CursorPreview({ previewRef, photo, visible }: CursorPreviewProps) {
  return (
    <div
      ref={previewRef}
      aria-hidden
      className="pointer-events-none absolute top-0 left-0 z-20 hidden w-72 -translate-x-1/2 -translate-y-1/2 lg:block"
    >
      <div
        className={cn(
          "overflow-hidden rounded-2xl border border-border bg-background shadow-2xl transition-all duration-500 ease-out",
          visible ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-6 opacity-0",
        )}
      >
        <MediaImage key={photo.src} photo={photo} bordered={false} sizes="288px" className="aspect-[4/3]" />
      </div>
    </div>
  )
}
