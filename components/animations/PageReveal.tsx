"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function PageReveal({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return

    gsap.registerPlugin(ScrollTrigger)

    const items = root.querySelectorAll<HTMLElement>("[data-reveal]")
    if (!items.length) return

    const ctx = gsap.context(() => {
      items.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
            },
          }
        )
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  )
}
