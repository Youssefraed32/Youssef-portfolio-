'use client'
import { motion } from 'framer-motion'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeImage from '@/components/ui/FadeImage'
import youSafeHomepage from '@/assets/images/yousafe-homepage.jpg'
import youSafeMapView from '@/assets/images/yousafe-mapview.jpg'
import youSafeLocationDetail from '@/assets/images/yousafe-locationdetail.jpg'

const imageVariants = {
  rest:  { scale: 1 },
  hover: { scale: 1.05, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

// All UI screenshots — object-contain so nothing is cropped
const projectImages = [
  { src: youSafeHomepage,       alt: 'YouSafe — Homepage',        delay: 0   },
  { src: youSafeMapView,        alt: 'YouSafe — Map view',        delay: 0.1 },
  { src: youSafeLocationDetail, alt: 'YouSafe — Location detail', delay: 0.2 },
]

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
              <h3 className="text-h3 font-light text-white">YouSafe</h3>
              <div className="mt-4 flex flex-col gap-2">
                <p className="text-label text-gray-500 uppercase tracking-widest">
                  Type — Digital Project / Website
                </p>
                <p className="text-label text-gray-500 uppercase tracking-widest">
                  Goal — Improve accessibility for people with disabilities
                </p>
              </div>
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
            </AnimateIn>
          </div>

          {/* Right: stacked screenshots — contain so full UI shows */}
          <div className="flex flex-col gap-4">
            {projectImages.map(({ src, alt, delay }) => (
              <AnimateIn key={alt} delay={delay} direction="right">
                <div
                  className="relative w-full bg-[#141414] border border-white/[0.06] overflow-hidden"
                  style={{ aspectRatio: '16/10' }}
                >
                  <motion.div
                    variants={imageVariants}
                    initial="rest"
                    whileHover="hover"
                    className="w-full h-full"
                  >
                    <FadeImage
                      src={src}
                      alt={alt}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </motion.div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
