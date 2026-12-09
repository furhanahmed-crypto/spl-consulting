import type { LucideIcon } from "lucide-react"
import type { RefObject } from "react"

import { MediaPlaceholder } from "@/components/shared/MediaPlaceholder"
import { cn } from "@/lib/utils"

type CursorPreviewProps = {
  previewRef: RefObject<HTMLDivElement | null>
  title: string
  icon: LucideIcon
  visible: boolean
}

/** Floating image slot that trails the pointer over the services index (desktop only). */
export function CursorPreview({ previewRef, title, icon, visible }: CursorPreviewProps) {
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
        <MediaPlaceholder key={title} label="Service image" hint={title} icon={icon} bordered={false} className="aspect-[4/3]" />
      </div>
    </div>
  )
}
