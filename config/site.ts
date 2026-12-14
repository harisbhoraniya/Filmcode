export type NavItem = { label: string; href: string }

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Pyramid Studio7", href: "/home-3" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Team", href: "/team" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
]

export const site = {
  name: "Pyramid Studio7",
  email: "sandeepshelar_10@yahoo.com",
  phone: "+91 97695 37788",
}

export const socials = ["Instagram", "LinkedIn"] as const
