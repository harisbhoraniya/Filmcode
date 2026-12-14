"use client"
import { useEffect, useRef, type ReactNode } from "react"
import { registerGsap } from "@/lib/gsap"

/** GSAP ScrollTrigger reveal (rise + fade). Timing is an estimate: no animation reference captured yet. */
export default function Reveal({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return
    const { gsap } = registerGsap()
    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      })
    })
    return () => ctx.revert()
  }, [])
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
