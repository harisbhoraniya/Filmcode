"use client"

import { useEffect } from "react"
import { ReactLenis, useLenis } from "lenis/react"
import { registerGsap } from "@/lib/gsap"

function ScrollSync() {
  const lenis = useLenis()
  useEffect(() => {
    if (!lenis) return
    const { gsap, ScrollTrigger } = registerGsap()
    const tick = (time: number) => lenis.raf(time * 1000)
    const unsubscribe = lenis.on("scroll", () => ScrollTrigger.update())
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      unsubscribe()
      gsap.ticker.remove(tick)
    }
  }, [lenis])
  return null
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        duration: 1.2,
        touchMultiplier: 2,
        anchors: { offset: -20 },
        stopInertiaOnNavigate: true,
      }}
    >
      <ScrollSync />
      {children}
    </ReactLenis>
  )
}
