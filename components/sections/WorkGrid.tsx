"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type { Project } from "@/config/portfolio"

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return

    gsap.registerPlugin(ScrollTrigger)

    const items = root.querySelectorAll<HTMLElement>("[data-work-anim]")
    const ctx = gsap.context(() => {
      items.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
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
    <div ref={rootRef}>
      <h1
        data-work-anim
        className="text-[clamp(3rem,9vw,9rem)] leading-none font-medium tracking-tighter"
      >
        Selected work
      </h1>
      <div className="mt-12 grid gap-x-5 gap-y-14 sm:grid-cols-2">
        {projects.map((item) => (
          <Link
            className="group"
            data-work-anim
            key={item.slug}
            href={`/work/${item.slug}`}
          >
            <div className="relative aspect-[4/3] overflow-clip rounded-20">
              <Image
                fill
                src={item.wideImg}
                sizes="(max-width: 640px) 100vw, 50vw"
                alt={item.title}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-5">{item.client + " · " + item.year}</p>
            <h2 className="mt-2 text-2xl leading-tight font-medium sm:text-4xl">
              {item.title}
            </h2>
          </Link>
        ))}
      </div>
    </div>
  )
}
