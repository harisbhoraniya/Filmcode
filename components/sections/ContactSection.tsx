"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { site } from "@/config/site"

export default function ContactSection() {
  const rootRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return

    const items = root.querySelectorAll<HTMLElement>("[data-contact-anim]")
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
        }
      )
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="min-h-[74svh] px-[9vw] pt-10 pb-24"
    >
      <p
        data-contact-anim
        className="text-xs font-semibold tracking-widest text-[var(--studio-muted)] uppercase"
      >
        Contact Us
      </p>
      <h1
        data-contact-anim
        className="mt-4 max-w-[14ch] text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] font-medium tracking-tighter"
      >
        Get in touch
      </h1>

      <div className="mt-16 grid gap-14 border-t border-[var(--line)] pt-12 md:grid-cols-12">
        {/* Left: Studio Info */}
        <div data-contact-anim className="space-y-8 md:col-span-5">
          <div>
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
              {site.name}
            </h2>
            <p className="mt-2 text-base text-[var(--studio-muted)]">
              Mumbai, India
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-widest text-[var(--studio-muted)] uppercase">
              Direct Reach
            </p>
            <div className="flex flex-col items-start gap-2 text-lg font-medium sm:text-xl">
              <a
                className="break-all transition-opacity hover:opacity-70 hover:underline"
                href={`mailto:${site.email}`}
              >
                {site.email} ↗
              </a>
              <a
                href={`tel:${site.phone.replaceAll(" ", "")}`}
                className="transition-opacity hover:opacity-70 hover:underline"
              >
                {site.phone} ↗
              </a>
            </div>
          </div>
        </div>

        {/* Right: Interactive Inquiry Form */}
        <div data-contact-anim className="md:col-span-7">
          {submitted ? (
            <div className="rounded-24 border border-[var(--line)] p-8 sm:p-12">
              <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
                Message received.
              </h3>
              <p className="mt-3 text-[var(--studio-muted)]">
                Thank you for reaching out to {site.name}. We will get back to
                you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 inline-block cursor-pointer rounded-full border border-current px-6 py-2.5 text-sm font-medium transition-opacity hover:opacity-70"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
              className="space-y-6"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold tracking-widest text-[var(--studio-muted)] uppercase">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full border-b border-[var(--line)] bg-transparent py-3 text-base outline-none transition-colors focus:border-current"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold tracking-widest text-[var(--studio-muted)] uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full border-b border-[var(--line)] bg-transparent py-3 text-base outline-none transition-colors focus:border-current"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold tracking-widest text-[var(--studio-muted)] uppercase">
                  Project Type
                </label>
                <input
                  type="text"
                  placeholder="Film, TVC, Concept Art, Miniature, Reality Show..."
                  className="w-full border-b border-[var(--line)] bg-transparent py-3 text-base outline-none transition-colors focus:border-current"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold tracking-widest text-[var(--studio-muted)] uppercase">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your project..."
                  className="w-full resize-none border-b border-[var(--line)] bg-transparent py-3 text-base outline-none transition-colors focus:border-current"
                />
              </div>

              <button
                type="submit"
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-dark-1 px-8 py-3.5 text-sm font-medium text-white transition-transform duration-300 hover:scale-105 dark:bg-white dark:text-dark-1"
              >
                Send Message ↗
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
