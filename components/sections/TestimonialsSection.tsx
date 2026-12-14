"use client"

import Image from "next/image"

import { useState, useEffect, useRef, useCallback } from "react"
import MaskedText from "@/components/animations/MaskedText"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

interface Testimonial {
  project: string
  image: string
  quote: string
  author: string
  role: string
}

const testimonials: Testimonial[] = [
  {
    project: "Gallige Show",
    image: "/assets/img/projects/portraits/1.webp",
    quote:
      "“Partnering with Plinth® was an exercise in clarity. Distinct concepts, flawless execution, and a completely seamless process. The final outcome speaks entirely for itself.”",
    author: "Alexander Voss",
    role: "Aureline Studio, Founder",
  },
  {
    project: "Zinut Lekler",
    image: "/assets/img/projects/portraits/2.webp",
    quote:
      "“Plinth® transformed a complex vision into something remarkably simple. Every detail felt intentional, communication was effortless, and the result exceeded every expectation.”",
    author: "Matteo Keller",
    role: "Forma Labs, CEO",
  },
  {
    project: "Simplific",
    image: "/assets/img/projects/portraits/3.webp",
    quote:
      "“Working with Plinth® felt more like collaborating with a strategic partner than hiring an agency. Thoughtful direction, refined design, and exceptional attention to every stage of the process.”",
    author: "Clara Moreau",
    role: "NOVA Systems, Creative Director",
  },
]

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  const sectionRef = useRef<HTMLElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const activeIndexRef = useRef(0)
  const isTransitioningRef = useRef(false)
  const [visible, setVisible] = useState(false)
  const activeTween = useRef<gsap.core.Timeline | null>(null)

  const duration = 7000 // 7 seconds per testimonial
  const radius = 42
  const circumference = 2 * Math.PI * radius // 263.89

  // Upward scroll transition from current item to next item
  const transitionTo = useCallback((nextIndex: number) => {
    const curr = activeIndexRef.current
    if (nextIndex === curr || isTransitioningRef.current) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActiveIndex(nextIndex)
      activeIndexRef.current = nextIndex
      return
    }
    isTransitioningRef.current = true

    const currEl = itemRefs.current[curr]
    const nextEl = itemRefs.current[nextIndex]
    if (!currEl || !nextEl) {
      activeIndexRef.current = nextIndex
      setActiveIndex(nextIndex)
      isTransitioningRef.current = false
      return
    }

    const currWords = currEl.querySelectorAll("[data-mask]")
    const currAuthor = currEl.querySelector("[data-author]")
    const nextWords = nextEl.querySelectorAll("[data-mask]")
    const nextAuthor = nextEl.querySelector("[data-author]")

    // Prepare next item
    gsap.set(nextEl, { visibility: "visible", opacity: 1 })
    gsap.set(nextWords, { y: "100%" })
    gsap.set(nextAuthor, { y: "24px", opacity: 0 })

    const tl = (activeTween.current = gsap.timeline({
      onComplete: () => {
        gsap.set(currEl, { visibility: "hidden" })
        activeIndexRef.current = nextIndex
        setActiveIndex(nextIndex)
        setProgress(0)
        isTransitioningRef.current = false
      },
    }))

    // 1. Current text slides UP and exits
    tl.to(currWords, {
      y: "-100%",
      duration: 0.45,
      stagger: 0.015,
      ease: "power3.in",
    })
      .to(
        currAuthor,
        {
          y: "-24px",
          opacity: 0,
          duration: 0.35,
          ease: "power3.in",
        },
        "<+=0.1"
      )
      // 2. Next text slides UP into view from below
      .fromTo(
        nextWords,
        { y: "100%" },
        {
          y: "0%",
          duration: 0.8,
          stagger: 0.02,
          ease: "power3.out",
        },
        "<+=0.15"
      )
      .fromTo(
        nextAuthor,
        { y: "24px", opacity: 0 },
        {
          y: "0px",
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
        },
        "<+=0.2"
      )
  }, [])

  // Initial scroll entrance trigger
  useEffect(() => {
    if (typeof window === "undefined") return
    gsap.registerPlugin(ScrollTrigger)

    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      // Set initial states: item 0 visible below, items 1 & 2 hidden
      itemRefs.current.forEach((el, idx) => {
        if (!el) return
        if (idx === 0) {
          gsap.set(el, { visibility: "visible" })
          const words = el.querySelectorAll("[data-mask]")
          const author = el.querySelector("[data-author]")
          gsap.set(words, { y: "100%" })
          gsap.set(author, { y: "24px", opacity: 0 })
        } else {
          gsap.set(el, { visibility: "hidden" })
        }
      })

      ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        once: true,
        onEnter: () => {
          setVisible(true)
          const firstEl = itemRefs.current[0]
          if (firstEl) {
            const words = firstEl.querySelectorAll("[data-mask]")
            const author = firstEl.querySelector("[data-author]")
            gsap.to(words, {
              y: "0%",
              duration: 0.9,
              stagger: 0.02,
              ease: "power3.out",
              delay: 0.2,
            })
            gsap.to(author, {
              y: "0px",
              opacity: 1,
              duration: 0.6,
              delay: 0.45,
              ease: "power3.out",
            })
          }
        },
      })
    }, section)
    return () => {
      ctx.revert()
      activeTween.current?.kill()
    }
  }, [])

  // Auto-switch timer loop (repeats endlessly 0 -> 1 -> 2 -> 0 -> 1 -> 2...)
  useEffect(() => {
    if (
      !visible ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return
    const start = Date.now()

    const interval = setInterval(() => {
      const elapsed = Date.now() - start
      const p = Math.min(100, (elapsed / duration) * 100)
      setProgress(p)

      if (elapsed >= duration) {
        clearInterval(interval)
        const next = (activeIndexRef.current + 1) % testimonials.length
        transitionTo(next)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [activeIndex, transitionTo, visible])

  const strokeOffset = circumference - (progress / 100) * circumference

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="pt-section-md pb-section-lg"
    >
      <div className="container">
        <div data-module="circle-testimonials" data-circle-testimonials>
          <div className="grid-main mt-8 justify-items-center xl:mt-0">
            <div
              data-anim-container
              className="col-span-full w-full xl:col-[3/span_8]"
            >
              {/* Pagination Row: 3 Project Cards with Circular Progress */}
              <div
                data-anim="slide-up delay-1"
                className="mb-10 flex justify-center gap-1 sm:gap-2 md:mb-16"
              >
                {testimonials.map((t, idx) => {
                  const isActive = activeIndex === idx
                  return (
                    <button
                      type="button"
                      aria-pressed={isActive}
                      key={t.project}
                      onClick={() => transitionTo(idx)}
                      className={`w-20 cursor-pointer transition-opacity duration-300 md:w-25 lg:w-30 ${
                        isActive ? "opacity-100" : "opacity-40 hover:opacity-75"
                      }`}
                      data-pagination-item
                      data-cursor
                    >
                      {/* Circular Progress Ring */}
                      <div
                        className="relative mx-auto mb-4 size-5"
                        data-progress
                      >
                        <svg
                          className="size-full -rotate-90"
                          viewBox="0 0 100 100"
                          aria-hidden="true"
                        >
                          <circle
                            className="stroke-surface-3/20"
                            cx="50"
                            cy="50"
                            r={radius}
                            fill="none"
                            strokeWidth="8"
                          />
                          {isActive && (
                            <circle
                              className="stroke-surface-3"
                              cx="50"
                              cy="50"
                              r={radius}
                              fill="none"
                              strokeWidth="8"
                              strokeDasharray={circumference}
                              strokeDashoffset={strokeOffset}
                              strokeLinecap="round"
                              style={{
                                transition: "stroke-dashoffset 50ms linear",
                              }}
                            />
                          )}
                        </svg>
                        <div className="absolute inset-0 m-auto size-1.5 rounded-full bg-surface-3"></div>
                      </div>

                      {/* Portrait Thumbnail */}
                      <div className="aspect-3/4 w-full overflow-clip rounded-16 shadow-md md:rounded-24">
                        <Image
                          width={900}
                          height={1400}
                          sizes="120px"
                          src={t.image}
                          alt={t.project}
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      </div>

                      {/* Project Title */}
                      <div className="mt-3 px-2 text-center text-14 leading-120 font-medium">
                        {t.project}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* All 3 Testimonials Stacked: Seamless Upward Scroll Transitions */}
              <div
                data-anim="slide-up delay-2"
                className="relative z-0 mt-10 min-h-[220px] md:mt-12 md:min-h-[280px] lg:mt-20"
              >
                <div className="relative grid *:col-1 *:row-1">
                  {testimonials.map((t, idx) => (
                    <div
                      key={t.project}
                      ref={(el) => {
                        itemRefs.current[idx] = el
                      }}
                      className="col-start-1 row-start-1 w-full text-center"
                      aria-hidden={idx !== activeIndex}
                      data-item
                    >
                      {/* Masked Line-by-Line Quote Container */}
                      <div
                        className="mx-auto max-w-[25ch] text-28 leading-110 font-semibold -tracking-3 select-none md:text-40 lg:text-60"
                        data-text
                      >
                        <MaskedText by="word">{t.quote}</MaskedText>
                      </div>

                      {/* Author & Role */}
                      <div
                        className="mt-8 select-none md:mt-10 xl:mt-20"
                        data-author
                      >
                        <h4 className="text-16 leading-100 font-medium tracking-0 md:text-20">
                          {t.author}
                        </h4>
                        <div className="mt-2 text-12 leading-100 font-medium tracking-2 text-content-1 uppercase md:text-14 lg:mt-3">
                          {t.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
