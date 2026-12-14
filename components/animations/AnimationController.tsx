"use client"

import { useEffect } from "react"
import { registerGsap } from "@/lib/gsap"

export default function AnimationController() {
  useEffect(() => {
    const { ScrollTrigger } = registerGsap()
    const elements = document.querySelectorAll(
      "[data-anim], [data-anim-container]"
    )
    const reveal = (el: Element) => el.classList.add("is-animated")
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          reveal(target)
          target.querySelectorAll("[data-anim]").forEach(reveal)
          observer.unobserve(target)
        }
      },
      { rootMargin: "100px 0px" }
    )
    elements.forEach((el) => observer.observe(el))
    // Refresh after the portfolio and local font have set the final scroll distances.
    let mounted = true
    document.fonts.ready.then(() => {
      if (mounted) ScrollTrigger.refresh()
    })
    return () => {
      mounted = false
      observer.disconnect()
    }
  }, [])
  return null
}
