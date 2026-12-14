import Marquee from "@/components/animations/Marquee"

function MarqueeRow({
  speed,
  direction,
}: {
  speed: number
  direction: "left" | "right"
}) {
  const unit = (
    <>
      <div className="text-100 leading-120 font-medium -tracking-4 whitespace-nowrap md:text-120 lg:text-200">
        Creating Worlds.
      </div>
      <div className="relative mx-6 flex size-8 shrink-0 items-center justify-center text-current sm:mx-10 md:size-12">
        <div className="w-full border-3 border-current md:border-4"></div>
        <div className="absolute w-full rotate-90 border-3 border-current md:border-4"></div>
      </div>

      <div className="text-100 leading-120 font-medium -tracking-4 whitespace-nowrap md:text-120 lg:text-200">
        Telling Stories.
      </div>
      <div className="relative mx-6 flex size-8 shrink-0 items-center justify-center text-current sm:mx-10 md:size-12">
        <div className="w-full border-3 border-current md:border-4"></div>
        <div className="absolute w-full rotate-90 border-3 border-current md:border-4"></div>
      </div>

      <div className="text-100 leading-120 font-medium -tracking-4 whitespace-nowrap md:text-120 lg:text-200">
        Pyramid Studio7
      </div>
      <div className="relative mx-6 flex size-8 shrink-0 items-center justify-center text-current sm:mx-10 md:size-12">
        <div className="w-full border-3 border-current md:border-4"></div>
        <div className="absolute w-full rotate-90 border-3 border-current md:border-4"></div>
      </div>
    </>
  )

  return (
    <Marquee direction={direction} speed={speed} repeatCount={5}>
      {unit}
    </Marquee>
  )
}
export default function MarqueeBanner() {
  return (
    <div className="pointer-events-none overflow-hidden pt-section-sm pb-section-md opacity-15 select-none md:-space-y-2">
      {/* Marquee 1: Leftward, speed 120 */}
      <MarqueeRow speed={120} direction="left" />

      {/* Marquee 2: Rightward, speed 160 */}
      <MarqueeRow speed={160} direction="right" />
    </div>
  )
}
