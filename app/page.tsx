import Preloader from "@/components/animations/Preloader"
import CustomCursor from "@/components/animations/CustomCursor"
import AnimationController from "@/components/animations/AnimationController"
import Header from "@/components/layout/Header"
import HeroSection from "@/components/sections/HeroSection"
import AboutSection from "@/components/sections/AboutSection"
import PortfolioSection from "@/components/sections/PortfolioSection"
import ServicesSection from "@/components/sections/ServicesSection"
import ProcessSection from "@/components/sections/ProcessSection"
import MarqueeBanner from "@/components/sections/MarqueeBanner"
import BlogSection from "@/components/sections/BlogSection"
import CtaSection from "@/components/sections/CtaSection"
import Footer from "@/components/layout/Footer"

export default function Home() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <AnimationController />

      <div className="plinth relative min-h-screen bg-white text-dark-1 transition-colors duration-400 selection:bg-black selection:text-white dark:bg-dark-2 dark:text-white dark:selection:bg-white dark:selection:text-black">
        <Header />

        <main id="top" className="bg-white dark:bg-dark-2">
          <HeroSection />
          <AboutSection />
          <PortfolioSection />
          <ServicesSection />
          <ProcessSection />
          {/* <MarqueeBanner /> */}
          {/* <BlogSection /> */}
          <CtaSection />
          <Footer />
        </main>
      </div>
    </>
  )
}
