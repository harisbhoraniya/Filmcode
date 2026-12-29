"use client"

import Image from "next/image"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import Link from "next/link"
import { projects } from "@/config/portfolio"
import Marquee from "@/components/animations/Marquee"

// 5 Background Marquee Tracks matching reference-home-3.html
const backgroundMarquees = [
  {
    titles: [
      "5 Star Mush Decteor",
      "Alian Online",
      "Bajaj Electrical",
      "Big Bazaar",
      "Cafe Nilofar(Tea)",
    ],
    direction: "right" as const,
    speed: 40,
  },
  {
    titles: ["Daily Hunt", "Dhan", "Fevicoal", "Free Charge", "Genaral"],
    direction: "left" as const,
    speed: 80,
  },
  {
    titles: ["Jolly Rancher", "KIA", "KIA 2", "KIT KAT"],
    direction: "right" as const,
    speed: 40,
  },
  {
    titles: [
      "Kotak Mutual Fund",
      "Lux Classic Underware",
      "Maruti WagonR",
      "Nerolac Excel",
    ],
    direction: "right" as const,
    speed: 80,
  },
  {
    titles: [
      "Netflix _Home",
      "Netflix_Cafe",
      "Paranjpe Developer",
      "Revital",
    ],
    direction: "left" as const,
    speed: 40,
  },
]

export default function PortfolioSection() {
  const rootRef = useRef<HTMLElement>(null)
  const thirdCardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    gsap.registerPlugin(ScrollTrigger)

    const root = rootRef.current
    const thirdCard = thirdCardRef.current
    if (
      !root ||
      !thirdCard ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return

    const ctx = gsap.context(() => {
      const introImages = [
        ...Array.from(root.querySelectorAll<HTMLElement>("[data-intro-image]")),
        thirdCard,
      ]
      const bgs = Array.from(root.querySelectorAll<HTMLElement>("[data-bg]"))
      const images = Array.from(
        root.querySelectorAll<HTMLElement>("[data-image-item]")
      )
      const contents = Array.from(
        root.querySelectorAll<HTMLElement>("[data-content]")
      )

      // Initial setup
      gsap.set(bgs.slice(1), { clipPath: "inset(100% 0% 0% 0%)" })
      gsap.set(images, { scale: 1 })
      gsap.set(contents, { opacity: 0, pointerEvents: "none" })

      // Intro cards initial state
      gsap.set(introImages.slice(0, 2), {
        y: 400,
        clipPath: "inset(50% round 24px)",
      })
      gsap.set(thirdCard, {
        y: 400,
        clipPath: "inset(50% round 48px)",
        width: "280px",
        height: "420px",
        rotate: 4,
      })

      const tl = gsap.timeline({ defaults: { ease: "none" } })

      // 1. Reveal intro images
      tl.to(introImages.slice(0, 2), {
        y: 0,
        clipPath: "inset(0% round 24px)",
        stagger: 0.6,
        duration: 1.4,
        ease: "power3.inOut",
      })
        // 2. Expand third card to full viewport
        .to(
          thirdCard,
          {
            y: 0,
            width: () => document.documentElement.clientWidth,
            height: "100vh",
            clipPath: "inset(0% round 0px)",
            rotate: 0,
            duration: 2.2,
            ease: "power3.inOut",
          },
          "<+=1.0"
        )
        // 3. Reveal first slide content after card expands
        .to(
          contents[0],
          {
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
          },
          ">-=0.8"
        )

      // 4. Slide through projects
      bgs.forEach((_, i) => {
        if (i < bgs.length - 1) {
          tl.addLabel(`slide-${i}`)
            .to(images[i], {
              y: "-25%",
              duration: 1.4,
              ease: "sine.inOut",
            })
            .fromTo(
              images[i + 1],
              { y: "25%" },
              { y: "0%", duration: 1.4, ease: "sine.inOut" },
              "<"
            )
            .to(
              bgs[i + 1],
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.4,
                ease: "sine.inOut",
              },
              "<"
            )
            // Cross-fade text contents
            .to(
              contents[i],
              { opacity: 0, duration: 0.4, ease: "power2.in" },
              "<+=0.2"
            )
            .to(
              contents[i + 1],
              { opacity: 1, duration: 0.6, ease: "power2.out" },
              "<+=0.2"
            )
        }
      })

      // Set root height proportional to timeline duration
      const totalDuration = tl.duration()
      root.style.height = `${Math.max(4, totalDuration) * 95}vh`

      // Create main pinned scrub ScrollTrigger
      ScrollTrigger.create({
        animation: tl,
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        invalidateOnRefresh: true,
      })
    }, root)
    return () => {
      ctx.revert()
      root.style.height = ""
    }
  }, [])

  return (
    <section
      ref={rootRef}
      id="projects"
      className="isolate overflow-clip"
      data-module="scroll-type-2"
      data-scroll-section-type-2
    >
      <div className="project-list container py-12">
        {projects.map((p) => (
          <Link href={"/work/" + p.slug} key={p.slug}>
            <Image
              src={p.wideImg}
              alt=""
              width={1920}
              height={1080}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="rounded-20"
            />
            <h3 className="mt-4 text-2xl">{p.title}</h3>
            <p className="mt-2">{p.tagline}</p>
          </Link>
        ))}
      </div>
      <div className="project-stack sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Marquee Tracks: 5 continuous auto-running rows */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-center space-y-[-2vh] select-none">
          {backgroundMarquees.map((m, idx) => (
            <div key={`mq-${idx}`} className="overflow-clip opacity-6">
              <Marquee direction={m.direction} speed={m.speed} repeatCount={2}>
                {m.titles.map((title) => (
                  <div key={title} className="flex items-center">
                    <div className="text-[20vh] leading-120 font-medium -tracking-4 whitespace-nowrap">
                      {title}
                    </div>
                    <div className="relative mx-6 flex size-8 shrink-0 items-center justify-center text-current sm:mx-10 md:size-12">
                      <div className="w-full border-3 border-current md:border-4"></div>
                      <div className="absolute w-full rotate-90 border-3 border-current md:border-4"></div>
                    </div>
                  </div>
                ))}
              </Marquee>
            </div>
          ))}
        </div>

        {/* Intro Tilted Portrait Cards */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div
            className="absolute aspect-2/3 w-[200px] -rotate-14 overflow-clip rounded-24 shadow-2xl md:w-[280px]"
            data-intro-image
          >
            <Image
              width={900}
              height={1400}
              sizes="280px"
              src="/assets/img/projects/custom/berlin.jpg"
              alt="Project intro 1"
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
          <div
            className="absolute aspect-2/3 w-[200px] translate-y-[20px] rotate-12 overflow-clip rounded-24 shadow-2xl md:w-[280px]"
            data-intro-image
          >
            <Image
              width={900}
              height={1400}
              sizes="280px"
              src="/assets/img/projects/custom/traitors.jpg"
              alt="Project intro 2"
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
        </div>

        {/* The Expanding Third Card Stack */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div
            ref={thirdCardRef}
            className="pointer-events-auto relative shrink-0 overflow-clip shadow-2xl"
            data-third-card
          >
            <div className="dark absolute -inset-px grid *:col-1 *:row-1">
              {projects.map((p) => (
                <div
                  key={p.title}
                  className="relative isolate col-start-1 row-start-1 size-full overflow-hidden"
                  data-bg
                >
                  {/* Continuous Marquee watermark inside card */}
                  <div
                    className="pointer-events-none absolute top-1/2 left-0 z-0 w-full -translate-y-1/2 opacity-6 select-none"
                    data-marquee-reveal
                  >
                    <Marquee direction="left" speed={120} repeatCount={6}>
                      <div className="text-80 leading-120 font-medium -tracking-4 whitespace-nowrap md:text-300">
                        {p.title}
                      </div>
                      <div className="mx-6 flex size-4 shrink-0 rounded-full bg-current sm:mx-10 md:size-6"></div>
                    </Marquee>
                  </div>

                  {/* Main Project Image */}
                  <div className="absolute -inset-px -z-1" data-image>
                    <picture className="block size-full">
                      <source
                        media="(max-width: 540px)"
                        srcSet={p.portraitImg}
                      />
                      <img
                        src={p.wideImg}
                        alt={p.title}
                        data-image-item
                        className="size-full bg-black object-contain brightness-95 contrast-112 saturate-108"
                      />
                    </picture>
                  </div>

                  <Link
                    href={`/work/${p.slug}`}
                    aria-label={p.title}
                    className="absolute inset-0 z-1"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Content Overlays: Exactly matching reference-home-3.html */}
        <div className="dark pointer-events-none absolute inset-0 z-30 grid *:col-1 *:row-1">
          {projects.map((p) => (
            <div
              key={`content-${p.title}`}
              className="col-start-1 row-start-1 size-full transition-opacity duration-300"
              data-content
            >
              <div className="container h-full pt-8 pb-8 md:pb-10">
                <div className="relative flex h-full flex-col justify-center">
                  {/* Left: Client, Right: Year (vertically centered on desktop) */}
                  <div
                    className="absolute top-0 left-0 w-full transition-transform duration-400 ease-(--ease-power3-inOut) md:top-1/2 md:-translate-y-1/2"
                    data-corner
                  >
                    <div
                      className="flex items-center justify-between px-4 md:px-0"
                      data-info
                    >
                      <div className="flex items-center gap-2 text-12 font-medium tracking-2 uppercase">
                        <div className="leading-100 text-white/60">Client</div>
                        <div className="leading-100 text-white">{p.client}</div>
                      </div>
                      <div className="flex items-center gap-2 text-12 font-medium tracking-2 uppercase">
                        <div className="leading-100 text-white/60">Year</div>
                        <div className="leading-100 text-white">{p.year}</div>
                      </div>
                    </div>
                  </div>

                  {/* Center: Title & Dot */}
                  <div className="text-center max-sm:pt-12">
                    <h3
                      className="mx-auto mt-20 max-w-[12ch] text-60 leading-90 font-medium -tracking-3 text-white xl:text-100"
                      data-title="true"
                    >
                      {p.title}
                    </h3>
                    <div className="mx-auto mt-4 size-1.5 rounded-full bg-surface-3"></div>
                  </div>

                  {/* Subtitle / Short Description */}
                  <div
                    className="top-5 left-1/2 mx-auto max-w-[24ch] text-center text-10 leading-130 font-medium text-white/80 max-sm:mt-4 md:absolute md:-translate-x-1/2 md:text-12"
                    data-text
                  >
                    {p.tagline}
                  </div>

                  {/* Bottom: Tags */}
                  <div className="absolute bottom-0 w-full" data-tags>
                    <div className="mx-auto flex max-w-[32ch] flex-wrap justify-center gap-2 text-10 leading-100 font-medium tracking-2 text-white/70 uppercase sm:gap-4 md:text-12">
                      {p.tags.map((tag) => (
                        <div key={tag}>{tag}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
