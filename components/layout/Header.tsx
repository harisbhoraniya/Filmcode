"use client"

import { useState } from "react"
import { projects } from "@/config/portfolio"
import ThemeSwitch from "./ThemeSwitch"
import NavigationMenu from "./NavigationMenu"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  return (
    <>
      <header
        className={`dark header pointer-events-none fixed top-0 left-0 z-100 w-full ${
          isMenuOpen ? "is-menuOpened" : ""
        }`}
        data-module="header"
        data-header
        data-mode="blend"
      >
        <div className="header__container flex h-[var(--header-height,80px)] items-center justify-between px-[var(--header-x,2.5rem)]">
          {/* Logo */}
          <div className="header__el pointer-events-auto">
            <a
              href="#top"
              onClick={() => setIsMenuOpen(false)}
              className="hover-textSlide block text-14 font-medium -tracking-1 text-white lg:text-16"
            >
              <span className="hover-textSlide__wrap">
                <span className="hover-textSlide__text">Pyramid Studio7</span>
              </span>
            </a>
          </div>

          {/* Right Controls */}
          <div className="pointer-events-auto flex items-center gap-4 text-14 font-medium -tracking-1 text-white lg:text-16">
            <div
              inert={isMenuOpen}
              className={`flex items-center gap-4 transition-opacity delay-200 duration-300 ease-(--ease-power4-out) ${
                isMenuOpen ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            >
              <ThemeSwitch />
              {/* Quick links */}
              <a
                href="#projects"
                className="hover-textSlide hidden text-white lg:block"
              >
                <span className="hover-textSlide__wrap">
                  <span className="hover-textSlide__text">
                    Our work ({projects.length})
                  </span>
                </span>
              </a>

              <a
                href="#contact"
                className="hover-textSlide hidden text-white lg:block"
              >
                <span className="hover-textSlide__wrap">
                  <span className="hover-textSlide__text">Contact Us</span>
                </span>
              </a>
            </div>

            {/* Menu Toggle */}
            <button
              aria-controls="menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="hover-textSlide header__el menuToggle cursor-pointer text-white"
              data-menu-toggle
              aria-expanded={isMenuOpen}
            >
              <span className="hover-textSlide__wrap text-14 font-medium -tracking-1 lg:text-16">
                <span className="hover-textSlide__text">
                  {isMenuOpen ? "Close" : "Menu"}
                </span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      <NavigationMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  )
}
