import Image from "next/image"
import { ArrowUpRight, Moon, Sun } from "lucide-react"

import { previewSrc, type Sample } from "@/constants/samples"
import { type ThemeMode, withMode } from "@/lib/themeMode"

type SampleCardProps = { sample: Sample; mode: ThemeMode; priority?: boolean }

/** Hub card: preview captured in one theme, linking to the sample in that theme. */
export function SampleCard({ sample, mode, priority }: SampleCardProps) {
  const ModeIcon = mode === "dark" ? Moon : Sun

  return (
    // Plain <a>: a full load lets the pre-paint ?mode= script set the theme with no flash.
    <a
      href={withMode(sample.href, mode)}
      className="group block overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-muted">
        <Image
          src={previewSrc(sample.slug, mode)}
          alt={`${sample.title} homepage in ${mode} mode`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-background/85 px-2.5 py-1 text-xs capitalize backdrop-blur">
          <ModeIcon aria-hidden className="size-3" />
          {mode}
        </span>
      </div>
      <div className="flex items-start justify-between gap-3 p-4">
        <div className="min-w-0 space-y-1">
          <p className="flex items-baseline gap-2">
            <span className="font-mono text-xs text-muted-foreground">{sample.number}</span>
            <span className="font-heading text-lg">{sample.title}</span>
          </p>
          <p className="truncate text-sm text-muted-foreground">{sample.tagline}</p>
        </div>
        <ArrowUpRight aria-hidden className="mt-1 size-4 shrink-0 text-primary transition-transform group-hover:rotate-45" />
      </div>
    </a>
  )
}
