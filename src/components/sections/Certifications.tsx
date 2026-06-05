'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeImage from '@/components/ui/FadeImage'
import { supabase } from '@/lib/supabase'
import type { CertificationRow } from '@/types'

const imageVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Certifications() {
  const [certifications, setCertifications] = useState<CertificationRow[] | null>(null)

  useEffect(() => {
    supabase
      .from('certifications')
      .select('*')
      .order('display_order', { ascending: true })
      .then(({ data, error }) => {
        if (error) { console.error(error); return }
        setCertifications(data)
      })
  }, [])

  if (!certifications) return null

  return (
    <section
      id="certifications"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div className="flex items-end justify-between">
          <AnimateIn>
            <SectionLabel>Certifications</SectionLabel>
          </AnimateIn>
        </div>

        <div className="relative pl-10 md:pl-16">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/[0.07]" />

          {certifications.map((cert, i) => (
            <div key={cert.id} className={`relative${i > 0 ? ' mt-20' : ''}`}>
              <div className="absolute -left-[2.6rem] md:-left-[4.3rem] top-1.5 w-1.5 h-1.5 rounded-full bg-white/30" />

              <div className="grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-16 items-start">
                {/* Left: info + description */}
                <div className="flex flex-col gap-8">
                  <AnimateIn>
                    <h3 className="text-h3 font-light text-white">
                      {cert.name}
                    </h3>
                    <p className="text-label text-gray-500 uppercase tracking-widest leading-5 mt-2">
                      {cert.issuer}
                    </p>
                  </AnimateIn>

                  {cert.description && (
                    <AnimateIn delay={0.1}>
                      <ul className="flex flex-col gap-2">
                        {cert.description
                          .replace(/\r\n/g, '\n')
                          .split('\n')
                          .filter(s => s.trim())
                          .map((point, j) => (
                            <li key={j} className="flex gap-3 text-body font-light text-white/65">
                              <span className="text-gray-700 shrink-0">—</span>
                              {point}
                            </li>
                          ))}
                      </ul>
                    </AnimateIn>
                  )}
                </div>

                {/* Right: certificate image */}
                <div className="flex flex-col gap-4">
                  {cert.image_url && (
                    <AnimateIn delay={0.2} direction="right">
                      <div className="w-full overflow-hidden">
                        <motion.div
                          variants={imageVariants}
                          initial="rest"
                          whileHover="hover"
                          className="w-full"
                        >
                          <FadeImage
                            src={cert.image_url}
                            alt={cert.name}
                            loading="lazy"
                            className="w-full h-auto block"
                          />
                        </motion.div>
                      </div>
                    </AnimateIn>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
