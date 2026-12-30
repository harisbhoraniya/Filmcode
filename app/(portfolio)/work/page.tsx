import Link from "next/link"
import { projects } from "@/config/portfolio"
import WorkGrid from "@/components/sections/WorkGrid"

export const metadata = { title: "Selected work | Pyramid Studio7" }
export default function Page() {
  return (
    <>
      <Link href="/" className="mb-8 inline-block hover:underline">
        ← Home
      </Link>
      <WorkGrid projects={projects} />
    </>
  )
}
