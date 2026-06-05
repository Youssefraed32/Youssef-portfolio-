'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import type { HeroRow } from '@/types'

const nameContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
}

const wordVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -40 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
}

const taglineContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.03, delayChildren: 0.8 },
  },
}

const charVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Hero() {
  const [data, setData] = useState<HeroRow | null>(null)

  useEffect(() => {
    supabase
      .from('hero')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data: row, error }) => {
        if (error) { console.error(error); return }
        setData(row)
      })
  }, [])

  if (!data) return null

  const words = data.name.split(' ')
  const chars = data.tagline.split('')
  const subtitleLines = data.subtitle.split(' / ')

  return (
    <section
      className="relative h-[100dvh] flex flex-col justify-center items-start
                        max-w-[1100px] mx-auto px-6 md:px-12"
    >
      <div className="flex flex-col gap-5">
        {/* Name — word by word, rising from floor */}
        <motion.h1
          variants={nameContainerVariants}
          initial="hidden"
          animate="visible"
          className="text-hero font-light uppercase tracking-tighter text-white leading-none"
          style={{ perspective: '1000px' }}
        >
          {words.map((word, i) => (
            <span key={i} style={{ overflow: 'hidden', display: 'block' }}>
              <motion.span
                variants={wordVariants}
                style={{ display: 'inline-block' }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Line — draws left to right */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '3rem' }}
          transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-px bg-white/30"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-h3 font-light text-gray-300 leading-snug"
        >
          {subtitleLines.map((line, i) => (
            <span key={i}>
              {line}
              {i < subtitleLines.length - 1 && <br />}
            </span>
          ))}
        </motion.p>

        {/* Tagline — character by character */}
        <motion.p
          variants={taglineContainerVariants}
          initial="hidden"
          animate="visible"
          className="text-body font-light text-gray-500 max-w-[450px] leading-relaxed"
          aria-label={data.tagline}
        >
          {chars.map((char, i) => (
            <motion.span
              key={i}
              variants={charVariants}
              style={{ display: 'inline-block', whiteSpace: 'pre' }}
            >
              {char}
            </motion.span>
          ))}
        </motion.p>
      </div>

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
        <span className="text-label text-gray-700 uppercase tracking-widest">
          Scroll
        </span>
      </motion.div>
    </section>
  )
}
