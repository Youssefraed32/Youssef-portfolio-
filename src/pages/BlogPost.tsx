import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { supabase } from '@/lib/supabase'
import type { Post } from '@/types/post'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return
    supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single()
      .then(({ data }) => {
        setPost(data ?? null)
        setLoading(false)
      })
  }, [slug])

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-black flex items-center justify-center">
          <motion.p
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="text-label text-gray-500 uppercase tracking-[0.18em]"
          >
            Loading
          </motion.p>
        </div>
        <Footer />
      </>
    )
  }

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-black text-white flex flex-col items-start justify-center max-w-[1100px] mx-auto px-6 md:px-12">
          <p className="text-h3 font-light text-white/70 mb-8">Post not found.</p>
          <Link
            to="/blog"
            className="text-label uppercase tracking-[0.18em] text-gray-500 hover:text-white transition-colors duration-300"
          >
            ← Back to blog
          </Link>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-screen bg-black text-white"
      >
      <div className="w-full max-w-[720px] mx-auto px-4 sm:px-6 md:px-12 pt-16 pb-32 overflow-hidden">

        {/* Back link */}
        <Link
          to="/blog"
          className="inline-block text-label uppercase tracking-[0.18em] text-gray-500 hover:text-white transition-colors duration-300 mb-12"
        >
          ← Back to blog
        </Link>

        {/* Meta */}
        <p className="text-label text-gray-700 uppercase tracking-[0.18em] mb-4">
          {formatDate(post.published_at)}
        </p>
        <h1 className="text-h2 font-light text-white leading-tight mb-12">
          {post.title}
        </h1>

        {/* Cover image */}
        {post.cover_image && (
          <img
            src={post.cover_image}
            alt={post.title}
            className="w-full h-64 sm:h-80 object-cover rounded mb-12"
          />
        )}

        {/* Divider */}
        <div className="h-px w-12 bg-white/20 mb-12" />

        {/* Body */}
        <div className="prose prose-invert prose-lg w-full max-w-full overflow-hidden break-words
          prose-headings:font-light prose-headings:tracking-tight
          prose-p:text-white/70 prose-p:leading-relaxed prose-p:font-light prose-p:break-words
          prose-a:text-white prose-a:underline prose-a:underline-offset-4 prose-a:decoration-white/30
          hover:prose-a:decoration-white prose-a:break-all
          prose-strong:text-white prose-strong:font-medium
          prose-code:text-white/80 prose-code:bg-white/[0.06] prose-code:px-1.5 prose-code:py-0.5
          prose-pre:bg-[#141414] prose-pre:border prose-pre:border-white/[0.06] prose-pre:overflow-x-auto
          prose-blockquote:border-l-white/20 prose-blockquote:text-white/50
          prose-hr:border-white/[0.06]
          prose-li:text-white/70 prose-li:font-light">
          <ReactMarkdown>{post.body}</ReactMarkdown>
        </div>

      </div>
      </motion.div>
      <Footer />
    </>
  )
}
