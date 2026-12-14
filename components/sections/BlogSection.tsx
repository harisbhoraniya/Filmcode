import Image from "next/image"
import Link from "next/link"
import { articles } from "@/config/portfolio"

export default function BlogSection() {
  return (
    <section id="news" className="pt-section-md pb-section-md">
      <div className="container">
        {/* Header row */}
        <div className="grid-main">
          <div className="col-span-full md:col-span-6">
            <div className="text-14 leading-100 font-medium sm:text-16">
              19-26©
            </div>
          </div>

          <div className="col-span-full md:col-span-6 lg:col-span-4">
            <h2 className="text-24 font-medium max-md:mt-6">Our News</h2>
            <p className="mt-3 max-w-[24ch] text-body-1 opacity-70 md:mt-5">
              Thoughts, insights, and stories from our studio.
            </p>
          </div>

          <div className="col-span-full md:col-[7/span_6] lg:col-[span_2/-1]">
            <div className="mt-6 flex lg:mt-0 lg:justify-end">
              <Link
                href="/blog"
                className="button hover-textSlide -sm -solid -button-type-1 whitespace-nowrap"
                data-cursor
              >
                <span className="hover-textSlide__wrap">
                  <span className="hover-textSlide__text">All Articles</span>
                </span>
                <span className="hover-textSlide__dot size-1.5 rounded-full bg-current md:size-2"></span>
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Cards Grid: Exact reference-home-3.html layout */}
        <div className="grid-main mt-8 gap-1 pt-section-inner-md md:mt-12">
          {articles.map((a, idx) => (
            <div
              key={a.title}
              className="col-span-full sm:col-span-6 xl:col-span-3"
            >
              <div
                className="hoverImgBlog dark relative z-0 flex aspect-2/3 cursor-pointer flex-col justify-between overflow-clip rounded-20 p-7 sm:rounded-24 sm:p-7 md:p-8"
                data-anim={`slide-up delay-${idx + 1}`}
                data-cursor
              >
                {/* Background Image with hover zoom */}
                <div className="absolute inset-0 -z-1">
                  <div className="size-full overflow-clip">
                    <Image
                      width={600}
                      height={900}
                      sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw"
                      src={a.image}
                      alt={a.title}
                      loading="lazy"
                      className="hover-img size-full object-cover transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="bg-vignette pointer-events-none absolute inset-0 bg-black/20"></div>
                </div>

                <Link
                  href={`/blog/${a.slug}`}
                  className="absolute inset-0 z-20"
                  aria-label={a.title}
                />

                {/* Top Row: Date & Plus Icon */}
                <div className="z-10 flex items-center justify-between text-white">
                  <div className="text-14 leading-120 font-medium md:text-16 lg:text-18">
                    {a.date}
                  </div>
                  <div className="shrink-0">
                    <div className="relative flex size-4 items-center justify-center text-body-1 md:size-5">
                      <div className="w-full border-[1px] border-current"></div>
                      <div className="absolute w-full rotate-90 border-[1px] border-current"></div>
                    </div>
                  </div>
                </div>

                {/* Bottom: Title */}
                <div className="z-10">
                  <h3 className="max-w-[380px] text-22 leading-120 font-medium text-white md:text-24 lg:text-28">
                    <span className="hover-text lineHover">{a.title}</span>
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
