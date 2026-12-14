"use client"
import { useEffect } from "react"
import { useLenis } from "lenis/react"

export function useMenu(open: boolean, close: () => void) {
  const lenis = useLenis()
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, close])
  useEffect(() => {
    if (!open) return
    lenis?.stop()
    const main = document.querySelector("main")
    if (main) main.inert = true
    return () => {
      lenis?.start()
      if (main) main.inert = false
    }
  }, [open, lenis])
}
