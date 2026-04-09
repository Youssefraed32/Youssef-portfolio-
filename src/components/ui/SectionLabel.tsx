'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
}

const wordVariants = {
  hidden: { y: 40, rotateX: -40 },
  visible: {
    y: 0,
    rotateX: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
  }
}

export default function SectionLabel({ children }: { children: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const words = children.split(' ')

  return (
    <div ref={ref} className="flex items-center gap-4 mb-12">
      <motion.span
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="text-label uppercase tracking-[0.18em] text-gray-500 font-light"
        style={{ perspective: '1000px' }}
      >
        {words.map((word, i) => (
          <span key={i}>
            {i > 0 && ' '}
            <span style={{ overflow: 'hidden', display: 'inline-block' }}>
              <motion.span variants={wordVariants} style={{ display: 'inline-block' }}>
                {word}
              </motion.span>
            </span>
          </span>
        ))}
      </motion.span>
      <div className="h-px w-8 bg-white/20" />
    </div>
  )
}
