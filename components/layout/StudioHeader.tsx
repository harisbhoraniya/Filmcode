"use client"
import { useState } from "react"
import Link from "next/link"
import { nav, site } from "@/config/site"
import { useMenu } from "@/hooks/use-menu"
import ThemeSwitch from "./ThemeSwitch"

export default function StudioHeader() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  useMenu(open, close)
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 ${open ? "" : "mix-blend-difference"}`}
    >
      <div className="flex items-center justify-between px-4 py-5 text-sm font-medium tracking-tight text-white sm:px-10 sm:text-xl">
        <Link href="/home-3" onClick={close}>
          {site.name}
        </Link>
        <div className="flex items-center gap-2 sm:gap-5">
          <ThemeSwitch studio />
          <Link href="/work" onClick={close} className="hidden md:block">
            Our work
          </Link>
          <Link href="/contact" onClick={close} className="hidden md:block">
            Contact Us
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav
        id="site-menu"
        hidden={!open}
        data-lenis-prevent
        className="fixed inset-0 -z-10 overflow-y-auto bg-[#111] px-6 pt-28 pb-10 text-white sm:px-10"
      >
        <ul className="flex flex-col gap-2 text-4xl font-medium tracking-tighter md:text-6xl">
          {nav.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} onClick={close} className="hover:opacity-60">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <a href={`mailto:${site.email}`} className="mt-8 block">
          {site.email}
        </a>
      </nav>
    </header>
  )
}
