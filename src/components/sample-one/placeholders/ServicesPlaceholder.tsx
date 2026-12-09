import type { LucideIcon } from "lucide-react"

import { MediaPlaceholder } from "@/components/shared/MediaPlaceholder"

type ServicesPlaceholderProps = { title: string; icon: LucideIcon; className?: string }

/** Image slot for a service card; the icon tells reviewers which service it illustrates. */
export function ServicesPlaceholder({ title, icon, className }: ServicesPlaceholderProps) {
  return (
    <MediaPlaceholder label="Service image" hint={title} icon={icon} speed={0.2} className={className} />
  )
}
