import { STATS } from "@/constants/brandContent"
import { MediaPlaceholder } from "./MediaPlaceholder"
import { BRAND } from "../../../../brand_manifest"

const [experts] = STATS

/** Wide hero visual slot with two glass captions that hint at the final composition. */
export function HeroPlaceholder() {
  return (
    <MediaPlaceholder
      label="Hero image"
      hint="Team or client workshop, wide 16:7, dark grade"
      speed={0.3}
      className="aspect-[4/3] rounded-[1.75rem] border border-foreground/10 sm:aspect-[16/7]"
    >
      <p className="s1-glass absolute bottom-5 left-5 rounded-xl px-4 py-3 text-sm">
        <span className="font-heading text-xl">{experts.value}+</span>
        <span className="ml-2 text-muted-foreground">{experts.label}</span>
      </p>
      <p className="s1-glass absolute top-5 right-5 hidden rounded-xl px-4 py-3 font-mono text-[0.65rem] tracking-[0.25em] text-muted-foreground uppercase sm:block">
        Since {BRAND.founded}
      </p>
    </MediaPlaceholder>
  )
}
