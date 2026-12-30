import Link from "next/link"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { site } from "@/config/site"

export const metadata = {
  title: site.name,
  description: "Film production design and art direction in Mumbai.",
}

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="studio min-h-svh bg-[var(--bg)] text-[var(--fg)]">
      <Header />
      <div className="px-[9vw] pt-24 sm:pt-32">
        <Link href="/" className="inline-block hover:underline">
          ← Home
        </Link>
      </div>
      {children}
      <Footer />
    </div>
  )
}
