'use client'
import { motion } from 'framer-motion'
import { RoughNotation, RoughNotationGroup } from 'react-rough-notation'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
}
const item = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  return (
    <RoughNotationGroup show={true}>
      <section className="relative h-[100dvh] flex flex-col justify-center items-start
                          max-w-[1100px] mx-auto px-6 md:px-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-5"
        >
          {/* Name */}
          <motion.h1
            variants={item}
            className="text-hero font-light uppercase tracking-tighter text-white leading-none"
          >
            Youssef<br />Raed
          </motion.h1>

          {/* Rule */}
          <motion.div variants={item} className="w-12 h-px bg-white/30" />

          {/* Subtitle */}
          <motion.p variants={item} className="text-h3 font-light text-gray-300 leading-snug">
            Business Management Student<br />
            Digital Marketing &amp; Leadership
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={item}
            className="text-body font-light text-gray-500 max-w-[440px] leading-relaxed"
          >
            From ideas to impact — building projects that create{' '}
            <RoughNotation
              type="highlight"
              color="#c9a96e"
              strokeWidth={1.5}
              animationDuration={1200}
              padding={4}
            >
              real-world value
            </RoughNotation>
            .
          </motion.p>
        </motion.div>

        {/* Year — bottom right */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-10 right-6 md:right-12 text-label tracking-[0.25em] text-gray-700 uppercase"
        >
          2026
        </motion.span>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-10 left-6 md:left-12 flex items-center gap-3"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-px h-8 bg-white/20"
          />
          <RoughNotation
            type="circle"
            color="#c9a96e"
            strokeWidth={1.5}
            animationDuration={1200}
            padding={[8, 0]}
          >
            <span className="text-label text-gray-700 uppercase tracking-widest">Scroll</span>
          </RoughNotation>
        </motion.div>
      </section>
    </RoughNotationGroup>
  )
}
