import { site } from "@/config/site"
export const metadata = { title: "Contact | Pyramid Studio7" }
export default function Page() {
  return (
    <section className="min-h-[74svh] px-6 pt-36 pb-24 sm:px-10">
      <h1 className="text-[clamp(3rem,9vw,9rem)] leading-none font-medium tracking-tighter">
        Get in touch
      </h1>
      <div className="mt-16 grid gap-10 border-t border-[var(--line)] pt-8 md:grid-cols-2">
        <div>
          <h2 className="text-3xl">{site.name}</h2>
          <p className="mt-2 text-[var(--studio-muted)]">Mumbai, India</p>
        </div>
        <div className="flex min-w-0 flex-col items-start gap-4 text-[clamp(1rem,2.6vw,3rem)] tracking-tight">
          <a
            className="break-all hover:underline"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
          <a
            href={`tel:${site.phone.replaceAll(" ", "")}`}
            className="hover:underline"
          >
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
