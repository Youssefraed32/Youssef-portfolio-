'use client'
import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

interface FadeImageProps {
  src: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
}

export default function FadeImage({
  src,
  alt,
  className,
  loading = 'lazy',
}: FadeImageProps) {
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLImageElement>(null)

  // Handle already-cached images that won't fire onLoad
  useEffect(() => {
    if (ref.current?.complete) setLoaded(true)
  }, [])

  return (
    <motion.img
      ref={ref}
      src={src}
      alt={alt}
      loading={loading}
      onLoad={() => setLoaded(true)}
      initial={{ opacity: 0 }}
      animate={{ opacity: loaded ? 1 : 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    />
  )
}
