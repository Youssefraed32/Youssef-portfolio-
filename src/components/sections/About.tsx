import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { RoughNotation } from 'react-rough-notation'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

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
              <p ref={ref} className="text-body font-light text-white/75 leading-relaxed">
                I am a{' '}
                <RoughNotation
                  type="bracket"
                  show={inView}
                  color="rgba(255,255,255,0.4)"
                  strokeWidth={1.5}
                  padding={3}
                  animationDuration={800}
                  brackets={['left', 'right']}
                >
                  22-year-old
                </RoughNotation>
                {' '}Business Management student currently studying at the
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

          {/* Image */}
          <AnimateIn delay={0.2} direction="right">
            <ImagePlaceholder label="Personal photo" ratio="3/4" />
          </AnimateIn>

        </div>
      </div>
    </section>
  )
}
