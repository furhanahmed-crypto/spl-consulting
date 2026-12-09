import { LogoImage } from "@/components/shared/LogoImage"

import { CLIENTS } from "@/constants/brandContent"
import { cn } from "@/lib/utils"

const LOOPED_CLIENTS = [...CLIENTS, ...CLIENTS]

/** Endless client logo strip. Pauses on hover; static wrapped row with reduced motion. */
export function LogoMarquee() {
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <ul className="s1-marquee flex w-max gap-5 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
        {LOOPED_CLIENTS.map((client, index) => {
          const isCopy = index >= CLIENTS.length
          return (
            <li key={`${client.name}-${index}`} aria-hidden={isCopy} className={cn(isCopy && "motion-reduce:hidden")}>
              <LogoImage name={client.name} src={client.logo} className="h-16 sm:h-20" />
            </li>
          )
        })}
      </ul>
    </div>
  )
}
