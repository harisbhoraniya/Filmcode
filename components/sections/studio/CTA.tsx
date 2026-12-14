import Link from "next/link"
import Reveal from "@/components/ui/Reveal"

export default function CTA() {
  return (
    <section className="border-t border-[var(--line)] px-10 py-32">
      <Reveal>
        <p className="mb-4 text-sm font-medium tracking-widest text-[var(--studio-muted)] uppercase">
          HAVE A STORY TO TELL?
        </p>
        <h2 className="max-w-[20ch] text-[clamp(32px,4.5vw,68px)] leading-[1.08] font-medium tracking-tight">
          Let&apos;s Create Something Extraordinary.
        </h2>
        <p className="mt-6 max-w-[46ch] text-xl leading-[30px] text-[var(--studio-muted)]">
          Have a vision, a script or an exciting project? Let&apos;s bring your
          ideas to life through creative production design, artistic vision and
          cinematic storytelling.
        </p>
        <Link
          href="/contact"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#111] py-2 pr-5 pl-5 text-lg font-semibold text-white"
        >
          Let&apos;s Talk{" "}
          <i className="ml-1 size-[7px] rounded-full bg-white" />
        </Link>
      </Reveal>
    </section>
  )
}
