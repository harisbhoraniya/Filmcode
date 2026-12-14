import Header from "@/components/layout/StudioHeader"
import Footer from "@/components/layout/StudioFooter"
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
      {children}
      <Footer />
    </div>
  )
}
