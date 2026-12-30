import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="plinth bg-white text-dark-1 dark:bg-dark-2 dark:text-white">
      <Header />
      <main className="container pt-24 pb-24 sm:pt-32">{children}</main>
      <Footer />
    </div>
  )
}
