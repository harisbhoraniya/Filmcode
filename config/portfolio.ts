export type Project = {
  slug: string
  title: string
  client: string
  year: string
  tagline: string
  tags: string[]
  wideImg: string
  portraitImg: string
}
export const projects: Project[] = [
  {
    slug: "gallige-show",
    title: "Gallige Show",
    client: "Gridline inc.",
    year: "2026",
    tagline: "Digital identity for modern architecture.",
    tags: ["Architecture", "Digital Identity", "Art Direction"],
    wideImg: "/assets/img/projects/wide/1.webp",
    portraitImg: "/assets/img/projects/portraits/1.webp",
  },
  {
    slug: "zinut-lekler",
    title: "Zinut Lekler",
    client: "Maison Veyra",
    year: "2026",
    tagline: "Fashion identity with editorial direction.",
    tags: ["Fashion", "Brand Identity", "Campaign"],
    wideImg: "/assets/img/projects/wide/2.webp",
    portraitImg: "/assets/img/projects/portraits/2.webp",
  },
  {
    slug: "simplific",
    title: "Simplific",
    client: "Novera Systems",
    year: "2026",
    tagline: "Intuitive SaaS interface built for simplicity.",
    tags: ["SaaS", "Product Design", "UI/UX"],
    wideImg: "/assets/img/projects/wide/3.webp",
    portraitImg: "/assets/img/projects/portraits/3.webp",
  },
  {
    slug: "jaddame-plith",
    title: "Jaddame Plith",
    client: "Atelier North",
    year: "2025",
    tagline: "Creative portfolio with immersive interactions.",
    tags: ["Creative Studio", "Portfolio", "Web Design"],
    wideImg: "/assets/img/projects/wide/4.webp",
    portraitImg: "/assets/img/projects/portraits/4.webp",
  },
]

interface Article {
  slug: string
  date: string
  title: string
  image: string
}

export const articles: Article[] = [
  {
    slug: "digital-product-details",
    date: "February 20, 2026",
    title: "The Details That Shape Great Digital Products",
    image: "/assets/img/blogPosts/1.webp",
  },
  {
    slug: "simplicity-in-design",
    date: "March 31, 2026",
    title: "Why Simplicity Is the Hardest Design Decision",
    image: "/assets/img/blogPosts/2.webp",
  },
  {
    slug: "concept-to-launch",
    date: "May 04, 2026",
    title: "From Concept to Launch: Our Creative Process",
    image: "/assets/img/blogPosts/4.webp",
  },
  {
    slug: "behind-the-process",
    date: "May 18, 2026",
    title: "Making Ideas Work: A Look Behind the Process",
    image: "/assets/img/blogPosts/3.webp",
  },
]
