import Image from "next/image"
import { Plus } from "lucide-react"

import { CLIENTS, STATS } from "@/constants/brandContent"
import { cn } from "@/lib/utils"

const AVATAR_CLIENTS = CLIENTS.slice(0, 3)
const [experts, customers, certifications] = STATS

/** Social proof chip: client logo stack, customer count and credentials (real figures only). */
export function TrustedBadge({ className }: { className?: string }) {
  return (
    <div className={cn("s1-glass inline-flex max-w-full items-center gap-4 rounded-2xl py-3 pr-5 pl-3", className)}>
      <div className="flex shrink-0 -space-x-3">
        {AVATAR_CLIENTS.map((client) => (
          <span key={client.name} className="grid size-11 place-items-center overflow-hidden rounded-full bg-white ring-2 ring-background">
            <Image src={client.logo} alt={client.name} width={88} height={40} className="h-auto w-[120%] max-w-none object-contain" />
          </span>
        ))}
        <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-primary to-brand-red text-primary-foreground ring-2 ring-background">
          <Plus className="size-4" aria-hidden />
        </span>
      </div>
      <div className="min-w-0 space-y-1">
        <p className="text-sm text-foreground">
          Trusted by <span className="font-heading text-base text-primary">{customers.value}+</span> customers globally
        </p>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.6rem] tracking-[0.2em] text-muted-foreground uppercase">
          <span className="whitespace-nowrap">{experts.value}+ Oracle experts</span>
          <span aria-hidden className="size-1 rounded-full bg-brand-red" />
          <span className="whitespace-nowrap">{certifications.value}+ certifications</span>
        </p>
      </div>
    </div>
  )
}
