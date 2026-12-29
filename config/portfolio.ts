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
    slug: "concept-art",
    title: "Concept Art",
    client: "Pyramid Studio7",
    year: "2026",
    tagline: "Visualizing worlds before they are built.",
    tags: ["Concept Art", "Illustration", "Pre-Production"],
    wideImg: "/assets/img/projects/custom/concept-art.jpg",
    portraitImg: "/assets/img/projects/custom/concept-art.jpg",
  },
  {
    slug: "berlin",
    title: "Berlin",
    client: "ZEE5 Original",
    year: "2024",
    tagline: "Espionage thriller set in 1990s New Delhi.",
    tags: ["Feature Film", "Production Design", "Set Design"],
    wideImg: "/assets/img/projects/custom/berlin.jpg",
    portraitImg: "/assets/img/projects/custom/berlin.jpg",
  },
  {
    slug: "miniature",
    title: "Miniature",
    client: "Pyramid Studio7",
    year: "2026",
    tagline: "Handcrafted scale models with cinematic precision.",
    tags: ["Miniature", "Scale Model", "Art Direction"],
    wideImg: "/assets/img/projects/custom/miniature.jpg",
    portraitImg: "/assets/img/projects/custom/miniature.jpg",
  },
  {
    slug: "reality-show-traitors",
    title: "Reality Show (Traitors)",
    client: "Prime Video",
    year: "2025",
    tagline: "Grand palace set design for high-stakes reality.",
    tags: ["Reality Show", "Set Design", "Architecture"],
    wideImg: "/assets/img/projects/custom/traitors.jpg",
    portraitImg: "/assets/img/projects/custom/traitors.jpg",
  },
  {
    slug: "short-film-tokari",
    title: "Short Film (Tokari)",
    client: "Pyramid Studio7",
    year: "2025",
    tagline: "Intricate miniature streetscapes for storytelling.",
    tags: ["Short Film", "Miniature", "Art Direction"],
    wideImg: "/assets/img/projects/custom/tokari.jpg",
    portraitImg: "/assets/img/projects/custom/tokari.jpg",
  },
  {
    slug: "tvc-dhan",
    title: "TVC (Dhan)",
    client: "Dhan",
    year: "2025",
    tagline: "Commercial set design for modern trading.",
    tags: ["TVC", "Commercial", "Set Design"],
    wideImg: "/assets/img/projects/custom/dhan.jpg",
    portraitImg: "/assets/img/projects/custom/dhan.jpg",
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
