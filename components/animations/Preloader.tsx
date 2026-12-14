"use client"

import { useEffect, useRef } from "react"
import MaskedText from "@/components/animations/MaskedText"
import gsap from "gsap"

interface PreloaderProps {
  onComplete?: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const progress = progressRef.current
    const media = mediaRef.current
    const title = titleRef.current
    if (!root || !progress || !media || !title) return

    const finish = () => {
      if (root.style.display === "none") return
      root.style.display = "none"
      root.querySelector("video")?.pause()
      onComplete?.()
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish()
      return
    }
    const chars = title.querySelectorAll("[data-mask]")

    const tl = gsap.timeline({
      onComplete: finish,
    })

    tl.fromTo(
      progress,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.0,
        ease: "power1.out",
        onStart: () => {
          title.classList.remove("opacity-0")
        },
      }
    )
      .fromTo(
        chars,
        { y: "100%" },
        {
          y: "0%",
          stagger: 0.05,
          duration: 0.8,
          ease: "expo.out",
        },
        "<"
      )
      .fromTo(
        media,
        { opacity: 0 },
        {
          opacity: 0.8,
          duration: 1.0,
          ease: "sine.out",
          onStart: () => {
            media.classList.remove("opacity-0")
          },
        },
        "<+=0.3"
      )
      .to(
        progress,
        {
          opacity: 0,
          duration: 0.3,
          ease: "expo.out",
        },
        ">-=0.2"
      )
      .to(
        chars,
        {
          y: "-100%",
          stagger: 0.02,
          duration: 0.5,
          ease: "expo.in",
        },
        "<"
      )
      .to(
        root,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.9,
          ease: "expo.inOut",
        },
        ">-=0.2"
      )

    const timer = setTimeout(finish, 3000)

    return () => {
      clearTimeout(timer)
      tl.kill()
    }
  }, [onComplete])

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed top-0 left-0 z-[200] size-full overflow-clip bg-dark-2"
      aria-hidden="true"
      data-preloader
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div
        ref={progressRef}
        className="h-0.5 w-full origin-left bg-white"
        data-progress
      ></div>

      <div
        ref={mediaRef}
        className="absolute inset-0 -z-1 opacity-0"
        data-media
      >
        <video
          autoPlay
          muted
          playsInline
          loop
          className="size-full object-cover blur-[8px] brightness-90"
        >
          <source src="/assets/img/videos/bg.mp4" type="video/mp4" />
        </video>
      </div>

      <div
        ref={titleRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-20 leading-100 font-semibold text-white opacity-0"
        data-title
      >
        <MaskedText>Pyramid Studio7®</MaskedText>
      </div>
    </div>
  )
}
