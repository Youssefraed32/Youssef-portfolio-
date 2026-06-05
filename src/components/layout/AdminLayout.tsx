import { NavLink, useNavigate } from 'react-router-dom'
import { signOut } from '@/lib/auth'

const navLinks = [
  { label: 'Posts',          href: '/admin/dashboard' },
  { label: 'Hero',           href: '/admin/hero' },
  { label: 'About',          href: '/admin/about' },
  { label: 'Statement',      href: '/admin/statement' },
  { label: 'Projects',       href: '/admin/projects' },
  { label: 'Experience',     href: '/admin/experience' },
  { label: 'Education',      href: '/admin/education' },
  { label: 'Skills',         href: '/admin/skills' },
  { label: 'Certifications', href: '/admin/certifications' },
  { label: 'Contact',        href: '/admin/contact' },
]

interface AdminLayoutProps {
  children: React.ReactNode
  title: string
}

export default function AdminLayout({ children, title }: AdminLayoutProps) {
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f0] flex">
      {/* Sidebar */}
      <aside className="w-52 shrink-0 border-r border-white/[0.06] flex flex-col py-8 px-6 sticky top-0 h-screen overflow-y-auto">
        <p className="text-[11px] tracking-[0.2em] uppercase text-white/30 font-light mb-8">
          YR / Admin
        </p>
        <nav className="flex flex-col gap-0.5 flex-1">
          {navLinks.map(link => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === '/admin/dashboard'}
              className={({ isActive }) =>
                'text-[12px] tracking-[0.12em] uppercase font-light py-2 px-3 transition-colors duration-200 ' +
                (isActive
                  ? 'text-white bg-white/[0.06]'
                  : 'text-white/30 hover:text-white/70 hover:bg-white/[0.03]')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={handleSignOut}
          className="text-[12px] tracking-[0.12em] uppercase text-white/20 font-light
                     hover:text-white/50 transition-colors duration-200 text-left mt-6 px-3 py-2"
        >
          Sign out
        </button>
      </aside>

      {/* Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="border-b border-white/[0.06] px-8 h-14 flex items-center shrink-0">
          <p className="text-[12px] tracking-[0.2em] uppercase text-white/40 font-light">
            {title}
          </p>
        </header>
        <main className="px-8 py-10 flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}
