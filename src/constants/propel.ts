/**
 * PROPEL implementation framework, from splcg.com (Dec 2026).
 * Eight phases, each with the steps SPL lists. Icons live in /images/propel.
 */
export const PROPEL_PHASES = [
  {
    title: "Pre-implementation assessment",
    steps: [
      { slug: "client-insight", title: "Client insight" },
      { slug: "holistic-analysis", title: "Holistic analysis" },
    ],
  },
  {
    title: "Strategic planning",
    steps: [
      { slug: "success-roadmap", title: "Success roadmap" },
      { slug: "detailed-planning", title: "Detailed planning" },
    ],
  },
  {
    title: "Customization and configuration",
    steps: [{ slug: "tailored-solutions", title: "Tailored solutions" }],
  },
  {
    title: "Training and change management",
    steps: [
      { slug: "user-empowerment", title: "User empowerment" },
      { slug: "organizational-adaptation", title: "Organizational adaptation" },
    ],
  },
  {
    title: "Data migration",
    steps: [
      { slug: "seamless-transfer", title: "Seamless transfer" },
      { slug: "data-migration-execution", title: "Data migration execution" },
    ],
  },
  {
    title: "Testing",
    steps: [
      { slug: "system-validation", title: "System validation" },
      { slug: "testing-and-refinement", title: "Testing and refinement" },
    ],
  },
  {
    title: "Go-live and post-implementation support",
    steps: [
      { slug: "smooth-transition", title: "Smooth transition" },
      { slug: "go-live-performance-monitoring", title: "Go-live and performance monitoring" },
    ],
  },
  {
    title: "Continuous improvement",
    steps: [
      { slug: "evaluation-optimization", title: "Evaluation and optimization" },
      { slug: "iterative-enhancement", title: "Iterative enhancement" },
    ],
  },
] as const

export const propelIcon = (slug: string): string => `/images/propel/${slug}.png`
