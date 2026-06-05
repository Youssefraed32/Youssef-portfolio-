import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { supabase } from '@/lib/supabase'
import { inputClass, Field, SaveButton, StatusMessage } from '@/lib/adminForm'
import type { StatementRow } from '@/types/index'

export default function AdminStatement() {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('statement')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data }) => {
        if (data) {
          setContent((data as StatementRow).content ?? '')
        }
        setLoading(false)
      })
  }, [])

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value)
    setSuccess(null)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setSaving(true)

    const { error: err } = await supabase.from('statement').upsert({
      id: 1,
      content,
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
      <AdminLayout title="Statement">
        <p className="text-[15px] text-white/40 font-light">Loading…</p>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Statement">
      <h1 className="text-[28px] font-light tracking-tight text-white mb-10">Statement</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-[600px]">
        <Field label="Content">
          <textarea
            name="content"
            rows={6}
            required
            value={content}
            onChange={handleChange}
            className={`${inputClass} resize-y`}
            placeholder="Personal statement…"
          />
        </Field>
        <StatusMessage success={success} error={error} />
        <SaveButton saving={saving} />
      </form>
    </AdminLayout>
  )
}
