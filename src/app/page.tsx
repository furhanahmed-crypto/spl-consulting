import { SampleCard } from "@/components/hub/sample-card"
import { ThemeToggle } from "@/components/theme-toggle"
import { SAMPLES } from "@/constants/samples"
import { THEME_MODES } from "@/lib/themeMode"
import { BRAND } from "../../brand_manifest"

/** Dark row first (the default theme), then light. */
const ROW_ORDER = [...THEME_MODES].reverse()

export default function Home() {
  return (
    <>
      <header className="flex items-center justify-end px-6 py-3">
        <ThemeToggle />
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{BRAND.name}</p>
            <h1 className="font-heading text-4xl tracking-tight sm:text-5xl">Homepage samples</h1>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Three directions, each in dark and light. Every card opens its sample in that mode, so the link can be shared as is.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROW_ORDER.flatMap((mode) =>
            SAMPLES.map((sample) => (
              <li key={`${sample.slug}-${mode}`}>
                <SampleCard sample={sample} mode={mode} priority={mode === "dark"} />
              </li>
            )),
          )}
        </ul>
      </main>
    </>
  )
}
