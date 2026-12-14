import About from "@/components/sections/studio/About"
import CTA from "@/components/sections/studio/CTA"
export const metadata = { title: "About | Pyramid Studio7" }
export default function Page() {
  return (
    <>
      <About standalone />
      <CTA />
    </>
  )
}
