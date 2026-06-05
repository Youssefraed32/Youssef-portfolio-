import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout'
import { supabase } from '@/lib/supabase'
import { inputClass, Field, StatusMessage } from '@/lib/adminForm'
import type { SkillRow } from '@/types/index'

type FormState = {
  name: string
  category: string
  icon_url: string
  display_order: string
}

const empty: FormState = {
  name: '',
  category: '',
  icon_url: '',
  display_order: '0',
}

export default function AdminSkillForm() {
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
      .from('skills')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data, error: fetchErr }) => {
        if (fetchErr || !data) {
          setError('Skill not found.')
        } else {
          const row = data as SkillRow
          setForm({
            name: row.name ?? '',
            category: row.category ?? '',
            icon_url: row.icon_url ?? '',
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
      name: form.name,
      category: form.category || null,
      icon_url: form.icon_url || null,
      display_order: parseInt(form.display_order, 10) || 0,
    }

    let err: { message: string } | null = null

    if (isEdit && id) {
      const result = await supabase.from('skills').update(payload).eq('id', id)
      err = result.error
    } else {
      const result = await supabase.from('skills').insert(payload)
      err = result.error
    }

    if (err) {
      setError(err.message)
      setSaving(false)
      return
    }

    setSuccess('Saved successfully')
    setSaving(false)
    setTimeout(() => navigate('/admin/skills'), 800)
  }

  const pageTitle = isEdit ? 'Edit Skill' : 'New Skill'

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
          onClick={() => navigate('/admin/skills')}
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
            onChange={handleChange} className={inputClass} placeholder="Skill name" />
        </Field>
        <Field label="Category">
          <input type="text" name="category" value={form.category}
            onChange={handleChange} className={inputClass} placeholder="Technical, Soft skills…" />
        </Field>
        <Field label="Icon URL">
          <input type="url" name="icon_url" value={form.icon_url}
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
