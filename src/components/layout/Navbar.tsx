import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const links = [
  { label: 'About',    href: '/#about'    },
  { label: 'Projects', href: '/#projects' },
  { label: 'Work',     href: '/#work'     },
  { label: 'Contact',  href: '/#contact'  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${scrolled
            ? 'backdrop-blur-md bg-black/80 border-b border-white/[0.06]'
            : 'bg-transparent'
          }`}
      >
        <div className="max-w-[1100px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          {/* Monogram */}
          <a
            href="#"
            className="text-label font-medium tracking-[0.15em] uppercase text-white/90 hover:text-white transition-colors"
          >
            YR
          </a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-label uppercase tracking-[0.12em] text-gray-500
                             hover:text-white transition-colors duration-300 font-light"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                to="/blog"
                className="text-label uppercase tracking-[0.12em] text-gray-500
                           hover:text-white transition-colors duration-300 font-light"
              >
                Blog
              </Link>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}
              className="block w-5 h-px bg-white origin-center transition-all"
            />
            <motion.span
              animate={{ opacity: menuOpen ? 0 : 1 }}
              className="block w-5 h-px bg-white"
            />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}
              className="block w-5 h-px bg-white origin-center"
            />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-10"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-h2 font-light tracking-tight text-white hover:text-gray-300 transition-colors"
              >
                {l.label}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: links.length * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to="/blog"
                onClick={() => setMenuOpen(false)}
                className="text-h2 font-light tracking-tight text-white hover:text-gray-300 transition-colors"
              >
                Blog
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
