'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeImage from '@/components/ui/FadeImage'
import { supabase } from '@/lib/supabase'
import type { ExperienceRow } from '@/types'

const imageVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

function deriveYear(start: string | null, end: string | null): string {
  if (!start && !end) return ''
  if (!end) return start!
  if (start === end) return start!
  return `${start} & ${end}`
}

export default function Experience() {
  const [experiences, setExperiences] = useState<ExperienceRow[] | null>(null)

  useEffect(() => {
    supabase
      .from('experience')
      .select('*')
      .order('display_order', { ascending: true })
      .then(({ data, error }) => {
        if (error) { console.error(error); return }
        setExperiences(data)
      })
  }, [])

  if (!experiences) return null

  return (
    <section
      id="work"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <AnimateIn>
          <SectionLabel>Experience</SectionLabel>
        </AnimateIn>

        {/* Timeline */}
        <div className="relative mt-12">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/[0.07]" />

          <div className="flex flex-col gap-20 pl-10 md:pl-16">
            {experiences.map((exp) => {
              const year = deriveYear(exp.start_date, exp.end_date)
              const points = exp.description
                .split('\n')
                .filter(s => s.trim())
              const images = (exp.image_urls ?? []).filter(Boolean).length > 0
                ? (exp.image_urls ?? []).filter(Boolean)
                : exp.logo_url ? [exp.logo_url] : []

              return (
                <AnimateIn key={exp.id} delay={0.05}>
                  <article className="relative">
                    {/* Timeline dot */}
                    <div
                      className="absolute -left-[2.6rem] md:-left-[4.3rem] top-1.5
                                    w-1.5 h-1.5 rounded-full bg-white/30"
                    />

                    {/* Year */}
                    {year && (
                      <span className="text-label text-gray-700 uppercase tracking-[0.18em] block mb-3">
                        {year}
                      </span>
                    )}

                    {/* Role + Org */}
                    <h3 className="text-h3 font-light text-white">{exp.role}</h3>
                    <p className="text-label text-gray-500 mt-1 uppercase tracking-[0.1em]">
                      {exp.company}
                    </p>

                    {/* Points */}
                    <ul className="mt-6 flex flex-col gap-2">
                      {points.map((point, j) => (
                        <li
                          key={j}
                          className="flex gap-3 text-body font-light text-white/65"
                        >
                          <span className="text-gray-700 mt-1 shrink-0">—</span>
                          {point}
                        </li>
                      ))}
                    </ul>

                    {/* Images */}
                    {images.length === 1 && (
                      <div className="mt-8 max-w-lg flex flex-col gap-4">
                        <div className="w-full overflow-hidden">
                          <motion.div
                            variants={imageVariants}
                            initial="rest"
                            whileHover="hover"
                            className="w-full"
                          >
                            <FadeImage
                              src={images[0]}
                              alt={exp.company}
                              loading="lazy"
                              className="w-full h-auto block"
                            />
                          </motion.div>
                        </div>
                      </div>
                    )}
                    {images.length > 1 && (
                      <div className="grid grid-cols-2 gap-3 mt-6 items-stretch">
                        {images.map((url, i) => (
                          <div key={i} className="overflow-hidden">
                            <motion.div
                              variants={imageVariants}
                              initial="rest"
                              whileHover="hover"
                              className="w-full h-full object-cover object-center overflow-hidden"
                            >
                              <FadeImage
                                src={url}
                                alt={exp.company}
                                loading="lazy"
                                className="w-full h-full object-cover object-center block"
                              />
                            </motion.div>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                </AnimateIn>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
