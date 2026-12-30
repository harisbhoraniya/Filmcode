import Image from "next/image"
import Link from "next/link"
import { projects } from "@/config/portfolio"
import ProjectShowcaseGrid from "@/components/sections/ProjectShowcaseGrid"
import PageReveal from "@/components/animations/PageReveal"

import { notFound } from "next/navigation"

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}
async function getItem(params: Props["params"]) {
  const { slug } = await params
  return projects.find((item) => item.slug === slug) ?? notFound()
}
export async function generateMetadata({ params }: Props) {
  const item = await getItem(params)
  return { title: item.title + " | Pyramid Studio7", description: item.tagline }
}
export default async function Page({ params }: Props) {
  const item = await getItem(params)
  return (
    <article>
      <Link href="/work" className="hover:underline">
        ← Selected work
      </Link>
      <PageReveal>
        <h1
          data-reveal
          className="mt-8 max-w-[20ch] text-[clamp(2.5rem,6vw,6rem)] leading-[1.06] font-medium tracking-tighter"
        >
          {item.title}
        </h1>
        <p data-reveal className="my-6 text-lg">
          {item.client + " · " + item.year}
        </p>
        <p data-reveal className="mb-6 text-2xl">
          {item.tagline}
        </p>
        <div
          data-reveal
          className="relative aspect-[4/3] overflow-clip rounded-20 sm:aspect-video"
        >
        <Image
          src={item.wideImg}
          alt={item.title}
          fill
          sizes="100vw"
          className="object-cover"
          loading="eager"
        />
      </div>
      <ul className="mt-8 flex flex-wrap gap-3">
        {item.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-line-1 px-4 py-1">
            {tag}
          </li>
        ))}
      </ul>
      </PageReveal>
      {item.subProjects && item.subProjects.length > 0 && (
        <ProjectShowcaseGrid
          items={item.subProjects}
          heading="Related Projects"
          groupByCategory={item.slug === "concept-art"}
        />
      )}
    </article>
  )
}
