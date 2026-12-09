import Image from "next/image"

import { cn } from "@/lib/utils"

type LogoImageProps = {
  name: string
  src: string
  /** "tile" for logo strips and grids, "avatar" for small overlapping stacks. */
  variant?: "tile" | "avatar"
  className?: string
}

/** Real client logo. Artwork is a white tile, so it reads on dark and light pages. */
export function LogoImage({ name, src, variant = "tile", className }: LogoImageProps) {
  if (variant === "avatar") {
    return (
      <Image
        src={src}
        alt={`${name} logo`}
        width={227}
        height={101}
        className={cn("h-10 w-auto rounded-xl object-contain ring-2 ring-background", className)}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={`${name} logo`}
      width={227}
      height={101}
      className={cn("h-16 w-auto rounded-xl object-contain", className)}
    />
  )
}
