'use client'
import { motion } from 'framer-motion'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeImage from '@/components/ui/FadeImage'
import certificate from '@/assets/images/certificate.jpg'

const imageVariants = {
  rest:  { scale: 1 },
  hover: { scale: 1.05, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        <AnimateIn>
          <SectionLabel>Certifications</SectionLabel>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-12 mt-12 items-start">
          <AnimateIn delay={0.1}>
            <h3 className="text-h3 font-light text-white">
              Media Speaking &amp; Journalism Course
            </h3>
            <p className="text-label text-gray-500 mt-2 uppercase tracking-widest">
              Under the guidance of Wael Habal
            </p>
            <ul className="mt-8 flex flex-col gap-2">
              {[
                'Developed media communication and storytelling skills',
                'Improved confidence in public speaking',
              ].map((point, i) => (
                <li key={i} className="flex gap-3 text-body font-light text-white/65">
                  <span className="text-gray-700 shrink-0">—</span>
                  {point}
                </li>
              ))}
            </ul>
          </AnimateIn>

          {/* Certificate — object-contain so full document is visible */}
          <AnimateIn delay={0.2} direction="right">
            <div
              className="relative w-full bg-[#141414] border border-white/[0.06] overflow-hidden"
              style={{ aspectRatio: '4/3' }}
            >
              <motion.div
                variants={imageVariants}
                initial="rest"
                whileHover="hover"
                className="w-full h-full"
              >
                <FadeImage
                  src={certificate}
                  alt="Media Speaking & Journalism Course certificate"
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>
          </AnimateIn>
        </div>

      </div>
    </section>
  )
}
