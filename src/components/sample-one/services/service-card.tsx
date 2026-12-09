import { ArrowUpRight } from "lucide-react"

import { MediaImage } from "@/components/shared/MediaImage"
import type { Photo } from "@/constants/photos"

type ServiceCardProps = {
  index: number
  total: number
  title: string
  summary: string
  photo: Photo
}

const pad = (value: number) => String(value).padStart(2, "0")

/** Tall card: photo on top, quiet caption below. */
export function ServiceCard({ index, total, title, summary, photo }: ServiceCardProps) {
  return (
    <li className="group flex h-[30rem] w-[80vw] shrink-0 snap-start flex-col rounded-[1.5rem] border border-border/70 bg-card/60 p-3 transition-colors hover:border-foreground/20 sm:w-[22rem] lg:h-[min(30rem,52svh)]">
      <MediaImage photo={photo} speed={0.2} sizes="(min-width: 640px) 22rem, 80vw" className="min-h-0 flex-1 rounded-[1.1rem]" />
      <div className="space-y-3 px-3 pt-5 pb-3">
        <div className="flex items-center justify-between font-mono text-[0.65rem] tracking-[0.25em] text-primary">
          <span>
            {pad(index + 1)} / {pad(total)}
          </span>
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <h3 className="text-2xl leading-tight">{title}</h3>
        <p className="relative pl-4 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-gradient-to-b before:from-primary before:to-brand-red text-sm leading-relaxed text-muted-foreground">{summary}</p>
      </div>
    </li>
  )
}
