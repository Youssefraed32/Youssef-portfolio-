'use client'
import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import type { Post } from '@/types/post'

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

interface PostFormProps {
  mode: 'new' | 'edit'
}

type FormState = {
  title: string
  slug: string
  excerpt: string
  body: string
  cover_image: string
  published: boolean
}

const empty: FormState = {
  title: '',
  slug: '',
  excerpt: '',
  body: '',
  cover_image: '',
  published: false,
}

export default function AdminPostForm({ mode }: PostFormProps) {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [form, setForm] = useState<FormState>(empty)
  const [slugEdited, setSlugEdited] = useState(false)
  const [loading, setLoading] = useState(mode === 'edit')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (mode !== 'edit' || !id) return

    supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data, error: fetchErr }) => {
        if (fetchErr || !data) {
          setError('Post not found.')
        } else {
          const p = data as Post
          setForm({
            title: p.title,
            slug: p.slug,
            excerpt: p.excerpt ?? '',
            body: p.body ?? '',
            cover_image: p.cover_image ?? '',
            published: p.published,
          })
          setSlugEdited(true)
        }
        setLoading(false)
      })
  }, [mode, id])

  function handleTitleChange(e: ChangeEvent<HTMLInputElement>) {
    const title = e.target.value
    setForm(prev => ({
      ...prev,
      title,
      slug: slugEdited ? prev.slug : slugify(title),
    }))
  }

  function handleSlugChange(e: ChangeEvent<HTMLInputElement>) {
    setSlugEdited(true)
    setForm(prev => ({ ...prev, slug: e.target.value }))
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value, type } = e.target
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSaving(true)

    const payload = {
      title: form.title,
      slug: form.slug,
      excerpt: form.excerpt || null,
      body: form.body || null,
      cover_image: form.cover_image || null,
      published: form.published,
      ...(form.published ? { published_at: new Date().toISOString() } : {}),
    }

    let err: { message: string } | null = null

    if (mode === 'edit' && id) {
      const result = await supabase.from('posts').update(payload).eq('id', id)
      err = result.error
    } else {
      const result = await supabase.from('posts').insert(payload)
      err = result.error
    }

    if (err) {
      setError(err.message)
      setSaving(false)
      return
    }

    navigate('/admin/dashboard')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <p className="text-[15px] text-white/40 font-light">Loading…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f0]">
      {/* Header */}
      <header className="border-b border-white/[0.06] px-6 md:px-12 h-16 flex items-center justify-between max-w-[1100px] mx-auto">
        <p className="text-[13px] tracking-[0.18em] uppercase text-white/50 font-light">
          YR / {mode === 'new' ? 'New Post' : 'Edit Post'}
        </p>
        <button
          onClick={() => navigate('/admin/dashboard')}
          className="text-[13px] tracking-[0.12em] uppercase text-white/40 font-light
                     hover:text-white transition-colors duration-300"
        >
          ← Back
        </button>
      </header>

      <main className="max-w-[700px] mx-auto px-6 md:px-12 py-16">
        <h1 className="text-[clamp(28px,4vw,48px)] font-light tracking-tight text-white mb-12">
          {mode === 'new' ? 'New post' : 'Edit post'}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          {/* Title */}
          <Field label="Title">
            <input
              type="text"
              name="title"
              required
              value={form.title}
              onChange={handleTitleChange}
              className={inputClass}
              placeholder="Post title"
            />
          </Field>

          {/* Slug */}
          <Field label="Slug">
            <input
              type="text"
              name="slug"
              required
              value={form.slug}
              onChange={handleSlugChange}
              className={inputClass}
              placeholder="post-slug"
            />
          </Field>

          {/* Excerpt */}
          <Field label="Excerpt">
            <textarea
              name="excerpt"
              rows={3}
              value={form.excerpt}
              onChange={handleChange}
              className={`${inputClass} resize-none`}
              placeholder="Short summary…"
            />
          </Field>

          {/* Body */}
          <Field label="Body (Markdown)">
            <textarea
              name="body"
              rows={14}
              value={form.body}
              onChange={handleChange}
              className={`${inputClass} resize-y font-mono text-[14px]`}
              placeholder="Write in Markdown…"
            />
          </Field>

          {/* Cover image */}
          <Field label="Cover image URL">
            <input
              type="url"
              name="cover_image"
              value={form.cover_image}
              onChange={handleChange}
              className={inputClass}
              placeholder="https://…"
            />
          </Field>

          {/* Published */}
          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              id="published"
              name="published"
              checked={form.published}
              onChange={handleChange}
              className="w-4 h-4 accent-white cursor-pointer"
            />
            <label
              htmlFor="published"
              className="text-[13px] tracking-[0.15em] uppercase text-white/50 font-light cursor-pointer"
            >
              Published
            </label>
          </div>

          {error && (
            <p className="text-[13px] text-red-400 font-light">{error}</p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="mt-2 px-6 py-3 border border-white/30 text-[13px] tracking-[0.18em]
                       uppercase text-white font-light hover:bg-white hover:text-black
                       transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed w-fit"
          >
            {saving ? 'Saving…' : mode === 'new' ? 'Create post →' : 'Save changes →'}
          </button>
        </form>
      </main>
    </div>
  )
}

const inputClass =
  'bg-transparent border border-white/10 text-white text-[15px] font-light ' +
  'px-4 py-3 outline-none focus:border-white/40 transition-colors duration-200 ' +
  'placeholder:text-white/20 w-full'

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[13px] tracking-[0.15em] uppercase text-white/40 font-light">
        {label}
      </label>
      {children}
    </div>
  )
}
