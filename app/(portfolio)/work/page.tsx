import Image from "next/image"
import Link from "next/link"
import { projects } from "@/config/portfolio"

export const metadata = { title: "Selected work | Pyramid Studio7" }
export default function Page() {
  return (
    <>
      <h1 className="text-[clamp(3rem,9vw,9rem)] leading-none font-medium tracking-tighter">
        Selected work
      </h1>
      <div className="mt-12 grid gap-x-5 gap-y-14 sm:grid-cols-2">
        {projects.map((item) => (
          <Link className="group" key={item.slug} href={`/work/${item.slug}`}>
            <div className="relative aspect-[4/3] overflow-clip rounded-20">
              <Image
                fill
                src={item.wideImg}
                sizes="(max-width: 640px) 100vw, 50vw"
                alt=""
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-5">{item.client + " · " + item.year}</p>
            <h2 className="mt-2 text-2xl leading-tight font-medium sm:text-4xl">
              {item.title}
            </h2>
          </Link>
        ))}
      </div>
    </>
  )
}
