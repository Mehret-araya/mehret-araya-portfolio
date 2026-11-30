export interface Links {
  github?: string
  live?: string
}

export interface Project {
  slug: string
  name: string
  category: 'Web' | 'AI' | 'Backend'
  summary: string
  problem?: string
  built: string[]
  stack: string[]
  role?: string
  challenge?: string
  limitations?: string
  links: Links
  images: {
    cover?: string
    gallery: { src: string; alt: string; caption?: string }[]
  }
  featured: boolean
  order: number
}

export interface Experience {
  role: string
  company: string
  type: 'Paid' | 'Unpaid' | 'Volunteer'
  location: 'Remote' | 'On-site' | 'Hybrid'
  start: string
  end: string
  bullets: string[]
  tags: string[]
  link?: string
}

export interface SkillGroup {
  title: string
  skills: string[]
}

export interface Education {
  degree: string
  school: string
  start: string
  end: string
  expected: boolean
}

export interface Certification {
  name: string
  issuer: string
  url?: string
}

export interface Social {
  label: 'GitHub' | 'LinkedIn' | 'Email' | 'Instagram' | 'X'
  href: string
}

export interface Profile {
  name: string
  headline: string
  intro: string
  email: string
  cvPath: string
  photo?: string
  available: boolean
  socials: Social[]
}
