'use client'
import { useState, useEffect } from 'react'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import { supabase } from '@/lib/supabase'
import type { StatementRow } from '@/types'

export default function Statement() {
  const [data, setData] = useState<StatementRow | null>(null)

  useEffect(() => {
    supabase
      .from('statement')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data: row, error }) => {
        if (error) { console.error(error); return }
        setData(row)
      })
  }, [])

  if (!data) return null

  const parts = data.content.replace(/\r\n/g, '\n').split('\n\n').filter(s => s.trim())
  const quote = parts[0] ?? ''
  const tagline = parts[1] ?? ''

  return (
    <section className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div className="max-w-[820px]">
          <AnimateIn>
            <SectionLabel>Statement</SectionLabel>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <p className="text-h2 font-light text-white leading-tight tracking-tight">
              {quote}
            </p>
          </AnimateIn>

          {tagline && (
            <AnimateIn delay={0.2}>
              <p className="text-body font-light text-gray-500 mt-6">
                {tagline}
              </p>
            </AnimateIn>
          )}
        </div>
      </div>
    </section>
  )
}
