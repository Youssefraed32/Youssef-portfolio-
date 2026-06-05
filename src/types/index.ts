export interface HeroRow {
  id: number
  name: string
  tagline: string
  subtitle: string
  profile_image: string | null
  cv_url: string | null
  updated_at: string
}

export interface AboutRow {
  id: number
  bio: string
  profile_image: string | null
  updated_at: string
}

export interface StatementRow {
  id: number
  content: string
  updated_at: string
}

export interface ProjectRow {
  id: string
  title: string
  description: string
  tags: string[] | null
  image_url: string | null
  image_urls: string[] | null
  live_url: string | null
  github_url: string | null
  display_order: number
  created_at: string
}

export interface ExperienceRow {
  id: string
  company: string
  role: string
  start_date: string | null
  end_date: string | null
  description: string
  logo_url: string | null
  image_urls: string[] | null
  display_order: number
}

export interface EducationRow {
  id: string
  institution: string
  degree: string
  field: string | null
  location: string | null
  start_year: number | null
  end_year: number | null
  logo_url: string | null
  display_order: number
}

export interface SkillRow {
  id: string
  name: string
  category: string | null
  icon_url: string | null
  display_order: number
}

export interface CertificationRow {
  id: string
  name: string
  issuer: string
  issued_date: string | null
  description: string | null
  image_url: string | null
  cert_url: string | null
  display_order: number
}

export interface ContactRow {
  id: number
  email: string
  phone: string | null
  linkedin: string | null
  github: string | null
  updated_at: string
}
