"use client"

import Image from "next/image"

import { useEffect, useRef } from "react"
import MaskedText from "@/components/animations/MaskedText"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const img2Ref = useRef<HTMLDivElement>(null)
  const h2Ref = useRef<HTMLHeadingElement>(null)
  const pRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    gsap.registerPlugin(ScrollTrigger)

    const section = sectionRef.current
    const h2 = h2Ref.current
    const p = pRef.current
    if (!section) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    gsap.set(section.querySelectorAll("[data-mask]"), { yPercent: 100 })
    // Parallax on images matching reference
    let st2: ScrollTrigger | null = null

    if (img2Ref.current) {
      st2 = ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        animation: gsap.to(img2Ref.current, { y: "-20%", ease: "none" }),
      })
    }

    // Main section reveal trigger: unmasks image clip-paths and glides text lines up
    const enterTrigger = ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
      once: true,
      onEnter: () => {
        // Trigger CSS animation classes for images, eyebrow, and crosshair
        section.querySelectorAll("[data-anim]").forEach((el) => {
          el.classList.add("is-animated")
        })

        // Split text line glide-up for h2
        const h2Inners = h2?.querySelectorAll("[data-mask]")
        if (h2Inners?.length) {
          gsap.to(h2Inners, {
            yPercent: 0,
            duration: 1.0,
            stagger: 0.025,
            ease: "power4.out",
            delay: 0.2,
          })
        }

        // Split text line glide-up for paragraph
        const pInners = p?.querySelectorAll("[data-mask]")
        if (pInners?.length) {
          gsap.to(pInners, {
            yPercent: 0,
            duration: 0.8,
            stagger: 0.012,
            ease: "power4.out",
            delay: 0.5,
          })
        }
      },
    })

    return () => {
      st2?.kill()
      enterTrigger.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="pt-10 pb-section-md md:pt-30 lg:pt-50"
    >
      <div
        data-anim-container
        className="grid-main-full items-center gap-y-10 md:gap-y-15"
      >
        {/* Left Column: Parallax Image */}
        <div className="col-[screen-start/screen-end] px-1 sm:px-5 md:col-[screen-start/span_6] md:px-0 lg:col-[screen-start/span_5] lg:pr-10">
          <div className="flex flex-col items-end lg:pb-25">
            <div
              aria-hidden="true"
              className="mr-[2.5%] h-[clamp(140px,22vw,320px)] w-px bg-line-1"
            />
            <div className="relative w-1/2 max-sm:w-[42%] md:w-auto md:mr-[-40px] md:mb-[-60px] md:place-self-end lg:mr-[-80px] lg:mb-[-100px]">
              <div data-anim="img-center delay-2">
                <div
                  ref={img2Ref}
                  className="aspect-[3/5] overflow-clip rounded-24 shadow-2xl md:w-[260px] xl:w-[340px]"
                >
                  <Image
                    width={1600}
                    height={1200}
                    sizes="(min-width: 768px) 42vw, 55vw"
                    src="/assets/img/misc/about-portrait.jpg"
                    alt="Creative director portrait"
                    loading="lazy"
                    className="size-full object-cover object-[75%_20%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Copy & Typography matching reference screenshot exactly */}
        <div className="col-[container-start/container-end] sm:px-5 md:col-[span_6/container-end] md:px-0 lg:col-[span_6/container-end]">
          {/* Eyebrow */}
          <div
            className="mb-7 flex items-center gap-1 sm:gap-2 md:mb-10 lg:mb-15"
            data-anim="slide-up delay-5"
          >
            <div className="size-1 rounded-full bg-current opacity-40 sm:size-1.5"></div>
            <div className="text-12 leading-120 font-medium tracking-2 text-current uppercase opacity-50 md:text-14">
              About the Studio
            </div>
          </div>

          {/* Heading with contrasting opacity, font-semibold, -tracking-3, leading-100 */}
          <h2
            ref={h2Ref}
            className="max-w-[17ch] text-28 leading-100 font-semibold -tracking-3 text-dark-1 md:text-32 lg:text-48 xl:text-60 dark:text-white"
            data-anim="split-text delay-9"
          >
            <span className="opacity-40">
              <MaskedText by="word">Sandeep Shelar is a Mumbai-based</MaskedText>
            </span>{" "}
            <MaskedText by="word">Film Production Designer</MaskedText>{" "}
            <span className="opacity-40">
              <MaskedText by="word">with over two decades of</MaskedText>
            </span>{" "}
            <MaskedText by="word">experience in the film industry.</MaskedText>
          </h2>

          {/* Subtext */}
          <p
            ref={pRef}
            className="mt-6 max-w-[50ch] text-14 leading-140 text-dark-1/70 sm:text-16 md:mt-10 lg:mt-15 xl:text-18 dark:text-white/70"
            data-anim="split-text delay-13"
          >
            <strong className="mb-3 block font-medium text-dark-1 dark:text-white">
              <MaskedText by="word">Film Production Designer | Founder, Pyramid Studio7</MaskedText>
            </strong>
            <MaskedText by="word">
              An alumnus of
              Sir J. J. School of Applied Art and L. S. Raheja School of Art, he
              began his career in 2001 with Sumit Basu at Acropolis and
              established his own production design studio, Pyramid Arts, in
              2008.
            </MaskedText>
            <br />
            <br />
            <MaskedText by="word">
              Driven by his appreciation of nature, emotions and human
              experiences, Sandeep creates distinctive visual worlds that bring
              cinematic stories to life. His notable film credits include Kis
              Kisko Pyaar Karoon, Welcome Back, Hunterrr, Bombay Talkies and
              Aiyyaa. He was also recognised for his outstanding work on the
              award-winning film Tokri, produced by Studio Eeksaurus. His
              notable work includes Berlin, which earned a Production Design
              nomination at the 10th FOI Online Awards (FOIOA).
            </MaskedText>
          </p>

          {/* Crosshair Accent */}
          <div
            data-anim="slide-up delay-13"
            className="mt-10 md:mt-12 lg:mt-15"
          >
            <div className="relative flex size-3 items-center justify-center text-content-base md:size-4">
              <div className="w-full border-[1px] border-current"></div>
              <div className="absolute w-full rotate-90 border-[1px] border-current"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
