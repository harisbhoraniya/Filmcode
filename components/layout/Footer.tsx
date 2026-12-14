"use client"

import { useEffect, useRef } from "react"
import StudioFooter from "./StudioFooter"
import MaskedText from "@/components/animations/MaskedText"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function Footer() {
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const title = titleRef.current
    if (!title || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return

    const chars = title.querySelectorAll("[data-mask]")

    const reveal = gsap.fromTo(
      chars,
      { y: "100%" },
      {
        y: "0%",
        duration: 2,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: title,
          start: "top 80%",
        },
      }
    )
    return () => {
      reveal.scrollTrigger?.kill()
      reveal.kill()
    }
  }, [])

  return (
    <StudioFooter>
      <div ref={titleRef}>
        <MaskedText>Pyramid</MaskedText>
      </div>
    </StudioFooter>
  )
}
