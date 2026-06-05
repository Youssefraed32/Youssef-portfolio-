import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import type { Post } from '@/types/post'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'


const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BlogIndex() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('posts')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false })
      .then(({ data }) => {
        console.log('Supabase posts response:', data)
        setPosts(data ?? [])
        setLoading(false)
      })
  }, [])

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black text-white">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 pt-32 pb-24">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-label uppercase tracking-[0.18em] text-gray-500 font-light">
              Blog
            </span>
            <div className="h-px w-8 bg-white/20" />
          </div>
          <h1 className="text-h2 font-light text-white mb-16">Writing</h1>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center gap-3 text-label text-gray-500 uppercase tracking-[0.18em]">
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            >
              Loading
            </motion.div>
          </div>
        )}

        {/* Empty */}
        {!loading && posts.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-body font-light text-gray-500"
          >
            No posts yet. Check back soon.
          </motion.p>
        )}

        {/* Grid */}
        {!loading && posts.length > 0 && (
          <motion.div
            variants={gridVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {posts.map((post) => (
              <motion.div
                key={post.id}
                variants={cardVariants}
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="group flex flex-col h-full border border-white/[0.06] hover:border-white/20 transition-colors duration-300"
                >
                  {/* Cover */}
                  {post.cover_image ? (
                    <img
                      src={post.cover_image}
                      alt={post.title}
                      className="w-full aspect-[16/10] object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-[16/10] bg-[#141414] flex items-center justify-center">
                      <span className="text-label tracking-widest text-white/20 uppercase">
                        YR
                      </span>
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex flex-col gap-3 p-6 flex-1">
                    <p className="text-label text-gray-700 uppercase tracking-[0.18em]">
                      {formatDate(post.published_at)}
                    </p>
                    <h2 className="text-h3 font-light text-white group-hover:text-gray-300 transition-colors duration-300 leading-snug">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="text-body font-light text-white/50 leading-relaxed line-clamp-3 mt-1">
                        {post.excerpt}
                      </p>
                    )}
                    <span className="text-label text-gray-500 uppercase tracking-[0.18em] mt-auto pt-4">
                      Read →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
      <Footer />
    </>
  )
}
