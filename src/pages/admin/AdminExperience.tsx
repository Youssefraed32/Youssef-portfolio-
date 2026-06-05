import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout'
import { supabase } from '@/lib/supabase'
import type { ExperienceRow } from '@/types/index'

export default function AdminExperience() {
  const navigate = useNavigate()
  const [rows, setRows] = useState<ExperienceRow[]>([])
  const [loading, setLoading] = useState(true)

  async function fetchRows() {
    const { data } = await supabase
      .from('experience')
      .select('*')
      .order('display_order', { ascending: true })
    if (data) setRows(data as ExperienceRow[])
    setLoading(false)
  }

  useEffect(() => { fetchRows() }, [])

  async function handleDelete(id: string) {
    if (!confirm('Delete this entry?')) return
    await supabase.from('experience').delete().eq('id', id)
    setRows(prev => prev.filter(r => r.id !== id))
  }

  return (
    <AdminLayout title="Experience">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-[28px] font-light tracking-tight text-white">Experience</h1>
        <button
          onClick={() => navigate('/admin/experience/new')}
          className="px-5 py-2 border border-white/30 text-[12px] tracking-[0.15em]
                     uppercase text-white font-light hover:bg-white hover:text-black
                     transition-colors duration-300"
        >
          New Entry
        </button>
      </div>

      {loading ? (
        <p className="text-[15px] text-white/40 font-light">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="text-[15px] text-white/40 font-light">No entries yet.</p>
      ) : (
        <div className="flex flex-col">
          <div className="grid grid-cols-[1fr_1fr_100px_100px_140px] gap-4 pb-3 border-b border-white/[0.08]">
            {['Company', 'Role', 'Start', 'End', 'Actions'].map(h => (
              <span key={h} className="text-[11px] tracking-[0.15em] uppercase text-white/30 font-light">
                {h}
              </span>
            ))}
          </div>
          {rows.map(row => (
            <div
              key={row.id}
              className="grid grid-cols-[1fr_1fr_100px_100px_140px] gap-4 py-4 border-b border-white/[0.06] items-center"
            >
              <span className="text-[15px] font-light text-white/80 truncate">{row.company}</span>
              <span className="text-[14px] font-light text-white/60 truncate">{row.role}</span>
              <span className="text-[12px] text-white/40 font-light">{row.start_date ?? '—'}</span>
              <span className="text-[12px] text-white/40 font-light">{row.end_date ?? '—'}</span>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigate(`/admin/experience/${row.id}/edit`)}
                  className="text-[12px] tracking-[0.1em] uppercase text-white/50
                             hover:text-white transition-colors duration-200 font-light"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(row.id)}
                  className="text-[12px] tracking-[0.1em] uppercase text-red-500/60
                             hover:text-red-400 transition-colors duration-200 font-light"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  )
}
