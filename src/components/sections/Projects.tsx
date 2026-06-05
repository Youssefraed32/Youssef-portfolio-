'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeImage from '@/components/ui/FadeImage'
import { supabase } from '@/lib/supabase'
import type { ProjectRow } from '@/types'

const imageVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Projects() {
  const [projects, setProjects] = useState<ProjectRow[] | null>(null)

  useEffect(() => {
    supabase
      .from('projects')
      .select('*')
      .order('display_order', { ascending: true })
      .then(({ data, error }) => {
        if (error) { console.error(error); return }
        setProjects(data)
      })
  }, [])

  if (!projects) return null

  return (
    <section
      id="projects"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        {/* Header row */}
        <div className="flex items-end justify-between mb-20">
          <AnimateIn>
            <SectionLabel>Projects</SectionLabel>
            <h2 className="text-h2 font-light text-white">Featured work</h2>
          </AnimateIn>
        </div>

        {projects.map((project, idx) => {
          const paragraphs = project.description
            .replace(/\r\n/g, '\n')
            .split('\n\n')
            .filter(s => s.trim())

          const tags = (project.tags ?? []).flatMap(t =>
            t.replace(/\r\n/g, '\n').split('\n').map(s => s.trim()).filter(Boolean)
          )

          const images = (project.image_urls ?? []).filter(Boolean).length > 0
            ? (project.image_urls ?? []).filter(Boolean)
            : project.image_url ? [project.image_url] : []

          return (
            <div
              key={project.id}
              className={idx > 0 ? 'mt-24 pt-24 border-t border-white/[0.06]' : ''}
            >
              <div className="grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-16 items-start">
                {/* Left: info */}
                <div className="flex flex-col gap-8">
                  <AnimateIn>
                    <h3 className="text-h3 font-light text-white">{project.title}</h3>
                    {tags.length > 0 && (
                      <div className="mt-4 flex flex-col gap-2">
                        <p className="text-label text-gray-500 uppercase tracking-widest">
                          Type — {tags[0]}
                        </p>
                        {tags.slice(1).length > 0 && (
                          <p className="text-label text-gray-500 uppercase tracking-widest">
                            Objective — {tags.slice(1).join(' · ')}
                          </p>
                        )}
                      </div>
                    )}
                  </AnimateIn>

                  {paragraphs.map((para, i) => (
                    <AnimateIn key={i} delay={0.1 + i * 0.1}>
                      <p className="text-body font-light text-white/70 leading-relaxed">
                        {para}
                      </p>
                    </AnimateIn>
                  ))}

                  {project.live_url && (
                    <AnimateIn delay={0.3}>
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-body font-light text-white
                                   border-b border-white/30 pb-px hover:border-white
                                   transition-colors duration-300 w-fit"
                      >
                        {project.live_url.replace(/^https?:\/\//, '')}
                        <span className="text-gray-500">→</span>
                      </a>
                    </AnimateIn>
                  )}
                </div>

                {/* Right: stacked images */}
                {images.length > 0 && (
                  <div className="flex flex-col gap-4">
                    {images.map((url, i) => (
                      <AnimateIn key={i} delay={i * 0.1} direction="right">
                        <div className="w-full overflow-hidden">
                          <motion.div
                            variants={imageVariants}
                            initial="rest"
                            whileHover="hover"
                            className="w-full"
                          >
                            <FadeImage
                              src={url}
                              alt={project.title}
                              loading="lazy"
                              className="w-full h-auto block"
                            />
                          </motion.div>
                        </div>
                      </AnimateIn>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
