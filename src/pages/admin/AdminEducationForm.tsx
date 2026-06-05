import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout'
import { supabase } from '@/lib/supabase'
import { inputClass, Field, StatusMessage } from '@/lib/adminForm'
import type { EducationRow } from '@/types/index'

type FormState = {
  institution: string
  location: string
  degree: string
  field: string
  start_year: string
  end_year: string
  logo_url: string
  display_order: string
}

const empty: FormState = {
  institution: '',
  location: '',
  degree: '',
  field: '',
  start_year: '',
  end_year: '',
  logo_url: '',
  display_order: '0',
}

export default function AdminEducationForm() {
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
      .from('education')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data, error: fetchErr }) => {
        if (fetchErr || !data) {
          setError('Entry not found.')
        } else {
          const row = data as EducationRow
          setForm({
            institution: row.institution ?? '',
            location: row.location ?? '',
            degree: row.degree ?? '',
            field: row.field ?? '',
            start_year: row.start_year != null ? String(row.start_year) : '',
            end_year: row.end_year != null ? String(row.end_year) : '',
            logo_url: row.logo_url ?? '',
            display_order: String(row.display_order ?? 0),
          })
        }
        setLoading(false)
      })
  }, [isEdit, id])

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setSuccess(null)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setSaving(true)

    const payload = {
      institution: form.institution,
      location: form.location || null,
      degree: form.degree,
      field: form.field || null,
      start_year: form.start_year ? parseInt(form.start_year, 10) : null,
      end_year: form.end_year ? parseInt(form.end_year, 10) : null,
      logo_url: form.logo_url || null,
      display_order: parseInt(form.display_order, 10) || 0,
    }

    let err: { message: string } | null = null

    if (isEdit && id) {
      const result = await supabase.from('education').update(payload).eq('id', id)
      err = result.error
    } else {
      const result = await supabase.from('education').insert(payload)
      err = result.error
    }

    if (err) {
      setError(err.message)
      setSaving(false)
      return
    }

    setSuccess('Saved successfully')
    setSaving(false)
    setTimeout(() => navigate('/admin/education'), 800)
  }

  const pageTitle = isEdit ? 'Edit Education' : 'New Education'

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
          onClick={() => navigate('/admin/education')}
          className="text-[12px] tracking-[0.12em] uppercase text-white/30 hover:text-white/70
                     transition-colors duration-200 font-light"
        >
          ← Back
        </button>
        <h1 className="text-[28px] font-light tracking-tight text-white">{pageTitle}</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-[600px]">
        <Field label="Institution">
          <input type="text" name="institution" required value={form.institution}
            onChange={handleChange} className={inputClass} placeholder="University name" />
        </Field>
        <Field label="Location">
          <input type="text" name="location" value={form.location}
            onChange={handleChange} className={inputClass} placeholder="Stuttgart, Germany" />
        </Field>
        <Field label="Degree">
          <input type="text" name="degree" required value={form.degree}
            onChange={handleChange} className={inputClass} placeholder="Bachelor in…" />
        </Field>
        <Field label="Field of study">
          <input type="text" name="field" value={form.field}
            onChange={handleChange} className={inputClass} placeholder="Business Management" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Start year">
            <input type="number" name="start_year" value={form.start_year}
              onChange={handleChange} className={inputClass} placeholder="2022" />
          </Field>
          <Field label="End year">
            <input type="number" name="end_year" value={form.end_year}
              onChange={handleChange} className={inputClass} placeholder="2026" />
          </Field>
        </div>
        <Field label="Logo URL">
          <input type="url" name="logo_url" value={form.logo_url}
            onChange={handleChange} className={inputClass} placeholder="https://…" />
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
