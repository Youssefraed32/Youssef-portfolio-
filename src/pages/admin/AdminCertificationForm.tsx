import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout'
import { supabase } from '@/lib/supabase'
import { inputClass, Field, StatusMessage } from '@/lib/adminForm'
import type { CertificationRow } from '@/types/index'

type FormState = {
  name: string
  issuer: string
  issued_date: string
  description: string
  image_url: string
  cert_url: string
  display_order: string
}

const empty: FormState = {
  name: '',
  issuer: '',
  issued_date: '',
  description: '',
  image_url: '',
  cert_url: '',
  display_order: '0',
}

export default function AdminCertificationForm() {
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
      .from('certifications')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data, error: fetchErr }) => {
        if (fetchErr || !data) {
          setError('Certification not found.')
        } else {
          const row = data as CertificationRow
          setForm({
            name: row.name ?? '',
            issuer: row.issuer ?? '',
            issued_date: row.issued_date ?? '',
            description: row.description ?? '',
            image_url: row.image_url ?? '',
            cert_url: row.cert_url ?? '',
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

    const payload = {
      name: form.name,
      issuer: form.issuer,
      issued_date: form.issued_date || null,
      description: form.description || null,
      image_url: form.image_url || null,
      cert_url: form.cert_url || null,
      display_order: parseInt(form.display_order, 10) || 0,
    }

    let err: { message: string } | null = null

    if (isEdit && id) {
      const result = await supabase.from('certifications').update(payload).eq('id', id)
      err = result.error
    } else {
      const result = await supabase.from('certifications').insert(payload)
      err = result.error
    }

    if (err) {
      setError(err.message)
      setSaving(false)
      return
    }

    setSuccess('Saved successfully')
    setSaving(false)
    setTimeout(() => navigate('/admin/certifications'), 800)
  }

  const pageTitle = isEdit ? 'Edit Certification' : 'New Certification'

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
          onClick={() => navigate('/admin/certifications')}
          className="text-[12px] tracking-[0.12em] uppercase text-white/30 hover:text-white/70
                     transition-colors duration-200 font-light"
        >
          ← Back
        </button>
        <h1 className="text-[28px] font-light tracking-tight text-white">{pageTitle}</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-[600px]">
        <Field label="Name">
          <input type="text" name="name" required value={form.name}
            onChange={handleChange} className={inputClass} placeholder="Certification name" />
        </Field>
        <Field label="Issuer">
          <input type="text" name="issuer" required value={form.issuer}
            onChange={handleChange} className={inputClass} placeholder="Issuing organisation" />
        </Field>
        <Field label="Issued date">
          <input type="text" name="issued_date" value={form.issued_date}
            onChange={handleChange} className={inputClass} placeholder="2024-06" />
        </Field>
        <Field label="Description (one bullet point per line)">
          <textarea name="description" rows={4} value={form.description}
            onChange={handleChange} className={`${inputClass} resize-y`}
            placeholder="Developed media communication skills&#10;Improved confidence in public speaking" />
        </Field>
        <Field label="Image URL">
          <input type="url" name="image_url" value={form.image_url}
            onChange={handleChange} className={inputClass} placeholder="https://…" />
        </Field>
        <Field label="Certificate URL">
          <input type="url" name="cert_url" value={form.cert_url}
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
