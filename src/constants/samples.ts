import { ROUTES } from "./routes"

/** The three homepage directions shown on the hub. Previews live in /public/samples. */
export const SAMPLES = [
  {
    number: "01",
    slug: "one",
    title: "Sample One",
    tagline: "Cinematic night sky, glass and a horizon-rise finale.",
    href: ROUTES.sampleOne,
  },
  {
    number: "02",
    slug: "two",
    title: "Sample Two",
    tagline: "Editorial magazine: giant type, curtain reveals, bold orange close.",
    href: ROUTES.sampleTwo,
  },
  {
    number: "03",
    slug: "three",
    title: "Sample Three",
    tagline: "Systems blueprint: integration beams, live tabs, scrollytelling.",
    href: ROUTES.sampleThree,
  },
] as const

export type Sample = (typeof SAMPLES)[number]

export const previewSrc = (slug: Sample["slug"], mode: "light" | "dark"): string => `/samples/sample-${slug}-${mode}.png`
