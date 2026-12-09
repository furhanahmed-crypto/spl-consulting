import type { CSSProperties } from "react"

const STAR_COUNT = 32

/** Deterministic star field (no Math.random, so server and client match). */
const STARS = Array.from({ length: STAR_COUNT }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 53 + 7) % 70}%`,
  size: index % 5 === 0 ? 2 : 1,
  twinkle: `${3 + (index % 4)}s`,
  delay: `${(index % 7) * -0.6}s`,
}))

/** Faint twinkling dots for dark, night-sky backgrounds. */
export function Stars() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {STARS.map((star) => (
        <span
          key={`${star.left}-${star.top}`}
          className="s1-twinkle absolute rounded-full bg-foreground/50"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            "--twinkle": star.twinkle,
            animationDelay: star.delay,
          } as CSSProperties}
        />
      ))}
    </div>
  )
}
