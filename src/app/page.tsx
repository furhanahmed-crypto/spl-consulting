import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const samples = [
  {
    number: "01",
    title: "Sample One",
    description: "First homepage exploration. Coming soon.",
  },
  {
    number: "02",
    title: "Sample Two",
    description: "Second homepage exploration. Coming soon.",
  },
  {
    number: "03",
    title: "Sample Three",
    description: "Third homepage exploration. Coming soon.",
  },
] as const

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 pb-16 pt-8">
      <div className="mb-12 max-w-xl space-y-3">
        <p className="text-sm text-muted-foreground">SPL Consulting</p>
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
          Homepage samples
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Three directions for the landing page. Pick one to explore once routes
          are ready.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {samples.map((sample) => (
          <Card
            key={sample.number}
            className="transition-colors hover:bg-accent/40"
          >
            <CardHeader>
              <p className="text-xs tracking-widest text-muted-foreground uppercase">
                {sample.number}
              </p>
              <CardTitle className="font-heading text-xl">
                {sample.title}
              </CardTitle>
              <CardDescription>{sample.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </main>
  )
}
