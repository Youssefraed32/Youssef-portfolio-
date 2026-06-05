import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout'
import { supabase } from '@/lib/supabase'
import { inputClass, Field, StatusMessage } from '@/lib/adminForm'
import type { ProjectRow } from '@/types/index'

type FormState = {
  title: string
  description: string
  tags: string
  image_urls: string
  live_url: string
  github_url: string
  display_order: string
}

const empty: FormState = {
  title: '',
  description: '',
  tags: '',
  image_urls: '',
  live_url: '',
  github_url: '',
  display_order: '0',
}

export default function AdminProjectForm() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const isEdit = Boolean(id)

  const [form, setForm] = useState<FormState>(empty)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isEdit || !id) return
    supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data, error: fetchErr }) => {
        if (fetchErr || !data) {
          setError('Project not found.')
        } else {
          const row = data as ProjectRow
          setForm({
            title: row.title ?? '',
            description: row.description ?? '',
            tags: (row.tags ?? []).join(', '),
            image_urls: (
              (row.image_urls ?? []).filter(Boolean).length > 0
                ? row.image_urls!
                : row.image_url ? [row.image_url] : []
            ).join('\n'),
            live_url: row.live_url ?? '',
            github_url: row.github_url ?? '',
            display_order: String(row.display_order ?? 0),
          })
        }
        setLoading(false)
      })
  }, [isEdit, id])

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setSuccess(null)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setSaving(true)

    const tags = form.tags
      .split(',')
      .map(t => t.trim())
      .filter(Boolean)

    const image_urls = form.image_urls
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean)

    const payload = {
      title: form.title,
      description: form.description,
      tags: tags.length > 0 ? tags : null,
      image_urls,
      live_url: form.live_url || null,
      github_url: form.github_url || null,
      display_order: parseInt(form.display_order, 10) || 0,
    }

    let err: { message: string } | null = null

    if (isEdit && id) {
      const result = await supabase.from('projects').update(payload).eq('id', id)
      err = result.error
    } else {
      const result = await supabase.from('projects').insert(payload)
      err = result.error
    }

    if (err) {
      setError(err.message)
      setSaving(false)
      return
    }

    setSuccess('Saved successfully')
    setSaving(false)
    setTimeout(() => navigate('/admin/projects'), 800)
  }

  const title = isEdit ? 'Edit Project' : 'New Project'

  if (loading) {
    return (
      <AdminLayout title={title}>
        <p className="text-[15px] text-white/40 font-light">Loading…</p>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title={title}>
      <div className="flex items-center gap-4 mb-10">
        <button
          onClick={() => navigate('/admin/projects')}
          className="text-[12px] tracking-[0.12em] uppercase text-white/30 hover:text-white/70
                     transition-colors duration-200 font-light"
        >
          ← Back
        </button>
        <h1 className="text-[28px] font-light tracking-tight text-white">{title}</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-[600px]">
        <Field label="Title">
          <input
            type="text"
            name="title"
            required
            value={form.title}
            onChange={handleChange}
            className={inputClass}
            placeholder="Project name"
          />
        </Field>
        <Field label="Description">
          <textarea
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            className={`${inputClass} resize-y`}
            placeholder="Short description…"
          />
        </Field>
        <Field label="Tags (comma separated)">
          <input
            type="text"
            name="tags"
            value={form.tags}
            onChange={handleChange}
            className={inputClass}
            placeholder="React, TypeScript, Supabase"
          />
        </Field>
        <Field label="Images (one URL per line)">
          <textarea
            name="image_urls"
            rows={4}
            value={form.image_urls}
            onChange={handleChange}
            className={`${inputClass} resize-y`}
            placeholder={"https://…\nhttps://…"}
          />
        </Field>
        <Field label="Live URL">
          <input
            type="url"
            name="live_url"
            value={form.live_url}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://…"
          />
        </Field>
        <Field label="GitHub URL">
          <input
            type="url"
            name="github_url"
            value={form.github_url}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://github.com/…"
          />
        </Field>
        <Field label="Display order">
          <input
            type="number"
            name="display_order"
            value={form.display_order}
            onChange={handleChange}
            className={inputClass}
            placeholder="0"
          />
        </Field>
        <StatusMessage success={success} error={error} />
        <button
          type="submit"
          disabled={saving}
          className="mt-2 px-6 py-3 border border-white/30 text-[12px] tracking-[0.18em]
                     uppercase text-white font-light hover:bg-white hover:text-black
                     transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed w-fit"
        >
          {saving ? 'Saving…' : isEdit ? 'Save changes →' : 'Create →'}
        </button>
      </form>
    </AdminLayout>
  )
}
