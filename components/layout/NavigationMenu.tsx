"use client"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import gsap from "gsap"
import { useLenis } from "lenis/react"
import { nav, site, socials } from "@/config/site"
import { projects, articles } from "@/config/portfolio"
import { useMenu } from "@/hooks/use-menu"

const menus = {
  Projects: [
    { label: "Projects Sequence", href: "#projects" },
    { label: "All projects", href: "/work" },
    ...projects.map((p) => ({ label: p.title, href: `/work/${p.slug}` })),
  ],
  "Inner Pages": [
    ...nav.filter((item) =>
      ["/about", "/services", "/team", "/contact"].includes(
        item.href
      )
    ),
  ],
  Insights: [
    { label: "Our News", href: "#news" },
    { label: "All articles", href: "/blog" },
    ...articles.map((a) => ({ label: a.title, href: `/blog/${a.slug}` })),
  ],
}
type Menu = keyof typeof menus

export default function NavigationMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const [active, setActive] = useState<Menu | null>(null)
  const root = useRef<HTMLElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const lenis = useLenis()
  useMenu(isOpen, onClose)

  useEffect(() => {
    const panel = root.current
    if (!panel) return
    const reduced = window.matchMedia("(prefers-reduced-motion:reduce)").matches
    if (!isOpen && !panel.style.visibility) return
    const tl = gsap.timeline({
      onComplete: () => {
        if (!isOpen) {
          panel.style.visibility = ""
          setActive(null)
        }
      },
    })
    if (isOpen) panel.style.visibility = "visible"
    tl.to(panel.querySelector("[data-menu-bg]"), {
      scaleY: isOpen ? 1 : 0,
      transformOrigin: isOpen ? "bottom" : "top",
      duration: reduced ? 0 : 0.72,
      ease: "expo.inOut",
    })
    tl.to(
      panel.querySelectorAll("[data-menu-element]"),
      {
        opacity: isOpen ? 1 : 0,
        y: isOpen ? 0 : 24,
        duration: reduced ? 0 : 0.4,
        stagger: reduced ? 0 : 0.045,
      },
      isOpen && !reduced ? 0.32 : 0
    )
    return () => {
      tl.kill()
    }
  }, [isOpen])

  useEffect(() => {
    const ul = list.current
    if (!ul) return
    const links = ul.querySelectorAll("li > *")
    const reduced = window.matchMedia("(prefers-reduced-motion:reduce)").matches
    if (isOpen) ul.parentElement?.scrollTo({ top: 0 })
    const tween = gsap.fromTo(
      links,
      { yPercent: isOpen ? 100 : 0 },
      {
        yPercent: isOpen ? 0 : -100,
        duration: reduced ? 0 : isOpen ? 0.75 : 0.28,
        stagger: reduced ? 0 : 0.035,
        delay: isOpen && !active && !reduced ? 0.28 : 0,
        ease: isOpen ? "expo.out" : "expo.in",
      }
    )
    return () => {
      tween.kill()
    }
  }, [isOpen, active])

  const goTo = (href: string) => {
    onClose()
    lenis?.start()
    if (lenis) lenis.scrollTo(href, { duration: 1.2, offset: -20 })
    else document.querySelector(href)?.scrollIntoView()
  }
  const items = (active ? menus[active] : []) ?? []
  const itemClass =
    "block w-full text-left py-0 font-medium tracking-tight opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100"
  const mainItemClass =
    "block w-full text-left py-0 font-medium tracking-tight opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100"
  return (
    <nav
      ref={root}
      id="menu"
      aria-label="Site navigation"
      inert={!isOpen}
      className="menu dark invisible fixed inset-0 z-90 h-dvh overflow-hidden text-white select-none"
    >
      <div
        className="absolute inset-0 bg-[#02080e]"
        data-menu-bg
        style={{ transform: "scaleY(0)" }}
      />
      <div
        className="relative grid h-dvh grid-rows-[minmax(0,1fr)_auto] gap-2 overflow-hidden px-(--header-x) pt-(--header-height) pb-(--header-x)"
        data-lenis-prevent
      >
        <ul
          ref={list}
          className="no-scrollbar min-h-0 overflow-y-auto py-0 text-[clamp(36px,6.8vw,110px)] leading-[1.05] md:ml-[25vw]"
        >
          {active ? (
            <>
              <li className="overflow-hidden">
                <button
                  className={itemClass + " mb-3 text-xl"}
                  onClick={() => setActive(null)}
                >
                  ← Back
                </button>
              </li>
              {items.map(({ href, label }) => (
                <li key={href} className="overflow-hidden">
                  {href.startsWith("#") ? (
                    <a
                      href={href}
                      className={itemClass}
                      onClick={(e) => {
                        e.preventDefault()
                        goTo(href)
                      }}
                    >
                      {label}
                    </a>
                  ) : (
                    <Link href={href} className={itemClass} onClick={onClose}>
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </>
          ) : (
            <>
              <li className="overflow-hidden">
                <Link
                  href="/"
                  className={mainItemClass}
                  onClick={() => {
                    onClose()
                    lenis?.start()
                  }}
                >
                  <span className="mr-4 hidden align-top text-base sm:inline">
                    (01)
                  </span>
                  Home
                </Link>
              </li>
              {(Object.keys(menus) as Menu[]).map((name, i) => (
                <li key={name} className="overflow-hidden">
                  <button
                    className={mainItemClass}
                    onClick={() => setActive(name)}
                  >
                    <span className="mr-4 hidden align-top text-base sm:inline">
                      (0{i + 2})
                    </span>
                    {name}
                  </button>
                </li>
              ))}
              <li className="overflow-hidden">
                <Link
                  href="/contact"
                  className={mainItemClass}
                  onClick={() => {
                    onClose()
                    lenis?.start()
                  }}
                >
                  <span className="mr-4 hidden align-top text-base sm:inline">
                    (05)
                  </span>
                  Contact
                </Link>
              </li>
            </>
          )}
        </ul>
        <div
          className="hidden flex-col items-start opacity-0 md:absolute md:top-[35%] md:left-(--header-x) md:flex"
          data-menu-element
        >
          <span className="mb-5 text-sm text-white/50">Studio details</span>
          <ul className="flex flex-col gap-2.5 text-base font-medium">
            {socials.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
        <div
          className="flex flex-wrap items-end justify-between gap-4 opacity-0"
          data-menu-element
        >
          <a href={"mailto:" + site.email} className="hover:underline">
            {site.email}
          </a>
          <div className="max-w-[18ch] text-right text-sm text-white/60">
            {site.name}
            <br />
            Mumbai, India
            <br />
            <a href={"tel:" + site.phone.replaceAll(" ", "")}>
              {site.phone}
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
