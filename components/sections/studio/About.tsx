import Reveal from "@/components/ui/Reveal"

export default function About({
  standalone = false,
}: {
  standalone?: boolean
}) {
  const Heading = standalone ? "h1" : "h2"
  return (
    <section className="px-10 py-40">
      <Reveal>
        <p className="mb-4 text-lg text-[var(--studio-muted)]">
          Sandeep Shelar — Film Production Designer | Founder, Pyramid Studio7
        </p>
        <Heading className="max-w-[28ch] text-[clamp(28px,3.6vw,56px)] leading-[1.1] font-medium tracking-tight">
          Sandeep Shelar is a Mumbai-based Film Production Designer with over
          two decades of experience in the film industry.
        </Heading>
        <p className="mt-10 max-w-[54ch] text-xl leading-[30px] text-[var(--studio-muted)]">
          An alumnus of Sir J. J. School of Applied Art and L. S. Raheja School
          of Art, he began his career in 2001 with Sumit Basu at Acropolis and
          established his own production design studio, Pyramid Arts, in 2008.
        </p>
        <p className="mt-6 max-w-[54ch] text-xl leading-[30px] text-[var(--studio-muted)]">
          Driven by his appreciation of nature, emotions and human experiences,
          Sandeep creates distinctive visual worlds that bring cinematic stories
          to life. His notable film credits include Kis Kisko Pyaar Karoon,
          Welcome Back, Hunterrr, Bombay Talkies and Aiyyaa. He was also
          recognised for his outstanding work on the award-winning film Tokri,
          produced by Studio Eeksaurus. His notable work includes Berlin, which
          earned a Production Design nomination at the 10th FOI Online Awards
          (FOIOA).
        </p>
      </Reveal>
    </section>
  )
}
