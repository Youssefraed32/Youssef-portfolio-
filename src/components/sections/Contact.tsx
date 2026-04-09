import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { RoughNotation } from 'react-rough-notation'
import AnimateIn from '@/components/ui/AnimateIn'

export default function Contact() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' })
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (headingInView) setShow(true)
  }, [headingInView])

  return (
    <section id="contact" className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        {/* CTA */}
        <div className="flex flex-col items-start gap-10 md:gap-12">
          <AnimateIn>
            <h2
              ref={headingRef}
              className="text-h2 font-light text-white uppercase tracking-tighter leading-none"
            >
              <RoughNotation
                type="underline"
                show={show}
                color="#c9a96e"
                strokeWidth={1.5}
                padding={6}
                animationDuration={2000}
                multiline
              >
                Let's work<br />together
              </RoughNotation>
            </h2>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <p className="text-body font-light text-gray-500 max-w-[480px] leading-relaxed">
              Open to new opportunities, collaborations, and projects that combine business,
              digital innovation, and real-world impact.
            </p>
            <p className="text-label text-gray-700 uppercase tracking-[0.18em] mt-4">
              Consulting · Digital Marketing · Strategy &amp; Business Development
            </p>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <motion.a
              href="mailto:youssefraed32@gmail.com"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="inline-block px-8 py-4 border border-white/30 text-label
                         uppercase tracking-[0.18em] text-white
                         hover:bg-white hover:text-black transition-colors duration-300"
            >
              Get in touch →
            </motion.a>
          </AnimateIn>
        </div>

        {/* Contact details */}
        <AnimateIn delay={0.3}>
          <div className="mt-20 pt-10 border-t border-white/[0.06] flex flex-col md:flex-row
                          md:items-center justify-between gap-4">
            <p className="text-label text-gray-700 uppercase tracking-[0.2em]">YR</p>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8">
              <a
                href="mailto:youssefraed32@gmail.com"
                className="text-label text-gray-500 hover:text-white transition-colors"
              >
                youssefraed32@gmail.com
              </a>
              <a
                href="tel:+97433311960"
                className="text-label text-gray-500 hover:text-white transition-colors"
              >
                +974 3331 1960
              </a>
            </div>
            <p className="text-label text-gray-700">© 2026 Youssef Raed</p>
          </div>
        </AnimateIn>

      </div>
    </section>
  )
}
