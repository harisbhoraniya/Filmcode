import Link from "next/link"
import ThemeSwitch from "@/components/layout/ThemeSwitch"
import Footer from "@/components/layout/Footer"
export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="plinth bg-white text-dark-1 dark:bg-dark-2 dark:text-white">
      <header className="container flex flex-wrap items-center justify-between gap-4 py-5 font-medium">
        <Link href="/">Pyramid Studio7</Link>
        <nav className="flex items-center gap-4 text-sm sm:gap-7 sm:text-base">
          <Link href="/work">Work</Link>
          <Link href="/blog">News</Link>
          <Link href="/home-3">Studio</Link>
          <ThemeSwitch />
        </nav>
      </header>
      <main className="container pt-12 pb-24 sm:pt-24">{children}</main>
      <Footer />
    </div>
  )
}
