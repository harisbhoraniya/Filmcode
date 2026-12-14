import Image from "next/image"
import Link from "next/link"
import { projects, type Project } from "@/config/portfolio"

const ghost = projects.map((p) => p.title).join(" + ")

function Panel({ p, i }: { p: Project; i: number }) {
  return (
    <section
      className="sticky top-0 h-screen overflow-hidden text-white"
      style={{ zIndex: i }}
    >
      <Image
        fill
        src={p.wideImg}
        alt=""
        className="-z-10 object-cover brightness-65"
        sizes="100vw"
      />
      <Link
        href={`/work/${p.slug}`}
        aria-label={p.title}
        className="absolute inset-0 z-10"
      />
      <p className="absolute inset-x-0 top-[100px] mx-auto max-w-[22ch] text-center text-[15px] leading-5 font-semibold">
        {p.tagline}
      </p>
      <div className="absolute inset-x-[9vw] top-[32%] flex -translate-y-1/2 items-center justify-between text-[15px] uppercase xl:top-1/2">
        <span>
          <span className="opacity-60">Client</span>{" "}
          <b className="font-semibold">{p.client}</b>
        </span>
        <span>
          <span className="opacity-60">Year</span>{" "}
          <b className="font-semibold">{p.year}</b>
        </span>
      </div>
      <h3 className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[clamp(48px,7vw,112px)] font-medium tracking-[-0.04em]">
        {p.title}
      </h3>
      <p className="absolute inset-x-0 bottom-12 flex flex-wrap justify-center gap-3 text-[15px] font-semibold uppercase">
        {p.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </p>
    </section>
  )
}

export default function Projects() {
  return (
    <>
      <section
        aria-label="Selected projects"
        className="relative flex h-screen items-center justify-center overflow-hidden"
      >
        <div
          aria-hidden
          className="absolute inset-0 flex flex-col justify-around text-[12vw] leading-none font-medium tracking-tighter text-black/[0.06] dark:text-white/[0.08]"
        >
          {[0, 1, 2, 3].map((r) => (
            <div
              key={r}
              className={`flex w-max whitespace-nowrap ${r % 2 ? "animate-[marquee_60s_linear_infinite_reverse]" : "animate-[marquee_60s_linear_infinite]"}`}
            >
              <span className="pr-[3vw]">{ghost} + </span>
              <span className="pr-[3vw]">{ghost} + </span>
            </div>
          ))}
        </div>
        <div
          className="relative h-[60vh] w-[min(52vw,1000px)] -rotate-1 rounded-[28px]"
          style={{ background: `center / cover url(${projects[0].wideImg})` }}
        />
      </section>
      {projects.map((p, i) => (
        <Panel key={p.slug} p={p} i={i} />
      ))}
    </>
  )
}
