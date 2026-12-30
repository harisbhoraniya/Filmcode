import { site, socials } from "@/config/site"
import Link from "next/link"

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Expertise", href: "/services" },
  { label: "Selected Work", href: "/work" },
  { label: "Contact", href: "/contact" },
]

export default function StudioFooter({
  children,
}: {
  children?: React.ReactNode
}) {
  return (
    <footer
      data-footer
      className="overflow-hidden px-[9vw] pt-[clamp(4rem,9.8vw,12rem)]"
    >
      <div className="grid gap-12 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-5">
          <div className="mb-5 text-[clamp(1.75rem,4vw,3rem)] leading-none font-bold tracking-tight">
            Pyramid
          </div>
          <p className="text-lg font-semibold tracking-tight">
            Pyramid Studio7®
          </p>
          <p className="mt-1 text-base font-medium text-[var(--fg)]">
            Creating Worlds. Telling Stories.
          </p>
          <p className="mt-4 max-w-[30ch] text-base leading-relaxed text-[var(--studio-muted)]">
            An independent production design studio bringing creative visions to
            life through art direction, set design and cinematic storytelling.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:col-span-6 md:col-start-6 md:grid-cols-3 md:gap-x-12">
          <div>
            <p className="mb-4 text-xs font-semibold tracking-widest text-[var(--studio-muted)] uppercase">
              EXPLORE
            </p>
            <ul className="flex flex-col gap-2.5 text-base">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-opacity hover:opacity-70"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold tracking-widest text-[var(--studio-muted)] uppercase">
              GET IN TOUCH
            </p>
            <ul className="flex flex-col gap-2.5 text-base text-[var(--studio-muted)]">
              <li className="text-[var(--fg)]">Mumbai, India</li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all transition-colors hover:text-[var(--fg)]"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone.replaceAll(" ", "")}`}
                  className="transition-colors hover:text-[var(--fg)]"
                >
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold tracking-widest text-[var(--studio-muted)] uppercase">
              FOLLOW OUR JOURNEY
            </p>
            <ul className="space-y-2.5">
              {socials.map((name) => (
                <li key={name}>
                  <a
                    href={`https://${name.toLowerCase()}.com`}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor
                    className="inline-block transition-opacity hover:opacity-70"
                  >
                    {name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-base font-semibold md:col-span-1 md:col-start-12 md:justify-self-end">
          © 2026
        </p>
      </div>

      <div className="mt-16 flex flex-col gap-3 pb-6 text-sm text-[var(--studio-muted)] sm:flex-row sm:items-center sm:justify-between">
        <span>Designed with imagination.</span>
        <span>© 2026 Pyramid Arts. All Rights Reserved.</span>
      </div>
      <div className="w-full overflow-hidden text-center text-[21vw] leading-[0.82] font-semibold tracking-tighter select-none">
        <div className="translate-y-[25%]">{children ?? "Pyramid"}</div>
      </div>
    </footer>
  )
}
