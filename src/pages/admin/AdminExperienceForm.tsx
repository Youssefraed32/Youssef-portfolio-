import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout'
import { supabase } from '@/lib/supabase'
import { inputClass, Field, StatusMessage } from '@/lib/adminForm'
import type { ExperienceRow } from '@/types/index'

type FormState = {
  company: string
  role: string
  start_date: string
  end_date: string
  description: string
  image_urls: string
  display_order: string
}

const empty: FormState = {
  company: '',
  role: '',
  start_date: '',
  end_date: '',
  description: '',
  image_urls: '',
  display_order: '0',
}

export default function AdminExperienceForm() {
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
      .from('experience')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data, error: fetchErr }) => {
        if (fetchErr || !data) {
          setError('Entry not found.')
        } else {
          const row = data as ExperienceRow
          setForm({
            company: row.company ?? '',
            role: row.role ?? '',
            start_date: row.start_date ?? '',
            end_date: row.end_date ?? '',
            description: row.description ?? '',
            image_urls: (
              (row.image_urls ?? []).filter(Boolean).length > 0
                ? row.image_urls!
                : row.logo_url ? [row.logo_url] : []
            ).join('\n'),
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

    const image_urls = form.image_urls
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean)

    const payload = {
      company: form.company,
      role: form.role,
      start_date: form.start_date || null,
      end_date: form.end_date || null,
      description: form.description,
      image_urls,
      display_order: parseInt(form.display_order, 10) || 0,
    }

    let err: { message: string } | null = null

    if (isEdit && id) {
      const result = await supabase.from('experience').update(payload).eq('id', id)
      err = result.error
    } else {
      const result = await supabase.from('experience').insert(payload)
      err = result.error
    }

    if (err) {
      setError(err.message)
      setSaving(false)
      return
    }

    setSuccess('Saved successfully')
    setSaving(false)
    setTimeout(() => navigate('/admin/experience'), 800)
  }

  const pageTitle = isEdit ? 'Edit Experience' : 'New Experience'

  if (loading) {
    return (
      <AdminLayout title={pageTitle}>
        <p className="text-[15px] text-white/40 font-light">Loading…</p>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title={pageTitle}>
      <div className="flex items-center gap-4 mb-10">
        <button
          onClick={() => navigate('/admin/experience')}
          className="text-[12px] tracking-[0.12em] uppercase text-white/30 hover:text-white/70
                     transition-colors duration-200 font-light"
        >
          ← Back
        </button>
        <h1 className="text-[28px] font-light tracking-tight text-white">{pageTitle}</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-[600px]">
        <Field label="Company">
          <input type="text" name="company" required value={form.company}
            onChange={handleChange} className={inputClass} placeholder="Company name" />
        </Field>
        <Field label="Role">
          <input type="text" name="role" required value={form.role}
            onChange={handleChange} className={inputClass} placeholder="Job title" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Start date">
            <input type="text" name="start_date" value={form.start_date}
              onChange={handleChange} className={inputClass} placeholder="2024-01" />
          </Field>
          <Field label="End date">
            <input type="text" name="end_date" value={form.end_date}
              onChange={handleChange} className={inputClass} placeholder="2025-06 or Present" />
          </Field>
        </div>
        <Field label="Description">
          <textarea name="description" rows={4} value={form.description}
            onChange={handleChange} className={`${inputClass} resize-y`}
            placeholder="Role description…" />
        </Field>
        <Field label="Images (one URL per line)">
          <textarea name="image_urls" rows={4} value={form.image_urls}
            onChange={handleChange} className={`${inputClass} resize-y`}
            placeholder={"https://…\nhttps://…"} />
        </Field>
        <Field label="Display order">
          <input type="number" name="display_order" value={form.display_order}
            onChange={handleChange} className={inputClass} placeholder="0" />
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
