'use client'
import { useState, useEffect } from 'react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimateIn from '@/components/ui/AnimateIn'
import { supabase } from '@/lib/supabase'
import type { SkillRow } from '@/types'

export default function Skills() {
  const [skills, setSkills] = useState<SkillRow[]>([])

  useEffect(() => {
    supabase
      .from('skills')
      .select('*')
      .order('display_order', { ascending: true })
      .then(({ data, error }) => {
        if (error) { console.error('[Skills] fetch error:', error); return }
        setSkills(data ?? [])
      })
  }, [])

  return (
    <section
      id="skills"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <AnimateIn>
          <SectionLabel>Skills</SectionLabel>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <p className="text-[15px] md:text-[16px] font-light text-white/50 leading-relaxed mb-12 max-w-xl">
            Skills shaped through real experiences, different environments, and
            the people I worked with along the way.
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-2 mt-12">
          {skills.map((skill, i) => (
            <AnimateIn key={skill.id} delay={i * 0.07} direction="left">
              <div className="flex items-center gap-5 py-5 border-b border-white/[0.06]">
                <span className="text-label text-gray-700 w-6 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-body font-light text-white/80">
                  {skill.name}
                </span>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
