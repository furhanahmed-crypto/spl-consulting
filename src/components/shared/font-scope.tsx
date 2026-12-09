"use client"

import { type ReactNode, useEffect } from "react"

type FontScopeProps = { variableClass: string; children: ReactNode }

/**
 * Applies a sample's font variable to its page, and to <body> while mounted so
 * portalled UI (menu sheet, assistant popover) uses the same heading face.
 */
export function FontScope({ variableClass, children }: FontScopeProps) {
  useEffect(() => {
    const classes = variableClass.split(" ").filter(Boolean)
    document.body.classList.add(...classes)
    return () => document.body.classList.remove(...classes)
  }, [variableClass])

  return <div className={variableClass}>{children}</div>
}
