import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { supabase } from '@/lib/supabase'
import { inputClass, Field, SaveButton, StatusMessage } from '@/lib/adminForm'
import type { AboutRow } from '@/types/index'

type FormState = {
  bio: string
  profile_image: string
}

export default function AdminAbout() {
  const [form, setForm] = useState<FormState>({ bio: '', profile_image: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('about')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data }) => {
        if (data) {
          const row = data as AboutRow
          setForm({
            bio: row.bio ?? '',
            profile_image: row.profile_image ?? '',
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

    const { error: err } = await supabase.from('about').upsert({
      id: 1,
      bio: form.bio,
      profile_image: form.profile_image || null,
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
      <AdminLayout title="About">
        <p className="text-[15px] text-white/40 font-light">Loading…</p>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="About">
      <h1 className="text-[28px] font-light tracking-tight text-white mb-10">About</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-[600px]">
        <Field label="Bio">
          <textarea
            name="bio"
            rows={6}
            required
            value={form.bio}
            onChange={handleChange}
            className={`${inputClass} resize-y`}
            placeholder="Write your bio…"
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
        <StatusMessage success={success} error={error} />
        <SaveButton saving={saving} />
      </form>
    </AdminLayout>
  )
}
