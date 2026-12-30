import AnimationController from "@/components/animations/AnimationController"
import AboutSection from "@/components/sections/AboutSection"
import CtaSection from "@/components/sections/CtaSection"
export const metadata = { title: "About | Pyramid Studio7" }
export default function Page() {
  return (
    <div className="plinth bg-white text-dark-1 dark:bg-dark-2 dark:text-white">
      <AnimationController />
      <AboutSection />
      <CtaSection />
    </div>
  )
}
