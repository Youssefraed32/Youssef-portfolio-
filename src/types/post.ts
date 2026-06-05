export interface Post {
  id: string
  title: string
  slug: string
  excerpt: string
  body: string
  cover_image: string | null
  published: boolean
  published_at: string
  created_at: string
}
