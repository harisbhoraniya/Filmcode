import AnimationController from "@/components/animations/AnimationController"
import ServicesSection from "@/components/sections/ServicesSection"
import CtaSection from "@/components/sections/CtaSection"
export const metadata = { title: "Services | Pyramid Studio7" }
export default function Page() {
  return (
    <div className="plinth bg-white text-dark-1 dark:bg-dark-2 dark:text-white">
      <AnimationController />
      <ServicesSection />
      <CtaSection />
    </div>
  )
}
