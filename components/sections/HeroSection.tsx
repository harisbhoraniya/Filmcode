"use client"

import { services } from "@/config/home3"

import { useEffect, useRef } from "react"
import MaskedText from "@/components/animations/MaskedText"
import gsap from "gsap"

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const glareRef = useRef<HTMLDivElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const iconsRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return

    const chars = hero.querySelectorAll("[data-mask]")
    gsap.set(chars, { x: "1em" })
    const tl = gsap.timeline({ delay: 0.8 })

    tl.to(glareRef.current, {
      opacity: 1,
      y: "0px",
      duration: 1.0,
      ease: "power4.out",
    })
      .fromTo(
        infoRef.current,
        { y: "100%" },
        { y: "0%", duration: 1.0, ease: "power4.out" },
        "<+=0.2"
      )
      .fromTo(
        listRef.current,
        { y: "100%" },
        { y: "0%", duration: 1.0, ease: "power4.out" },
        "<+=0.1"
      )
      .fromTo(
        iconsRef.current,
        { y: "100%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 1.0, ease: "power4.out" },
        "<+=0.2"
      )
      .fromTo(
        textRef.current,
        { y: "100%" },
        { y: "0%", duration: 1.0, ease: "power4.out" },
        "<+=0.1"
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: "24px" },
        { opacity: 1, y: "0px", duration: 1.0, ease: "power4.out" },
        "<+=0.2"
      )
      .to(
        chars,
        {
          x: "0em",
          duration: 2,
          stagger: 0.12,
          ease: "expo.out",
        },
        0.65
      )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section ref={heroRef} className="relative z-0 overflow-hidden" data-hero-3>
      {/* Background Glare */}
      <div
        ref={glareRef}
        className="pointer-events-none absolute top-0 left-0 -z-1 -translate-x-3/12 -translate-y-1/2 opacity-0"
        data-glare="true"
      >
        <div className="size-[600px] bg-[radial-gradient(circle,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0)_65%)] md:size-[1000px] xl:size-[1940px] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0)_65%)]"></div>
      </div>

      <div className="@container flex min-h-svh flex-col px-(--header-x) pt-[calc(var(--header-height)+0.5rem)] pb-[1.5svh]">
        <div className="flex flex-1 flex-col gap-[1.5svh]">
          {/* Top metadata grid */}
          <div className="grid-main gap-0 sm:gap-y-8">
            <div className="col-span-4 overflow-hidden sm:col-span-6">
              <div
                ref={infoRef}
                className="text-10 leading-130 font-medium tracking-2 text-content-1 uppercase md:text-12"
                data-info
              >
                Mumbai, India
              </div>
            </div>

            <div className="col-span-8 overflow-hidden sm:col-span-6">
              <div
                ref={listRef}
                className="flex flex-col gap-1.5 text-14 leading-110 font-medium"
                data-list
              >
                {services.map((s) => (
                  <div key={s.n}>{s.title}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Plus / Crosshair Grid Markers */}
          <div className="my-auto overflow-clip">
            <div ref={iconsRef} className="grid-main gap-0" data-icons>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="col-span-3">
                  <div className="relative flex size-3 items-center justify-center text-content-base/40 sm:size-3">
                    <div className="w-full border-[1px] border-current"></div>
                    <div className="absolute w-full rotate-90 border-[1px] border-current"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-main gap-0">
            <div className="col-span-full overflow-hidden md:col-[7/span_6]">
              <div
                ref={textRef}
                data-text
                className="max-w-[60ch] space-y-1.5 text-[clamp(0.8125rem,2svh,1rem)] leading-[1.35] [&_p]:leading-[inherit]"
              >
                <h2 className="text-[clamp(1.125rem,3svh,1.625rem)] leading-110">
                  We Create Worlds Beyond Imagination.
                </h2>
                <p>
                  Every great story deserves a distinctive visual identity. At
                  Pyramid Studio7, we transform creative ideas into immersive
                  visual experiences through innovative production design,
                  artistic direction and thoughtful storytelling.
                </p>
                <p>
                  From films and commercials to creative visual projects, we
                  bring imagination to life through design, detail and artistic
                  excellence.
                </p>
              </div>

              <a
                href="#contact"
                ref={buttonRef}
                className="button -sm -solid -button-type-1 mt-[2svh]"
                data-button
              >
                Let&apos;s Talk
                <span className="size-1.5 rounded-full bg-current"></span>
              </a>
            </div>
          </div>
          <h1
            aria-label="PyramidStudio7®"
            className="grid grid-cols-2 text-[min(10cqw,22svh)] leading-none -tracking-4 whitespace-nowrap"
          >
            <span data-title>
              <MaskedText>Pyramid</MaskedText>
            </span>
            <span data-title>
              <MaskedText>Studio7®</MaskedText>
            </span>
          </h1>
        </div>
      </div>
    </section>
  )
}
