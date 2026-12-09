import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ROUTES } from "@/constants/routes"

type Sample = {
  number: string
  title: string
  description: string
  href?: string
  preview?: string
}

const samples: readonly Sample[] = [
  {
    number: "01",
    title: "Sample One",
    description: "Cinematic and dark-first: night-sky horizon, glass, a pinned services reel and a horizon-rise finale.",
    href: ROUTES.sampleOne,
    preview: "/samples/sample-one-preview.png",
  },
  {
    number: "02",
    title: "Sample Two",
    description: "Editorial and magazine-like: giant type, curtain reveals, cursor previews, a bold orange close.",
    href: ROUTES.sampleTwo,
    preview: "/samples/sample-two-preview.png",
  },
  {
    number: "03",
    title: "Sample Three",
    description: "Systems blueprint: integration beams, scroll-spy nav, auto-playing tabs, PROPEL scrollytelling.",
    href: ROUTES.sampleThree,
    preview: "/samples/sample-three-preview.png",
  },
]

function SampleCard({ sample }: { sample: Sample }) {
  return (
    <Card className="h-full overflow-hidden pt-0 transition-colors group-hover:bg-accent/40">
      <div className="relative aspect-[16/10] border-b bg-muted">
        {sample.preview ? (
          <Image
            src={sample.preview}
            alt={`${sample.title} homepage preview`}
            fill
            sizes="(min-width: 1024px) 20rem, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <p className="grid h-full place-items-center text-xs tracking-widest text-muted-foreground uppercase">
            In progress
          </p>
        )}
      </div>
      <CardHeader>
        <p className="flex items-center justify-between text-xs tracking-widest text-muted-foreground uppercase">
          {sample.number}
          {sample.href && <ArrowUpRight className="size-4 text-primary" />}
        </p>
        <CardTitle className="font-heading text-xl">{sample.title}</CardTitle>
        <CardDescription>{sample.description}</CardDescription>
      </CardHeader>
    </Card>
  )
}

export default function Home() {
  return (
    <>
      <header className="flex items-center justify-end px-6 py-4">
        <ThemeToggle />
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 pb-16 pt-8">
        <div className="mb-12 max-w-xl space-y-3">
          <p className="text-sm text-muted-foreground">SPL Consulting</p>
          <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
            Homepage samples
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            Three directions for the SPL homepage. Open one to explore it.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {samples.map((sample) => (
            <li key={sample.number}>
              {sample.href ? (
                <Link href={sample.href} className="group block h-full rounded-xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                  <SampleCard sample={sample} />
                </Link>
              ) : (
                <SampleCard sample={sample} />
              )}
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}
