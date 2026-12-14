import { site } from "@/config/site"
export default function CtaSection() {
  return (
    <section id="contact" className="relative z-0 pt-section-md pb-section-lg">
      <div className="container">
        {/* 3 Crosshairs Divider */}
        <div className="mb-25 flex justify-between gap-5 lg:mb-30 xl:mb-45">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="relative flex size-3 items-center justify-center text-line-2 md:size-4"
            >
              <div className="w-full border-[1px] border-current"></div>
              <div className="absolute w-full rotate-90 border-[1px] border-current"></div>
            </div>
          ))}
        </div>

        {/* Center CTA Callout */}
        <div className="mx-auto flex flex-col items-center text-center">
          {/* Eyebrow */}
          <div className="mb-8 flex items-center gap-1 sm:gap-2 md:mb-10 lg:mb-12">
            <div className="size-1 rounded-full bg-current opacity-40 sm:size-1.5"></div>
            <div className="text-12 leading-120 font-medium tracking-2 text-current uppercase opacity-50 md:text-14">
              HAVE A STORY TO TELL?
            </div>
          </div>

          {/* Heading */}
          <h2 className="max-w-[14ch] text-[min(10vw,40px)] leading-95 font-medium -tracking-3 sm:text-48 md:text-72 lg:text-80 xl:text-100">
            Let&apos;s Create Something Extraordinary.
          </h2>

          <p className="mt-6 max-w-[48ch] text-lg">
            Have a vision, a script or an exciting project? Let&apos;s bring
            your ideas to life through creative production design, artistic
            vision and cinematic storytelling.
          </p>
          <a
            href={"mailto:" + site.email}
            className="button hover-textSlide -lg -outline -button-type-1 mt-8 whitespace-nowrap md:mt-10 lg:mt-15"
            data-cursor
          >
            <span className="hover-textSlide__wrap">
              <span className="hover-textSlide__text">Let&apos;s Talk</span>
            </span>
            <span className="hover-textSlide__dot size-1.5 rounded-full bg-current md:size-2"></span>
          </a>
        </div>
      </div>
    </section>
  )
}
