"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export type SubProject = {
  title: string
  client?: string
  year?: string
  image?: string
  videoUrl?: string
}

function getEmbedUrl(rawUrl: string): string {
  const url = rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`
  try {
    const parsed = new URL(url)
    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v")
      if (v) return `https://www.youtube.com/embed/${v}`
    }
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.slice(1)
      if (id) return `https://www.youtube.com/embed/${id}`
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop()
      if (id) return `https://player.vimeo.com/video/${id}`
    }
    if (parsed.hostname.includes("facebook.com")) {
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`
    }
  } catch {
    // fallback to raw url
  }
  return url
}

export default function ProjectShowcaseGrid({
  items,
  heading = "Related Projects",
  groupByCategory = false,
}: {
  items: SubProject[]
  heading?: string
  groupByCategory?: boolean
}) {
  const gridRef = useRef<HTMLDivElement>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const groups = useMemo(() => {
    if (!groupByCategory) {
      return items.map((item) => ({
        title: item.title,
        cover: item,
        items: [item],
      }))
    }
    const map = new Map<string, SubProject[]>()
    for (const item of items) {
      const list = map.get(item.title) ?? []
      list.push(item)
      map.set(item.title, list)
    }
    return Array.from(map.entries()).map(([title, groupItems]) => ({
      title,
      cover: groupItems[0],
      items: groupItems,
    }))
  }, [items, groupByCategory])

  const activeGroup = useMemo(
    () => groups.find((g) => g.title === selectedCategory) ?? null,
    [groups, selectedCategory]
  )

  useEffect(() => {
    const grid = gridRef.current
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return

    gsap.registerPlugin(ScrollTrigger)

    const cards = grid.querySelectorAll<HTMLElement>("[data-subproject-card]")
    if (!cards.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 85%",
          },
        }
      )
    }, grid)

    return () => ctx.revert()
  }, [items, selectedCategory])

  if (!items.length) return null

  return (
    <section className="mt-16 border-t border-line-1 pt-12 sm:mt-24 sm:pt-16">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <div>
          {activeGroup && (
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              className="mb-3 inline-block cursor-pointer text-sm font-medium hover:underline"
            >
              ← All Categories
            </button>
          )}
          <h2 className="text-2xl font-medium tracking-tight sm:text-4xl">
            {activeGroup ? activeGroup.title : heading}
          </h2>
        </div>
        <span className="text-sm text-content-1">
          ({activeGroup ? activeGroup.items.length : groups.length})
        </span>
      </div>

      {activeGroup ? (
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {activeGroup.items.map((sub, idx) => (
            <div
              key={`${sub.title}-${idx}`}
              data-subproject-card
              className="group"
            >
              <div className="relative aspect-[4/3] overflow-clip rounded-20 bg-surface-1">
                {sub.image && (
                  <Image
                    src={sub.image}
                    alt={`${sub.title} ${idx + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {groups.map((group, idx) => {
            const sub = group.cover
            const isCategory =
              groupByCategory && group.items.length > 1 && !sub.videoUrl

            return (
              <div
                key={`${group.title}-${idx}`}
                data-subproject-card
                onClick={
                  isCategory ? () => setSelectedCategory(group.title) : undefined
                }
                className={`group ${isCategory ? "cursor-pointer" : ""}`}
              >
                <div className="relative aspect-video overflow-clip rounded-20 bg-black">
                  {sub.videoUrl ? (
                    sub.videoUrl.endsWith(".mp4") ? (
                      <video
                        src={sub.videoUrl}
                        controls
                        playsInline
                        preload="metadata"
                        className="size-full object-cover"
                      />
                    ) : (
                      <iframe
                        src={getEmbedUrl(sub.videoUrl)}
                        title={sub.title}
                        className="size-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                      />
                    )
                  ) : sub.image ? (
                    <Image
                      src={sub.image}
                      alt={sub.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : null}
                </div>
                {(sub.client || sub.year || isCategory) && (
                  <p className="mt-4 text-sm text-content-1">
                    {[
                      sub.client,
                      sub.year,
                      isCategory ? `${group.items.length} images` : null,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
                <h3 className="mt-1 text-xl font-medium tracking-tight sm:text-2xl">
                  {group.title}
                </h3>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
