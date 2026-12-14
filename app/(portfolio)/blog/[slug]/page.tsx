import Image from "next/image"
import Link from "next/link"
import { articles } from "@/config/portfolio"

import { notFound } from "next/navigation"

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}
async function getItem(params: Props["params"]) {
  const { slug } = await params
  return articles.find((item) => item.slug === slug) ?? notFound()
}
export async function generateMetadata({ params }: Props) {
  const item = await getItem(params)
  return { title: item.title + " | Pyramid Studio7" }
}
export default async function Page({ params }: Props) {
  const item = await getItem(params)
  return (
    <article>
      <Link href="/blog" className="hover:underline">
        ← Our news
      </Link>
      <h1 className="mt-8 max-w-[20ch] text-[clamp(2.5rem,6vw,6rem)] leading-[1.06] font-medium tracking-tighter">
        {item.title}
      </h1>
      <p className="my-6 text-lg">{item.date}</p>

      <div className="relative aspect-[4/3] overflow-clip rounded-20 sm:aspect-video">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="100vw"
          className="object-cover"
          loading="eager"
        />
      </div>
    </article>
  )
}
