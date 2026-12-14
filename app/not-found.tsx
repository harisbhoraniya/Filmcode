import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-dark-1 dark:bg-dark-2 dark:text-white">
      <h1 className="mb-4 text-80 leading-none font-medium -tracking-4 md:text-120">
        404
      </h1>
      <p className="mb-8 text-16 opacity-60 md:text-18">Page not found</p>
      <Link
        href="/"
        className="rounded-full bg-dark-1 px-6 py-3 text-14 font-medium text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-dark-1"
      >
        Return Home
      </Link>
    </div>
  )
}
