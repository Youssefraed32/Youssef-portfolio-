'use client'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '@/components/layout/AdminLayout'
import { supabase } from '@/lib/supabase'
import type { Post } from '@/types/post'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  async function fetchPosts() {
    const { data } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setPosts(data as Post[])
    setLoading(false)
  }

  useEffect(() => { fetchPosts() }, [])

  async function handleDelete(id: string) {
    if (!confirm('Delete this post?')) return
    await supabase.from('posts').delete().eq('id', id)
    setPosts(prev => prev.filter(p => p.id !== id))
  }

  async function handleTogglePublish(post: Post) {
    const { data } = await supabase
      .from('posts')
      .update({ published: !post.published })
      .eq('id', post.id)
      .select()
      .single()
    if (data) setPosts(prev => prev.map(p => p.id === post.id ? data as Post : p))
  }

  return (
    <AdminLayout title="Posts">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-[28px] font-light tracking-tight text-white">Posts</h1>
        <button
          onClick={() => navigate('/admin/posts/new')}
          className="px-5 py-2 border border-white/30 text-[12px] tracking-[0.15em]
                     uppercase text-white font-light hover:bg-white hover:text-black
                     transition-colors duration-300"
        >
          New Post
        </button>
      </div>

      {loading ? (
        <p className="text-[15px] text-white/40 font-light">Loading…</p>
      ) : posts.length === 0 ? (
        <p className="text-[15px] text-white/40 font-light">No posts yet.</p>
      ) : (
        <div className="flex flex-col">
          <div className="grid grid-cols-[1fr_100px_120px_180px] gap-4 pb-4 border-b border-white/[0.08]">
            {['Title', 'Status', 'Date', 'Actions'].map(h => (
              <span key={h} className="text-[11px] tracking-[0.15em] uppercase text-white/30 font-light">
                {h}
              </span>
            ))}
          </div>

          {posts.map(post => (
            <div
              key={post.id}
              className="grid grid-cols-[1fr_100px_120px_180px] gap-4 py-5
                         border-b border-white/[0.06] items-center"
            >
              <span className="text-[15px] font-light text-white/80 truncate pr-4">
                {post.title}
              </span>

              <span className={`text-[11px] tracking-[0.15em] uppercase font-light w-fit px-2 py-1 border
                ${post.published
                  ? 'border-white/30 text-white/70'
                  : 'border-white/10 text-white/30'
                }`}>
                {post.published ? 'Published' : 'Draft'}
              </span>

              <span className="text-[13px] text-white/30 font-light">
                {new Date(post.created_at).toLocaleDateString('en-GB', {
                  day: '2-digit', month: 'short', year: 'numeric',
                })}
              </span>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigate(`/admin/posts/${post.id}/edit`)}
                  className="text-[12px] tracking-[0.1em] uppercase text-white/50
                             hover:text-white transition-colors duration-200 font-light"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleTogglePublish(post)}
                  className="text-[12px] tracking-[0.1em] uppercase text-white/50
                             hover:text-white transition-colors duration-200 font-light"
                >
                  {post.published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="text-[12px] tracking-[0.1em] uppercase text-red-500/60
                             hover:text-red-400 transition-colors duration-200 font-light"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  )
}
