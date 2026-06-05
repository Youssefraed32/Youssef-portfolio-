'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeImage from '@/components/ui/FadeImage'
import { supabase } from '@/lib/supabase'
import type { AboutRow } from '@/types'

const imageVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function About() {
  const [data, setData] = useState<AboutRow | null>(null)

  useEffect(() => {
    supabase
      .from('about')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data: row, error }) => {
        if (error) { console.error(error); return }
        setData(row)
      })
  }, [])

  if (!data) return null

  const paragraphs = data.bio.replace(/\r\n/g, '\n').split('\n\n').filter(s => s.trim())

  return (
    <section
      id="about"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        {/* Label above the grid */}
        <AnimateIn>
          <SectionLabel>About</SectionLabel>
        </AnimateIn>

        {/* Grid starts below the label */}
        <div className="grid grid-cols-1 md:grid-cols-[52fr_48fr] gap-16 md:gap-24 items-start mt-8">

          {/* Left: paragraphs */}
          <div>
            {paragraphs.map((para, i) => (
              <AnimateIn key={i} delay={i * 0.1 + 0.1}>
                <p className={`text-body font-light text-white/75 leading-relaxed${i > 0 ? ' mt-6' : ''}`}>
                  {para}
                </p>
              </AnimateIn>
            ))}
          </div>

          {/* Right: Image */}
          {data.profile_image && (
            <AnimateIn delay={0.2} direction="right">
              <div className="w-full overflow-hidden">
                <motion.div
                  variants={imageVariants}
                  initial="rest"
                  whileHover="hover"
                  className="w-full"
                >
                  <FadeImage
                    src={data.profile_image}
                    alt="Youssef Raed"
                    loading="lazy"
                    className="w-full h-auto block"
                  />
                </motion.div>
              </div>
            </AnimateIn>
          )}

        </div>
      </div>
    </section>
  )
}
