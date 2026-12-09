/** `?mode=light|dark` makes sample links shareable in a chosen theme. */
export const THEME_MODE_PARAM = "mode"
export const THEME_MODES = ["light", "dark"] as const
export type ThemeMode = (typeof THEME_MODES)[number]

/** next-themes' default localStorage key. */
const THEME_STORAGE_KEY = "theme"

/**
 * Runs before next-themes' own script: copies a valid `?mode=` into the stored
 * theme so the page paints in the requested mode with no flash. The query value
 * is only compared against fixed strings, never inserted into the page.
 */
export const THEME_MODE_SCRIPT = `try{var m=new URLSearchParams(location.search).get("${THEME_MODE_PARAM}");if(m==="light"||m==="dark")localStorage.setItem("${THEME_STORAGE_KEY}",m)}catch(e){}`

/** Keeps the address bar's `?mode=` in step with the current theme. */
export function syncModeParam(mode: ThemeMode): void {
  const url = new URL(window.location.href)
  url.searchParams.set(THEME_MODE_PARAM, mode)
  window.history.replaceState(window.history.state, "", url)
}

/** Appends `?mode=` to an internal path. */
export const withMode = (path: string, mode: ThemeMode): string => `${path}?${THEME_MODE_PARAM}=${mode}`
