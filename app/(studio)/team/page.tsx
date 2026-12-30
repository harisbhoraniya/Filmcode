import Link from "next/link"
import { Button } from "@/components/ui/button"
import PageReveal from "@/components/animations/PageReveal"
export const metadata = { title: "Team | Pyramid Studio7" }
export default function Page() {
  return (
    <section className="min-h-[74svh] px-6 pt-36 pb-24 sm:px-10">
      <PageReveal>
        <h1
          data-reveal
          className="text-[clamp(3rem,9vw,9rem)] leading-none font-medium tracking-tighter"
        >
          Our team
        </h1>
        <div
          data-reveal
          className="mt-16 border-t border-[var(--line)] pt-8 md:grid md:grid-cols-2"
        >
        <h2 className="text-4xl tracking-tight">Sandeep Shelar</h2>
        <div className="mt-6 text-xl md:mt-0">
          <p>Founder and film production designer</p>
          <p className="mt-4 max-w-prose text-[var(--studio-muted)]">
            Based in Mumbai, Sandeep has spent over two decades designing sets
            and environments for films and commercials. He founded Pyramid Arts
            in 2008.
          </p>
          <Button asChild className="mt-8 rounded-full">
            <Link href="/about">About the studio →</Link>
          </Button>
        </div>
      </div>
      </PageReveal>
    </section>
  )
}
