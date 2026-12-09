import { MediaImage } from "@/components/shared/MediaImage"
import { STATS } from "@/constants/brandContent"
import { HERO_PHOTOS } from "@/constants/photos"
import { BRAND } from "../../../../brand_manifest"

const [experts] = STATS

/** Wide hero photo with two glass captions. */
export function HeroPhoto() {
  return (
    <MediaImage
      photo={HERO_PHOTOS.workshop}
      speed={0.3}
      priority
      sizes="(min-width: 1152px) 1100px, 100vw"
      position="center 40%"
      className="aspect-[4/3] rounded-[1.75rem] sm:aspect-[16/7]"
    >
      <p className="s1-glass s1-bob absolute bottom-5 left-5 rounded-xl px-4 py-3 text-sm">
        <span className="font-heading text-xl text-primary">{experts.value}+</span>
        <span className="ml-2 text-muted-foreground">{experts.label}</span>
      </p>
      <p className="s1-glass s1-bob absolute top-5 right-5 hidden rounded-xl [animation-delay:-3s] px-4 py-3 font-mono text-[0.65rem] tracking-[0.25em] text-muted-foreground uppercase sm:block">
        <span aria-hidden className="mr-2 inline-block size-1.5 rounded-full bg-brand-red align-middle" />
        Since {BRAND.founded}
      </p>
    </MediaImage>
  )
}
