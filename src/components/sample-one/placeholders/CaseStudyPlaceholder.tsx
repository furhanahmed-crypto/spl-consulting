import { MediaPlaceholder } from "@/components/shared/MediaPlaceholder"

type CaseStudyPlaceholderProps = { sector: string; className?: string }

/** Image slot for a case-study card, labelled with the client's sector. */
export function CaseStudyPlaceholder({ sector, className }: CaseStudyPlaceholderProps) {
  return (
    <MediaPlaceholder label="Case study image" hint={`${sector} · client context`} className={className} />
  )
}
