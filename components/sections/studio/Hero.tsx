import { services } from "@/config/home3"
import Link from "next/link"

export default function Hero() {
  return (
    <section
      className="relative px-5 pt-[110px] pb-10 sm:px-10"
      style={{
        background:
          "radial-gradient(ellipse 60% 55% at 45% 25%, var(--glow), transparent 70%)",
      }}
    >
      <div className="grid min-h-[620px] grid-cols-2 gap-y-10 md:grid-cols-4">
        <p className="col-span-2 text-[15px] leading-5 text-[var(--studio-muted)] uppercase md:col-span-1">
          Based in Mumbai
          <br />
          India
        </p>
        <span aria-hidden className="hidden md:block" />
        <ul className="col-span-1 text-[16px] leading-[27px] font-medium sm:text-[19px]">
          {services.map((s) => (
            <li key={s.n}>{s.title}</li>
          ))}
        </ul>
        <span className="justify-self-end text-[26px] font-medium tracking-tight">
          2008-26©
        </span>
        <div className="col-span-2 col-start-1 mt-24 grid grid-cols-subgrid md:col-start-3 md:mt-[200px]">
          <div className="col-span-2">
            <h2 className="mb-3 text-2xl font-medium tracking-tight">
              We Create Worlds Beyond Imagination.
            </h2>
            <p className="max-w-[38ch] text-xl leading-[30px] text-[var(--studio-muted)]">
              Every great story deserves a distinctive visual identity. At
              Pyramid Studio7, we transform creative ideas into immersive visual
              experiences through innovative production design, artistic
              direction and thoughtful storytelling. From films and commercials
              to creative visual projects, we bring imagination to life through
              design, detail and artistic excellence.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#111] py-1 pr-4 pl-1 text-lg font-semibold text-white"
            >
              <span
                aria-hidden
                className="size-[30px] rounded-full bg-gradient-to-br from-[#caa07a] to-[#5b3a29]"
              />
              Let&apos;s Talk{" "}
              <i className="ml-1 size-[7px] rounded-full bg-white" />
            </Link>
          </div>
        </div>
      </div>
      <h1 className="mt-16 grid grid-cols-1 text-[16vw] leading-[0.85] font-bold tracking-[-0.05em] md:grid-cols-2 md:text-[10vw]">
        <span>PYRAMID</span>
        <span>Studio7®</span>
      </h1>
    </section>
  )
}
