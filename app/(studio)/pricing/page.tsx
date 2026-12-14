import Link from "next/link"
import { Button } from "@/components/ui/button"
export const metadata = { title: "Pricing | Pyramid Studio7" }
export default function Page() {
  return (
    <section className="min-h-[74svh] px-6 pt-36 pb-24 sm:px-10">
      <h1 className="text-[clamp(3rem,9vw,9rem)] leading-none font-medium tracking-tighter">
        Pricing
      </h1>
      <p className="mt-12 max-w-[32ch] text-3xl tracking-tight">
        Tell us what you’re planning.
      </p>
      <p className="mt-4 max-w-[48ch] text-xl text-[var(--studio-muted)]">
        For a project estimate, send the studio your brief, shoot dates,
        locations and the sets or props you’ll need.
      </p>
      <Button asChild className="mt-8 rounded-full">
        <Link href="/contact">Request an estimate →</Link>
      </Button>
    </section>
  )
}
