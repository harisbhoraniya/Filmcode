"use client"
import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { services } from "@/config/home3"

export default function Services({
  standalone = false,
}: {
  standalone?: boolean
}) {
  const Heading = standalone ? "h1" : "h2"
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="px-5 py-32 sm:px-10">
      <Heading className="text-[clamp(40px,6vw,96px)] font-medium tracking-[-0.04em]">
        Things We Create.{" "}
        <sup className="align-top text-[0.3em]">({services.length})</sup>
      </Heading>
      <p className="mt-6 max-w-[42ch] text-xl leading-[30px] text-[var(--studio-muted)]">
        We turn imagination into cinematic experiences through production
        design, art direction and creative storytelling.
      </p>
      <ul className="mt-20 border-t border-[var(--line)]">
        {services.map((s, i) => (
          <li key={s.n} className="border-b border-[var(--line)]">
            <button
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-baseline justify-between gap-3 py-6 text-left sm:gap-6"
            >
              <span className="text-sm text-[var(--studio-muted)] sm:text-lg">
                Service {s.n}.
              </span>
              <span className="min-w-0 flex-1 text-[clamp(18px,3vw,48px)] font-medium tracking-tight break-words">
                {s.title}
              </span>
              <span className="text-lg">{open === i ? "Close" : "Open"}</span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 pb-10 md:grid-cols-2">
                    <p className="max-w-[36ch] text-xl leading-[30px]">
                      {s.text}
                    </p>
                    <div>
                      <p className="mb-3 text-[var(--studio-muted)]">
                        Subservices
                      </p>
                      <ul className="text-xl">
                        {s.subs.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
    </section>
  )
}
