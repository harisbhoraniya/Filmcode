"use client"

import Image from "next/image"

import { useState } from "react"

import { services } from "@/config/home3"
const images = ["4", "3", "5", "6", "7"]
export default function ServicesSection() {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="services" className="pt-section-lg pb-section-md">
      <div data-anim-container className="container">
        {/* Header */}
        <div
          data-anim="slide-up delay-1"
          className="grid justify-items-center text-center"
        >
          <div className="relative">
            <h2 className="text-[clamp(40px,14vw,60px)] leading-90 font-medium -tracking-3 md:text-80 lg:text-100 xl:text-120">
              Things We <br />
              Create.
            </h2>
            <div className="absolute top-0 left-[calc(100%+12px)] hidden text-32 leading-85 font-semibold -tracking-2 text-content-1 md:block">
              ({services.length})
            </div>
          </div>

          <div className="mt-8 hidden size-1.5 rounded-full bg-surface-3 md:mt-12 md:block lg:mt-15"></div>

          <p className="mt-6 max-w-[45ch] md:mt-8 lg:mt-10">
            We turn imagination into cinematic experiences through production
            design, art direction and creative storytelling.
          </p>
        </div>

        {/* Accordion List */}
        <div
          data-accordion="single"
          data-module="accordion-list-1"
          className="mt-12 pt-section-inner-lg *:first:border-t md:mt-16"
        >
          {services.map((s, index) => {
            const isOpen = openId === s.n
            return (
              <div
                key={s.n}
                className="border-b border-line-1 py-6 transition-colors duration-300 md:py-5"
                data-accordion-item={isOpen ? "open" : "closed"}
              >
                {/* Trigger Row */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(s.n)}
                  className="group w-full cursor-pointer text-left select-none"
                  data-cursor
                >
                  <div className="hover-list-1">
                    <div className="grid-main items-center">
                      {/* Left: Thumbnail & Number */}
                      <div className="col-span-1 md:col-span-6">
                        <div className="flex items-center gap-3 md:gap-4 lg:gap-6">
                          <Image
                            width={1600}
                            height={1200}
                            sizes="60px"
                            src={index === 1 ? "/assets/img/services/art-direction.jpg" : `/assets/img/services/${index + 1}.jpg`}
                            alt={s.title}
                            loading="lazy"
                            className="hover-list-image size-8 rounded-16 object-cover md:size-15"
                          />
                          <div className="hidden items-center gap-2 text-12 leading-100 font-medium text-content-1 sm:flex md:text-14">
                            <span>Service</span>
                            <span>{s.n}.</span>
                          </div>
                        </div>
                      </div>

                      {/* Middle: Title */}
                      <div className="col-span-9 md:col-span-5">
                        <h3 className="hover-textSlide hover-list-title text-20 font-medium max-md:leading-120 max-sm:ml-4 md:text-24">
                          <span className="hover-textSlide__wrap">
                            <span className="hover-textSlide__text">
                              {s.title}
                            </span>
                          </span>
                        </h3>
                      </div>

                      {/* Right: Plus / Cross Icon */}
                      <div className="col-span-2 place-items-end md:col-[-2/-1]">
                        <div
                          className={`relative flex size-4 items-center justify-center text-line-2 transition-transform duration-300 md:size-5 ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                        >
                          <div className="w-full border-[1px] border-current"></div>
                          <div className="absolute w-full rotate-90 border-[1px] border-current"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>

                {/* Expanded Content Panel */}
                <div
                  inert={!isOpen}
                  className={`grid overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen
                      ? "mt-6 grid-rows-[1fr] opacity-100 md:mt-8"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0">
                    <div className="py-0 md:py-10">
                      <div className="grid-main gap-y-8">
                        {/* Left: Detailed Image */}
                        <div className="col-span-full md:col-span-4 lg:col-span-3">
                          <div className="w-full max-sm:mt-6">
                            <div className="aspect-2/1 w-full overflow-clip rounded-20 shadow-xl md:aspect-2/3 lg:rounded-24">
                              <Image
                                width={1600}
                                height={1200}
                                sizes="(min-width:768px) 32vw, 100vw"
                                src={index === 1 ? "/assets/img/services/art-direction.jpg" : `/assets/img/services/${index + 1}.jpg`}
                                alt={s.title}
                                loading="lazy"
                                className="size-full object-cover"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Right: Details & Subservices */}
                        <div className="col-span-full md:col-[7/-2]">
                          <button
                            onClick={() => toggle(s.n)}
                            className="mb-4 flex w-full cursor-pointer items-center gap-2 md:mb-6 lg:mb-15"
                          >
                            <span className="size-1.5 rounded-full bg-surface-3"></span>
                            <span className="text-12 font-semibold tracking-2 uppercase">
                              Close
                            </span>
                          </button>

                          <h3 className="max-w-[16ch] text-28 leading-100 font-medium md:text-32 lg:text-48">
                            {s.title}
                          </h3>

                          <p className="mt-4 max-w-[32ch] text-15 leading-relaxed text-body-1 md:mt-6 md:text-17 lg:mt-10">
                            {s.text}
                          </p>

                          <div className="mt-6 mb-4 text-12 leading-100 tracking-2 text-content-1 uppercase md:mt-8 md:mb-5 lg:mt-12">
                            Subservices
                          </div>

                          <div className="flex max-w-[320px] flex-wrap gap-x-1.5 gap-y-2.5">
                            {s.subs.map((sub) => (
                              <div
                                key={sub}
                                className="rounded-full border border-line-1 px-2 py-1 text-12 leading-100 font-medium sm:px-3 sm:py-2 sm:text-14"
                              >
                                {sub}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Extra right spacer icon matching reference */}
                        <div className="col-span-full hidden justify-self-end md:col-[-2/-1] md:block">
                          <div className="relative flex size-4 items-center justify-center text-line-2 md:size-5">
                            <div className="w-full border-[1px] border-current"></div>
                            <div className="absolute w-full rotate-90 border-[1px] border-current"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
