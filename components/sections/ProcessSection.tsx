"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

interface Step {
  title: string
  desc: string
}

const steps: Step[] = [
  {
    title: "Start with curiosity",
    desc: "We shape raw ideas into clear direction, finding the concept that gives every project its purpose.",
  },
  {
    title: "Turn thoughts into form",
    desc: "We build with intention, turning thoughtful concepts into bold visuals, interactions, and digital experiences.",
  },
  {
    title: "Create energy in every frame",
    desc: "We refine every detail, balancing design, motion, and technology until everything feels just right.",
  },
  {
    title: "Make it matter",
    desc: "We bring it all together, delivering a polished final product built to perform, connect, and last.",
  },
]

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (typeof window === "undefined") return
    gsap.registerPlugin(ScrollTrigger)

    const triggers: ScrollTrigger[] = []

    itemRefs.current.forEach((el, index) => {
      if (!el) return
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActiveStep(index),
        onEnterBack: () => setActiveStep(index),
      })
      triggers.push(st)
    })

    return () => {
      triggers.forEach((st) => st.kill())
    }
  }, [])

  return (
    <section id="process" className="pt-section-lg pb-section-md">
      <div data-anim-container className="container">
        {/* Header */}
        <div data-anim="slide-up delay-1" className="grid-main md:text-center">
          <div className="col-span-full">
            <h2 className="max-w-[7ch] text-48 leading-90 font-medium -tracking-3 sm:text-60 md:mx-auto xl:text-120">
              How It Works
            </h2>
          </div>

          <div className="col-span-full">
            <div className="mx-auto mt-12 hidden size-1.5 rounded-full bg-surface-3 md:block"></div>
            <p className="mt-5 max-w-[44ch] text-16 text-body-1 opacity-70 md:mx-auto md:mt-8 md:text-18">
              A clear, collaborative process that turns early ideas into
              purposeful work built to make an impact.
            </p>
          </div>
        </div>

        {/* Divider line */}
        <div
          data-anim="line delay-1"
          className="mt-10 h-px w-full bg-line-1 md:mt-15 lg:mt-30"
        ></div>

        {/* Steps Scroll Layout */}
        <div
          className="grid-main mt-8 gap-y-12 lg:mt-15"
          data-module="steps-scroll"
          data-scroll-step
        >
          {/* Left Column: Sticky Titles */}
          <div className="col-span-full md:col-span-6">
            <div className="space-y-2 leading-100 font-medium max-md:static md:sticky md:top-28">
              {steps.map((s, idx) => (
                <div
                  key={s.title}
                  data-scroll-step-title
                  className={`text-14 transition-opacity duration-300 sm:text-16 ${
                    activeStep === idx ? "opacity-100" : "opacity-30"
                  }`}
                >
                  {s.title}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Scrolling Descriptions */}
          <div className="col-span-full md:col-span-6">
            <div className="space-y-16 pb-12 md:space-y-28 lg:space-y-36">
              {steps.map((s, idx) => (
                <div
                  key={s.desc}
                  ref={(el) => {
                    itemRefs.current[idx] = el
                  }}
                  data-scroll-step-content
                  className={`relative max-w-[22ch] text-24 leading-110 font-semibold -tracking-3 transition-opacity duration-300 md:text-32 lg:text-48 ${
                    activeStep === idx ? "opacity-100" : "opacity-30"
                  }`}
                >
                  {s.desc}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
