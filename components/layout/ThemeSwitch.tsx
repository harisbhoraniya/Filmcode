"use client"
import { useTheme } from "next-themes"
import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

export default function ThemeSwitch({ studio = false }: { studio?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme()
  const dark = useSyncExternalStore(
    subscribe,
    () => resolvedTheme === "dark",
    () => false
  )
  return (
    <label
      className={
        studio ? "switch dark cursor-pointer" : "switch -md cursor-pointer"
      }
      data-cursor
    >
      <span className="relative inline-flex items-center">
        <input
          type="checkbox"
          className="sr-only"
          aria-label="Dark mode"
          checked={dark}
          onChange={(e) => setTheme(e.target.checked ? "dark" : "light")}
        />
        <span className="switch__item" />
      </span>
    </label>
  )
}
