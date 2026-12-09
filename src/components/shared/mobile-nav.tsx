"use client"

import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { NAV_LINKS } from "@/constants/brandContent"
import { BRAND } from "../../../brand_manifest"

/** Menu sheet for small screens. Links close the sheet before scrolling. */
export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label="Open menu">
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="border-l-border/60 bg-background/95 backdrop-blur-xl">
        <SheetHeader>
          <SheetTitle className="font-heading text-2xl">{BRAND.name}</SheetTitle>
          <SheetDescription>{BRAND.slogan}</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col px-4">
          {NAV_LINKS.map((link) => (
            <SheetClose asChild key={link.href}>
              <a
                href={link.href}
                className="border-b border-border/60 py-4 font-heading text-2xl transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
