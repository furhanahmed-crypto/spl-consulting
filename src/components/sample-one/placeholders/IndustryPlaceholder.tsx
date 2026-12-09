import { MediaPlaceholder } from "@/components/shared/MediaPlaceholder"

type IndustryPlaceholderProps = { industry: string; className?: string }

/** Full-bleed background image slot for an industry card, faded toward the caption. */
export function IndustryPlaceholder({ industry, className }: IndustryPlaceholderProps) {
  return (
    <MediaPlaceholder
      label="Industry image"
      hint={industry}
      labelPosition="corner"
      bordered={false}
      speed={0.25}
      className={className}
    >
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
    </MediaPlaceholder>
  )
}
