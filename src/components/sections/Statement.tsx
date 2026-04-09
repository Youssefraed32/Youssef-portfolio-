import { useRef, useState, useEffect } from 'react'
import { useInView } from 'framer-motion'
import { RoughNotation } from 'react-rough-notation'
import AnimateIn from '@/components/ui/AnimateIn'

export default function Statement() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (inView) setShow(true)
  }, [inView])

  return (
    <section className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <AnimateIn>
          <blockquote
            ref={ref}
            className="text-h2 font-light text-white leading-[1.1] tracking-tight max-w-[820px]"
          >
            "I believe in the power of combining business thinking with digital tools
            to create{' '}
            <RoughNotation
              type="highlight"
              show={show}
              color="rgba(201, 169, 110, 0.15)"
              strokeWidth={1.5}
              padding={6}
              animationDuration={2000}
            >
              real-world impact
            </RoughNotation>
            {' '}— for people, for communities, for the future."
          </blockquote>
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <p className="text-label text-gray-700 uppercase tracking-[0.2em] mt-10">
            — Youssef Raed
          </p>
        </AnimateIn>
      </div>
    </section>
  )
}
