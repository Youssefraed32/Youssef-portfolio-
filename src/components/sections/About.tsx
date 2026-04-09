'use client'
import { motion } from 'framer-motion'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeImage from '@/components/ui/FadeImage'
import personalPhoto from '@/assets/images/personal-photo.jpg'

const imageVariants = {
  rest:  { scale: 1 },
  hover: { scale: 1.05, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function About() {
  return (
    <section id="about" className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-[52fr_48fr] gap-16 md:gap-24 items-start">

          {/* Text */}
          <div>
            <AnimateIn>
              <SectionLabel>About</SectionLabel>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <p className="text-body font-light text-white/75 leading-relaxed">
                I am a 22-year-old Business Management student currently studying at the
                International School of Management in Stuttgart, with an academic exchange
                semester at Dublin Business School.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <p className="text-body font-light text-white/75 leading-relaxed mt-6">
                Having lived across Belgium, Qatar, Ireland, and Germany, I have developed
                a strong international mindset and the ability to adapt to different
                environments, cultures, and challenges.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.3}>
              <p className="text-body font-light text-white/75 leading-relaxed mt-6">
                I speak French, English, Arabic, and have a basic level in German.
                My journey is driven by curiosity, ambition, and the desire to create
                meaningful impact.
              </p>
            </AnimateIn>
          </div>

          {/* Image — portrait, face at top */}
          <AnimateIn delay={0.2} direction="right">
            <div
              className="relative w-full bg-[#141414] border border-white/[0.06] overflow-hidden"
              style={{ aspectRatio: '3/4' }}
            >
              <motion.div
                variants={imageVariants}
                initial="rest"
                whileHover="hover"
                className="w-full h-full"
              >
                <FadeImage
                  src={personalPhoto}
                  alt="Youssef Raed"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
            </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  )
}
