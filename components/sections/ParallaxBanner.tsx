"use client"

import Image from "next/image"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function ParallaxBanner() {
  const containerRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const container = containerRef.current
    const img = imgRef.current
    if (
      !container ||
      !img ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return

    const tween = gsap.fromTo(
      img,
      { y: "-15%" },
      {
        y: "15%",
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative aspect-2/3 w-full overflow-clip sm:aspect-1/1 md:aspect-16/10 lg:aspect-2/1"
      data-module="parallax"
      data-parallax="0.4"
    >
      <Image
        width={1600}
        height={1200}
        sizes="100vw"
        ref={imgRef}
        src="/assets/img/misc/5.webp"
        alt="Creative studio abstract banner"
        loading="lazy"
        className="size-full scale-125 object-cover"
      />
    </div>
  )
}
