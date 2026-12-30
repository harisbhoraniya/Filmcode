import Image from "next/image"
import Link from "next/link"
import { articles } from "@/config/portfolio"
import PageReveal from "@/components/animations/PageReveal"

export const metadata = { title: "Our news | Pyramid Studio7" }
export default function Page() {
  return (
    <>
      <Link href="/" className="mb-8 inline-block hover:underline">
        ← Home
      </Link>
      <PageReveal>
        <h1
          data-reveal
          className="text-[clamp(3rem,9vw,9rem)] leading-none font-medium tracking-tighter"
        >
          Our news
        </h1>
        <div className="mt-12 grid gap-x-5 gap-y-14 sm:grid-cols-2">
          {articles.map((item) => (
            <Link
              className="group"
              data-reveal
              key={item.slug}
              href={`/blog/${item.slug}`}
            >
            <div className="relative aspect-[4/3] overflow-clip rounded-20">
              <Image
                fill
                src={item.image}
                sizes="(max-width: 640px) 100vw, 50vw"
                alt=""
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-5">{item.date}</p>
            <h2 className="mt-2 text-2xl leading-tight font-medium sm:text-4xl">
              {item.title}
            </h2>
          </Link>
        ))}
      </div>
      </PageReveal>
    </>
  )
}
