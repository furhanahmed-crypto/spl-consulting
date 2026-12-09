import Image from "next/image"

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
              <Image
                src={client.logo}
                alt={isCopy ? "" : client.name}
                width={227}
                height={101}
                className="h-16 w-auto rounded-xl opacity-80 transition-opacity duration-300 hover:opacity-100 sm:h-20"
              />
            </li>
          )
        })}
      </ul>
    </div>
  )
}
