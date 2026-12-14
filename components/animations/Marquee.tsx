"use client"

import { useEffect, useRef } from "react"
import { useLenis } from "lenis/react"
import gsap from "gsap"

type Props = {
  children: React.ReactNode
  speed: number
  direction: "left" | "right"
  repeatCount?: number
}

export default function Marquee({
  children,
  speed,
  direction,
  repeatCount = 6,
}: Props) {
  const lineRef = useRef<HTMLDivElement>(null)
  const lenis = useLenis()
  useEffect(() => {
    const line = lineRef.current
    const unit = line?.firstElementChild
    if (
      !line ||
      !unit ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return
    let width = unit.getBoundingClientRect().width
    const observer = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
    })
    observer.observe(unit)
    let offset = 0,
      impulse = 0,
      target = 0
    const setX = gsap.quickSetter(line, "x", "px")
    const unsubscribe = lenis?.on("scroll", ({ velocity }) => {
      target = Math.min(2200, Math.abs(velocity) * 35)
    })
    const ticker = (_: number, delta: number) => {
      if (!width) return
      const dt = delta / 1000
      impulse += (target - impulse) * (1 - Math.pow(0.8, dt * 60))
      target *= Math.pow(0.03, dt)
      offset =
        (offset + (direction === "left" ? 1 : -1) * (speed + impulse) * dt) %
        width
      setX(-((offset + width) % width))
    }
    gsap.ticker.add(ticker)
    return () => {
      observer.disconnect()
      unsubscribe?.()
      gsap.ticker.remove(ticker)
    }
  }, [direction, speed, lenis])
  return (
    <div
      className="pointer-events-none overflow-clip select-none"
      data-marquee
      aria-hidden
    >
      <div
        ref={lineRef}
        className="flex w-max items-center will-change-transform"
        data-marquee-line
      >
        {Array.from({ length: repeatCount }, (_, i) => (
          <div key={i} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </div>
    </div>
  )
}
