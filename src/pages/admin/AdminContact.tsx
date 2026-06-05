import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { supabase } from '@/lib/supabase'
import { inputClass, Field, SaveButton, StatusMessage } from '@/lib/adminForm'
import type { ContactRow } from '@/types/index'

type FormState = {
  email: string
  phone: string
  linkedin: string
  github: string
}

export default function AdminContact() {
  const [form, setForm] = useState<FormState>({ email: '', phone: '', linkedin: '', github: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('contact')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data }) => {
        if (data) {
          const row = data as ContactRow
          setForm({
            email: row.email ?? '',
            phone: row.phone ?? '',
            linkedin: row.linkedin ?? '',
            github: row.github ?? '',
          })
        }
        setLoading(false)
      })
  }, [])

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setSuccess(null)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setSaving(true)

    const { error: err } = await supabase.from('contact').upsert({
      id: 1,
      email: form.email,
      phone: form.phone || null,
      linkedin: form.linkedin || null,
      github: form.github || null,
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
      <AdminLayout title="Contact">
        <p className="text-[15px] text-white/40 font-light">Loading…</p>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Contact">
      <h1 className="text-[28px] font-light tracking-tight text-white mb-10">Contact</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-[600px]">
        <Field label="Email">
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Phone">
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
            placeholder="+974 3331 1960"
          />
        </Field>
        <Field label="LinkedIn URL">
          <input
            type="url"
            name="linkedin"
            value={form.linkedin}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://linkedin.com/in/…"
          />
        </Field>
        <Field label="GitHub URL">
          <input
            type="url"
            name="github"
            value={form.github}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://github.com/…"
          />
        </Field>
        <StatusMessage success={success} error={error} />
        <SaveButton saving={saving} />
      </form>
    </AdminLayout>
  )
}
