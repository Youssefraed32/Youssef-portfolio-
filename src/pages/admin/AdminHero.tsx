import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { supabase } from '@/lib/supabase'
import { inputClass, Field, SaveButton, StatusMessage } from '@/lib/adminForm'
import type { HeroRow } from '@/types/index'

type FormState = {
  name: string
  tagline: string
  subtitle: string
  profile_image: string
  cv_url: string
}

const empty: FormState = {
  name: '',
  tagline: '',
  subtitle: '',
  profile_image: '',
  cv_url: '',
}

export default function AdminHero() {
  const [form, setForm] = useState<FormState>(empty)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('hero')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data }) => {
        if (data) {
          const row = data as HeroRow
          setForm({
            name: row.name ?? '',
            tagline: row.tagline ?? '',
            subtitle: row.subtitle ?? '',
            profile_image: row.profile_image ?? '',
            cv_url: row.cv_url ?? '',
          })
        }
        setLoading(false)
      })
  }, [])

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setSuccess(null)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setSaving(true)

    const { error: err } = await supabase.from('hero').upsert({
      id: 1,
      name: form.name,
      tagline: form.tagline,
      subtitle: form.subtitle,
      profile_image: form.profile_image || null,
      cv_url: form.cv_url || null,
      updated_at: new Date().toISOString(),
    })

    if (err) {
      setError(err.message)
    } else {
      setSuccess('Saved successfully')
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <AdminLayout title="Hero">
        <p className="text-[15px] text-white/40 font-light">Loading…</p>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Hero">
      <h1 className="text-[28px] font-light tracking-tight text-white mb-10">Hero</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-[600px]">
        <Field label="Name">
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className={inputClass}
            placeholder="Youssef Raed"
          />
        </Field>
        <Field label="Subtitle">
          <input
            type="text"
            name="subtitle"
            value={form.subtitle}
            onChange={handleChange}
            className={inputClass}
            placeholder="Business Management Student"
          />
        </Field>
        <Field label="Tagline">
          <input
            type="text"
            name="tagline"
            value={form.tagline}
            onChange={handleChange}
            className={inputClass}
            placeholder="From ideas to impact…"
          />
        </Field>
        <Field label="Profile image URL">
          <input
            type="url"
            name="profile_image"
            value={form.profile_image}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://…"
          />
        </Field>
        <Field label="CV URL">
          <input
            type="url"
            name="cv_url"
            value={form.cv_url}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://…"
          />
        </Field>
        <StatusMessage success={success} error={error} />
        <SaveButton saving={saving} />
      </form>
    </AdminLayout>
  )
}
