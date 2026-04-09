'use client'
import { motion } from 'framer-motion'
import { RoughNotation, RoughNotationGroup } from 'react-rough-notation'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder'

export default function Projects() {
  return (
    <section id="projects" className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        {/* Header row with large decorative index */}
        <div className="flex items-end justify-between mb-20">
          <AnimateIn>
            <SectionLabel>Projects</SectionLabel>
            <h2 className="text-h2 font-light text-white">Featured work</h2>
          </AnimateIn>
          <AnimateIn delay={0.1} direction="right">
            <span className="text-[clamp(80px,14vw,180px)] font-light text-white/[0.04] leading-none select-none">
              01
            </span>
          </AnimateIn>
        </div>

        {/* Project: YouSafe */}
        <div className="grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-16 items-start">

          {/* Left: info */}
          <div className="flex flex-col gap-8">
            <AnimateIn>
              <RoughNotationGroup show={true}>
                <h3 className="text-h3 font-light text-white">
                  <RoughNotation
                    type="box"
                    color="#c9a96e"
                    strokeWidth={1.5}
                    animationDuration={1200}
                    padding={4}
                  >
                    YouSafe
                  </RoughNotation>
                </h3>
                <div className="mt-4 flex flex-col gap-2">
                  <p className="text-label text-gray-500 uppercase tracking-widest">
                    Type — Digital Project / Website
                  </p>
                  <p className="text-label text-gray-500 uppercase tracking-widest">
                    Goal — Improve accessibility for people with disabilities
                  </p>
                </div>
              </RoughNotationGroup>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <p className="text-body font-light text-white/70 leading-relaxed">
                YouSafe helps individuals navigate cities more safely by identifying accessible
                routes and locations. The project is based on real experiences and focuses on
                practical, user-centered solutions.
              </p>
              <p className="text-body font-light text-white/70 leading-relaxed mt-4">
                It represents a vision of using business and digital tools to create meaningful
                social impact.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <RoughNotation
                type="circle"
                color="#c9a96e"
                strokeWidth={1.5}
                animationDuration={1200}
                padding={[8, 0]}
                show={true}
              >
                <a
                  href="https://you-safe.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-body font-light text-white
                             border-b border-white/30 pb-px hover:border-white
                             transition-colors duration-300 w-fit"
                >
                  you-safe.vercel.app
                  <span className="text-gray-500">→</span>
                </a>
              </RoughNotation>
            </AnimateIn>
          </div>

          {/* Right: stacked image placeholders */}
          <div className="flex flex-col gap-4">
            {[
              { ratio: '16/10', label: 'YouSafe — Homepage',        delay: 0    },
              { ratio: '16/10', label: 'YouSafe — Map view',        delay: 0.1  },
              { ratio: '16/10', label: 'YouSafe — Location detail', delay: 0.2  },
            ].map(({ ratio, label, delay }) => (
              <AnimateIn key={label} delay={delay} direction="right">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ImagePlaceholder ratio={ratio} label={label} />
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
